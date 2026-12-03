"""Métodos de referencia: Fuerza Bruta Vectorizada Exacta, Búsqueda Aleatoria y Distribución Manual."""

from __future__ import annotations

import itertools
import random
import statistics
import time
from typing import Dict, List, Tuple
import numpy as np

from .fitness import Weights, evaluate_individual
from .ga import GAConfig, create_random_individual, run_genetic_algorithm
from .models import CORRIDOR_CELL, Individual, Scenario

# Caché en memoria para no recalcular fuerza bruta si no cambian los pesos
_BRUTE_FORCE_CACHE: Dict[Tuple[str, tuple], Dict] = {}


def solve_brute_force_exact(scenario: Scenario, weights: Weights) -> Dict:
    """Evalúa de forma exacta TODAS las combinaciones del escenario de validación (3x3: 9! x 56 = 20,321,280).

    Aprovecha la estructura separable en NumPy sin descartar ningún estado:
    1) Genera las 9! = 362,880 asignaciones de (8 áreas + 1 pasillo) en las 9 celdas.
    2) Vectoriza costo de flujo, cercanía deseada, incompatibilidades adyacentes y penalización de ventanas.
    3) Cruza vectorialmente contra los 56 pares ordenados (entrada, salida) del perímetro para sumar
       penalización de cercanía a entrada y distancia de evacuación, hallando el máximo global exacto.
    """
    if not scenario.allow_brute_force:
        raise ValueError(
            f"El escenario '{scenario.id}' es demasiado grande para fuerza bruta exacta."
        )

    w = weights.normalized()
    cache_key = (scenario.id, w.as_tuple())
    if cache_key in _BRUTE_FORCE_CACHE:
        cached = dict(_BRUTE_FORCE_CACHE[cache_key])
        cached["from_cache"] = True
        return cached

    t0 = time.perf_counter()
    n = scenario.num_areas
    m = scenario.total_cells
    bounds = scenario.bounds

    # Todas las permutaciones de M celdas donde los valores [0..N-1] son áreas y N..M-1 son pasillos.
    # Nota: para num_corridors == 1 (M = N + 1), las M! permutaciones de [-1, 0, 1, ..., N-1] son únicas.
    symbols = [CORRIDOR_CELL] * scenario.num_corridors + list(range(n))
    if scenario.num_corridors == 1:
        layouts = np.array(list(itertools.permutations(symbols)), dtype=np.int16)
    else:
        # Si hubiese K > 1 pasillos idénticos, generar sin duplicados
        unique_layouts = []
        for corr_cells in itertools.combinations(range(m), scenario.num_corridors):
            corr_set = set(corr_cells)
            free_cells = [c for c in range(m) if c not in corr_set]
            for perm in itertools.permutations(range(n)):
                row = [CORRIDOR_CELL] * m
                for fc, area_id in zip(free_cells, perm):
                    row[fc] = area_id
                unique_layouts.append(row)
        layouts = np.array(unique_layouts, dtype=np.int16)

    num_layouts = layouts.shape[0]

    # Pares ordenados (entrada, salida) en el perímetro
    access_pairs = [
        (ent, ext)
        for ent in scenario.perimeter_cells
        for ext in scenario.perimeter_cells
        if ent != ext
    ]
    num_access = len(access_pairs)
    ent_cells = np.array([p[0] for p in access_pairs], dtype=np.int32)
    ext_cells = np.array([p[1] for p in access_pairs], dtype=np.int32)

    # Matrices extendidas (índice N representa CORRIDOR_CELL = -1 con ceros)
    close_ext = np.zeros((n + 1, n + 1), dtype=np.float64)
    close_ext[:n, :n] = scenario.closeness_matrix
    incomp_ext = np.zeros((n + 1, n + 1), dtype=np.float64)
    incomp_ext[:n, :n] = scenario.incompatibility_matrix

    dist_mat = scenario.cell_dist_matrix.astype(np.float64)
    win_mask_cell = np.array(
        [1.0 if c in scenario.window_cell_set else 0.0 for c in range(m)],
        dtype=np.float64,
    )

    flow_pairs = [
        (i, j, float(scenario.flow_matrix[i, j]))
        for i in range(n)
        for j in range(i + 1, n)
        if scenario.flow_matrix[i, j] > 0
    ]

    best_global_fitness = -1.0
    best_layout_row: np.ndarray = layouts[0]
    best_access_idx = 0

    chunk_size = 30_000
    for start in range(0, num_layouts, chunk_size):
        chunk = layouts[start : start + chunk_size]  # (B, M)
        bsz = chunk.shape[0]

        # Posición de cada área: area_pos[b, area_id] = celda
        # Donde chunk == -1 ponemos índice n para tablas extendidas
        chunk_mapped = np.where(chunk == CORRIDOR_CELL, n, chunk)
        area_pos = np.zeros((bsz, n), dtype=np.int32)
        batch_idx, cell_idx = np.where(chunk != CORRIDOR_CELL)
        area_ids = chunk[batch_idx, cell_idx]
        area_pos[batch_idx, area_ids] = cell_idx

        # 1. Costo de flujo (B,)
        flow_cost = np.zeros(bsz, dtype=np.float64)
        for i, j, fij in flow_pairs:
            flow_cost += fij * dist_mat[area_pos[:, i], area_pos[:, j]]

        # 2. Cercanía deseada y 3a. Incompatibilidad en celdas adyacentes (B,)
        closeness = np.zeros(bsz, dtype=np.float64)
        base_conflicts = np.zeros(bsz, dtype=np.float64)
        for u, v in scenario.adjacent_cell_pairs:
            au = chunk_mapped[:, u]
            av = chunk_mapped[:, v]
            closeness += close_ext[au, av]
            base_conflicts += incomp_ext[au, av]

        # 3b. Penalización por ventana faltante (B,)
        for a_win in scenario.window_area_ids:
            has_win = win_mask_cell[area_pos[:, a_win]]
            base_conflicts += (1.0 - has_win) * scenario.window_penalty

        # 3c. Penalización de distancia a entrada principal para cada opción perimetral: (B, P)
        ent_penalty = np.zeros((bsz, num_access), dtype=np.float64)
        for a_ent in scenario.entrance_area_ids:
            d_ent = dist_mat[area_pos[:, a_ent][:, None], ent_cells[None, :]]
            excess = np.maximum(0.0, d_ent - scenario.entrance_max_dist)
            ent_penalty += excess * scenario.entrance_penalty_per_unit

        total_conflicts = base_conflicts[:, None] + ent_penalty  # (B, P)

        # 4. Distancia promedio de evacuación para cada salida perimetral: (B, P)
        if scenario.risk_area_ids:
            evac_sum = np.zeros((bsz, num_access), dtype=np.float64)
            for a_risk in scenario.risk_area_ids:
                evac_sum += dist_mat[area_pos[:, a_risk][:, None], ext_cells[None, :]]
            evac_dist = evac_sum / len(scenario.risk_area_ids)
        else:
            evac_dist = np.zeros((bsz, num_access), dtype=np.float64)

        # Aptitud ponderada normalizada sobre el bloque (B, P)
        norm_flow = np.clip(1.0 - flow_cost / bounds["flow_max"], 0.0, 1.0)[:, None]
        norm_close = np.clip(closeness / bounds["closeness_max"], 0.0, 1.0)[:, None]
        norm_conf = np.clip(1.0 - total_conflicts / bounds["conflicts_max"], 0.0, 1.0)
        norm_evac = np.clip(1.0 - evac_dist / bounds["evacuation_max"], 0.0, 1.0)

        fit_matrix = (
            w.flow * norm_flow
            + w.closeness * norm_close
            + w.conflicts * norm_conf
            + w.evacuation * norm_evac
        )

        flat_argmax = int(np.argmax(fit_matrix))
        local_b, local_p = divmod(flat_argmax, num_access)
        chunk_max = float(fit_matrix[local_b, local_p])
        if chunk_max > best_global_fitness:
            best_global_fitness = chunk_max
            best_layout_row = chunk[local_b].copy()
            best_access_idx = local_p

    # Reconstruir el Individual óptimo exacto y verificar con evaluate_individual
    opt_corridors = tuple(int(c) for c in range(m) if best_layout_row[c] == CORRIDOR_CELL)
    opt_perm = tuple(int(best_layout_row[c]) for c in range(m) if best_layout_row[c] != CORRIDOR_CELL)
    opt_access = access_pairs[best_access_idx]
    opt_individual = Individual(
        area_perm=opt_perm,
        access_pair=opt_access,
        corridor_cells=opt_corridors,
    )
    verified_eval = evaluate_individual(opt_individual, scenario, w, include_details=True)
    elapsed_ms = (time.perf_counter() - t0) * 1000.0

    result = {
        "scenario_id": scenario.id,
        "total_combinations_evaluated": int(num_layouts * num_access),
        "layout_permutations": int(num_layouts),
        "access_pairs_count": int(num_access),
        "elapsed_ms": round(elapsed_ms, 2),
        "from_cache": False,
        "optimal_individual": opt_individual.to_dict(scenario),
        "optimal_evaluation": verified_eval.to_dict(),
    }
    _BRUTE_FORCE_CACHE[cache_key] = result
    return result


def run_random_search(
    scenario: Scenario,
    weights: Weights,
    evaluations_budget: int,
    seed: int,
) -> Tuple[Individual, float, float]:
    """Evalúa `evaluations_budget` individuos aleatorios uniformes y retorna el mejor."""
    t0 = time.perf_counter()
    rng = random.Random(seed)
    w = weights.normalized()

    best_ind = create_random_individual(rng, scenario)
    best_fit = evaluate_individual(best_ind, scenario, w).fitness

    for _ in range(max(0, evaluations_budget - 1)):
        cand = create_random_individual(rng, scenario)
        fit = evaluate_individual(cand, scenario, w).fitness
        if fit > best_fit:
            best_fit = fit
            best_ind = cand

    elapsed_ms = (time.perf_counter() - t0) * 1000.0
    return best_ind, best_fit, elapsed_ms


def run_comparison_benchmark(
    scenario: Scenario,
    weights: Weights,
    config: GAConfig,
    num_seeds: int = 5,
) -> Dict:
    """Compara AG vs. Búsqueda Aleatoria vs. Distribución Manual con el mismo presupuesto y múltiples semillas."""
    w = weights.normalized()
    num_seeds = max(2, min(20, int(num_seeds)))
    seeds = [config.seed + idx * 17 for idx in range(num_seeds)]

    manual_eval = evaluate_individual(
        scenario.manual_individual, scenario, w, include_details=True
    )

    per_seed_records: List[Dict] = []
    ga_scores: List[float] = []
    rnd_scores: List[float] = []
    budget_used = 0

    for s in seeds:
        seed_cfg = GAConfig(
            pop_size=config.pop_size,
            generations=config.generations,
            crossover_prob=config.crossover_prob,
            mutation_prob=config.mutation_prob,
            elitism_pct=config.elitism_pct,
            tournament_k=config.tournament_k,
            seed=s,
        )
        ga_res = run_genetic_algorithm(scenario, w, seed_cfg)
        budget_used = ga_res["metrics"]["total_evaluations"]
        ga_fit = ga_res["metrics"]["best_fitness"]

        # Semilla desplazada para búsqueda aleatoria reproducible e independiente
        _, rnd_fit, rnd_ms = run_random_search(scenario, w, budget_used, seed=s + 10_000)

        ga_scores.append(ga_fit)
        rnd_scores.append(rnd_fit)
        per_seed_records.append(
            {
                "seed": s,
                "evaluations": budget_used,
                "ga_fitness": round(ga_fit, 6),
                "ga_elapsed_ms": ga_res["metrics"]["elapsed_ms"],
                "random_fitness": round(rnd_fit, 6),
                "random_elapsed_ms": round(rnd_ms, 2),
                "manual_fitness": round(manual_eval.fitness, 6),
            }
        )

    def summarize(values: List[float]) -> Dict:
        return {
            "mean": round(statistics.mean(values), 6),
            "std": round(statistics.stdev(values), 6) if len(values) > 1 else 0.0,
            "min": round(min(values), 6),
            "max": round(max(values), 6),
        }

    return {
        "scenario_id": scenario.id,
        "num_seeds": num_seeds,
        "evaluations_per_run": budget_used,
        "summary": {
            "genetic_algorithm": summarize(ga_scores),
            "random_search": summarize(rnd_scores),
            "manual_layout": {
                "mean": round(manual_eval.fitness, 6),
                "std": 0.0,
                "min": round(manual_eval.fitness, 6),
                "max": round(manual_eval.fitness, 6),
            },
        },
        "manual_reference": {
            "individual": scenario.manual_individual.to_dict(scenario),
            "evaluation": manual_eval.to_dict(),
        },
        "per_seed": per_seed_records,
    }


def run_brute_force_validation(
    scenario: Scenario,
    weights: Weights,
    config: GAConfig,
) -> Dict:
    """Calcula el óptimo global por fuerza bruta y ejecuta el AG midiendo en qué generación lo alcanza."""
    bf = solve_brute_force_exact(scenario, weights)
    opt_fit = bf["optimal_evaluation"]["fitness"]
    ga_res = run_genetic_algorithm(scenario, weights, config, target_optimum=opt_fit)
    best_ga = ga_res["metrics"]["best_fitness"]
    gap_pct = max(0.0, (opt_fit - best_ga) / opt_fit * 100.0) if opt_fit > 0 else 0.0

    return {
        "brute_force": bf,
        "ga_run": ga_res,
        "reached_global_optimum": ga_res["metrics"]["optimum_reached_generation"] is not None,
        "optimum_reached_generation": ga_res["metrics"]["optimum_reached_generation"],
        "optimality_gap_pct": round(gap_pct, 4),
    }
