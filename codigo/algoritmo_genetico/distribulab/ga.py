"""Motor del Algoritmo Genético Sencillo (implementación propia desde cero)."""

from __future__ import annotations

from dataclasses import dataclass
import random
import time
from typing import Dict, List, Optional, Tuple

from .fitness import EvaluationResult, Weights, evaluate_individual
from .models import Individual, Scenario


@dataclass
class GAConfig:
    pop_size: int = 80
    generations: int = 120
    crossover_prob: float = 0.85
    mutation_prob: float = 0.20
    elitism_pct: float = 0.05
    tournament_k: int = 3
    seed: int = 42


def create_random_individual(rng: random.Random, scenario: Scenario) -> Individual:
    perm = list(range(scenario.num_areas))
    rng.shuffle(perm)
    ent, ext = rng.sample(scenario.perimeter_cells, 2)
    corridors = sorted(rng.sample(range(scenario.total_cells), scenario.num_corridors))
    return Individual(
        area_perm=tuple(perm),
        access_pair=(ent, ext),
        corridor_cells=tuple(corridors),
    )


def order_crossover_ox1(
    rng: random.Random,
    p1: Tuple[int, ...],
    p2: Tuple[int, ...],
) -> Tuple[int, ...]:
    """Cruza de Orden (OX1) para la permutación de áreas (VD 1)."""
    size = len(p1)
    if size < 2:
        return p1
    a, b = sorted(rng.sample(range(size), 2))
    child: List[Optional[int]] = [None] * size
    slice_set = set(p1[a : b + 1])
    child[a : b + 1] = p1[a : b + 1]

    pos = (b + 1) % size
    for gene in p2[b + 1 :] + p2[: b + 1]:
        if gene not in slice_set:
            child[pos] = gene
            pos = (pos + 1) % size
    return tuple(child)  # type: ignore[arg-type]


def crossover_access_pair(
    rng: random.Random,
    pair1: Tuple[int, int],
    pair2: Tuple[int, int],
    perimeter_cells: List[int],
) -> Tuple[int, int]:
    """Cruza uniforme/combinada para el par (entrada, salida de emergencia) (VD 2)."""
    ent = pair1[0] if rng.random() < 0.5 else pair2[0]
    ext = pair2[1] if rng.random() < 0.5 else pair1[1]
    if ent == ext:
        candidates = [c for c in perimeter_cells if c != ent]
        ext = rng.choice(candidates)
    return (ent, ext)


def _encode_from_grid(grid: List[int], access_pair: Tuple[int, int]) -> Individual:
    corridors = tuple(idx for idx, val in enumerate(grid) if val < 0)
    perm = tuple(val for val in grid if val >= 0)
    return Individual(
        area_perm=perm,
        access_pair=access_pair,
        corridor_cells=corridors,
    )


def _grid_with_labeled_corridors(ind: Individual, rows: int, cols: int) -> Tuple[int, ...]:
    """Decodifica a M celdas etiquetando los K pasillos como -1, -2, ..., -K para aplicar OX1 espacial."""
    raw = ind.decode_grid(rows, cols)
    c_label = -1
    labeled = []
    for val in raw:
        if val < 0:
            labeled.append(c_label)
            c_label -= 1
        else:
            labeled.append(val)
    return tuple(labeled)


def crossover_individuals(
    rng: random.Random,
    parent1: Individual,
    parent2: Individual,
    scenario: Scenario,
    crossover_prob: float,
) -> Tuple[Individual, Individual]:
    if rng.random() > crossover_prob:
        return parent1, parent2

    g1 = _grid_with_labeled_corridors(parent1, scenario.rows, scenario.cols)
    g2 = _grid_with_labeled_corridors(parent2, scenario.rows, scenario.cols)

    c_grid1 = list(order_crossover_ox1(rng, g1, g2))
    c_grid2 = list(order_crossover_ox1(rng, g2, g1))

    acc1 = crossover_access_pair(
        rng, parent1.access_pair, parent2.access_pair, scenario.perimeter_cells
    )
    acc2 = crossover_access_pair(
        rng, parent2.access_pair, parent1.access_pair, scenario.perimeter_cells
    )

    return _encode_from_grid(c_grid1, acc1), _encode_from_grid(c_grid2, acc2)


def mutate_individual(
    rng: random.Random,
    ind: Individual,
    scenario: Scenario,
    mutation_prob: float,
) -> Individual:
    """Operador de mutación local sobre las 3 VD preservando la localidad espacial 2D."""
    grid = ind.decode_grid(scenario.rows, scenario.cols)
    ent, ext = ind.access_pair

    # Mutación VD 1: intercambio (swap) de dos áreas o inversión corta de subsecuencia
    if rng.random() < mutation_prob and scenario.num_areas >= 2:
        area_cells = [idx for idx, val in enumerate(grid) if val >= 0]
        if rng.random() < 0.7:
            c_a, c_b = rng.sample(area_cells, 2)
            grid[c_a], grid[c_b] = grid[c_b], grid[c_a]
        else:
            i, j = sorted(rng.sample(range(len(area_cells)), 2))
            sub_cells = area_cells[i : j + 1]
            vals = [grid[c] for c in reversed(sub_cells)]
            for c, v in zip(sub_cells, vals):
                grid[c] = v

    # Mutación VD 2: reubicar entrada, salida o intercambiarlas en el perímetro
    if rng.random() < mutation_prob:
        roll = rng.random()
        if roll < 0.45:
            ent = rng.choice([c for c in scenario.perimeter_cells if c != ext])
        elif roll < 0.90:
            ext = rng.choice([c for c in scenario.perimeter_cells if c != ent])
        else:
            ent, ext = ext, ent

    # Mutación VD 3: intercambiar una celda de pasillo con una celda de área (sin desplazar el resto de la planta)
    if rng.random() < mutation_prob and scenario.num_corridors > 0:
        corr_cells = [idx for idx, val in enumerate(grid) if val < 0]
        area_cells = [idx for idx, val in enumerate(grid) if val >= 0]
        if corr_cells and area_cells:
            c_corr = rng.choice(corr_cells)
            c_area = rng.choice(area_cells)
            grid[c_corr], grid[c_area] = grid[c_area], grid[c_corr]

    return _encode_from_grid(grid, (ent, ext))


def tournament_select(
    rng: random.Random,
    scored_pop: List[Tuple[Individual, EvaluationResult]],
    k: int,
) -> Individual:
    contenders = rng.sample(scored_pop, min(k, len(scored_pop)))
    best = max(contenders, key=lambda item: item[1].fitness)
    return best[0]


def extract_distinct_top(
    scored_items: List[Tuple[Individual, EvaluationResult]],
    scenario: Scenario,
    limit: int,
) -> List[Tuple[Individual, EvaluationResult]]:
    """Extrae los mejores `limit` individuos con fenotipo distinto."""
    ordered = sorted(scored_items, key=lambda x: x[1].fitness, reverse=True)
    unique: List[Tuple[Individual, EvaluationResult]] = []
    seen = set()
    for ind, ev in ordered:
        key = ind.phenotype_key(scenario.rows, scenario.cols)
        if key not in seen:
            seen.add(key)
            unique.append((ind, ev))
            if len(unique) >= limit:
                break
    return unique


def run_genetic_algorithm(
    scenario: Scenario,
    weights: Weights,
    config: GAConfig,
    target_optimum: Optional[float] = None,
) -> Dict:
    """Ejecuta el Algoritmo Genético Sencillo y devuelve métricas, evolución y Top-3."""
    t0 = time.perf_counter()
    rng = random.Random(config.seed)
    w = weights.normalized()

    pop_size = max(6, int(config.pop_size))
    generations = max(1, int(config.generations))
    elite_count = max(1, min(pop_size - 2, round(pop_size * config.elitism_pct)))
    tournament_k = max(2, min(pop_size, int(config.tournament_k)))

    # Generación 0: población inicial aleatoria
    population = [create_random_individual(rng, scenario) for _ in range(pop_size)]
    scored_pop = [(ind, evaluate_individual(ind, scenario, w)) for ind in population]
    total_evaluations = pop_size

    # Archivo global para conservar los mejores individuos distintos vistos y espectro de viabilidad
    hall_of_fame = extract_distinct_top(scored_pop, scenario, limit=max(3, elite_count))
    worst_seen: Tuple[Individual, EvaluationResult] = min(scored_pop, key=lambda x: x[1].fitness)
    spectrum_pool: List[Tuple[Individual, EvaluationResult]] = list(scored_pop)
    mid_gen = generations // 2

    history: List[Dict] = []
    optimum_reached_gen: Optional[int] = None

    def record_generation(gen_idx: int, current_scored: List[Tuple[Individual, EvaluationResult]]) -> None:
        nonlocal optimum_reached_gen
        best_ind, best_ev = max(current_scored, key=lambda x: x[1].fitness)
        avg_fit = sum(ev.fitness for _, ev in current_scored) / len(current_scored)
        if (
            target_optimum is not None
            and optimum_reached_gen is None
            and best_ev.fitness >= target_optimum - 1e-7
        ):
            optimum_reached_gen = gen_idx

        history.append(
            {
                "generation": gen_idx,
                "best_fitness": round(best_ev.fitness, 6),
                "avg_fitness": round(avg_fit, 6),
                "best_flow_cost": round(best_ev.flow_cost, 2),
                "best_closeness_score": round(best_ev.closeness_score, 2),
                "best_conflict_score": round(best_ev.conflict_score, 2),
                "best_evacuation_dist": round(best_ev.evacuation_dist, 3),
            }
        )

    record_generation(0, scored_pop)

    # Ciclo evolutivo
    for gen in range(1, generations + 1):
        elites = extract_distinct_top(scored_pop, scenario, limit=elite_count)
        next_scored: List[Tuple[Individual, EvaluationResult]] = list(elites)

        offspring_needed = pop_size - len(next_scored)
        new_children: List[Individual] = []
        while len(new_children) < offspring_needed:
            p1 = tournament_select(rng, scored_pop, tournament_k)
            p2 = tournament_select(rng, scored_pop, tournament_k)
            c1, c2 = crossover_individuals(rng, p1, p2, scenario, config.crossover_prob)
            c1 = mutate_individual(rng, c1, scenario, config.mutation_prob)
            new_children.append(c1)
            if len(new_children) < offspring_needed:
                c2 = mutate_individual(rng, c2, scenario, config.mutation_prob)
                new_children.append(c2)

        for child in new_children:
            ev = evaluate_individual(child, scenario, w)
            next_scored.append((child, ev))
        total_evaluations += len(new_children)

        scored_pop = next_scored
        gen_worst = min(scored_pop, key=lambda x: x[1].fitness)
        if gen_worst[1].fitness < worst_seen[1].fitness:
            worst_seen = gen_worst
        if gen == mid_gen or gen == generations:
            spectrum_pool.extend(scored_pop)

        hall_of_fame = extract_distinct_top(
            hall_of_fame + scored_pop, scenario, limit=max(3, elite_count)
        )
        record_generation(gen, scored_pop)

    elapsed_ms = (time.perf_counter() - t0) * 1000.0
    final_best_fitness = history[-1]["best_fitness"]
    convergence_gen = next(
        (h["generation"] for h in history if h["best_fitness"] >= final_best_fitness - 1e-6),
        generations,
    )

    top_3_raw = hall_of_fame[:3]
    top_3 = []
    for rank, (ind, _) in enumerate(top_3_raw, start=1):
        detailed_ev = evaluate_individual(ind, scenario, w, include_details=True)
        top_3.append(
            {
                "rank": rank,
                "individual": ind.to_dict(scenario),
                "evaluation": detailed_ev.to_dict(),
            }
        )

    # Espectro de viabilidad: Mejor, Intermedio (más cercano al punto medio) y Peor
    best_ind, best_ev_raw = hall_of_fame[0]
    worst_ind, worst_ev_raw = worst_seen
    mid_target = (best_ev_raw.fitness + worst_ev_raw.fitness) / 2.0
    excluded_keys = {
        best_ind.phenotype_key(scenario.rows, scenario.cols),
        worst_ind.phenotype_key(scenario.rows, scenario.cols),
    }
    mid_candidates = [
        item for item in spectrum_pool
        if item[0].phenotype_key(scenario.rows, scenario.cols) not in excluded_keys
    ]
    mid_ind, _ = (
        min(mid_candidates, key=lambda x: abs(x[1].fitness - mid_target))
        if mid_candidates
        else (best_ind, best_ev_raw)
    )

    viability_spectrum = []
    for tier, label, cand_ind in [
        ("best", "Mejor Encontrado", best_ind),
        ("median", "Nivel Intermedio", mid_ind),
        ("worst", "Peor Evaluado", worst_ind),
    ]:
        ev_det = evaluate_individual(cand_ind, scenario, w, include_details=True)
        viability_spectrum.append(
            {
                "tier": tier,
                "label": label,
                "individual": cand_ind.to_dict(scenario),
                "evaluation": ev_det.to_dict(),
            }
        )

    return {
        "scenario_id": scenario.id,
        "weights": {
            "flow": round(w.flow, 4),
            "closeness": round(w.closeness, 4),
            "conflicts": round(w.conflicts, 4),
            "evacuation": round(w.evacuation, 4),
        },
        "config": {
            "pop_size": pop_size,
            "generations": generations,
            "crossover_prob": config.crossover_prob,
            "mutation_prob": config.mutation_prob,
            "elitism_pct": config.elitism_pct,
            "elite_count": elite_count,
            "tournament_k": tournament_k,
            "seed": config.seed,
        },
        "metrics": {
            "elapsed_ms": round(elapsed_ms, 2),
            "total_evaluations": total_evaluations,
            "convergence_generation": convergence_gen,
            "optimum_reached_generation": optimum_reached_gen,
            "best_fitness": final_best_fitness,
        },
        "history": history,
        "top_3": top_3,
        "viability_spectrum": viability_spectrum,
    }
