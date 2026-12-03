"""Evaluación matemática de las 4 Variables a Optimizar (VO) y función de aptitud."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Dict, List, Optional
from .models import CORRIDOR_CELL, Individual, Scenario


@dataclass(frozen=True)
class Weights:
    flow: float = 0.30
    closeness: float = 0.25
    conflicts: float = 0.25
    evacuation: float = 0.20

    def normalized(self) -> "Weights":
        total = self.flow + self.closeness + self.conflicts + self.evacuation
        if total <= 0:
            return Weights(0.25, 0.25, 0.25, 0.25)
        return Weights(
            flow=self.flow / total,
            closeness=self.closeness / total,
            conflicts=self.conflicts / total,
            evacuation=self.evacuation / total,
        )

    def as_tuple(self) -> tuple:
        w = self.normalized()
        return (round(w.flow, 6), round(w.closeness, 6), round(w.conflicts, 6), round(w.evacuation, 6))


@dataclass
class EvaluationResult:
    fitness: float
    flow_cost: float
    closeness_score: float
    conflict_score: float
    conflict_count: int
    evacuation_dist: float
    norm_flow: float
    norm_closeness: float
    norm_conflicts: float
    norm_evacuation: float
    details: Optional[List[str]] = None

    def to_dict(self) -> Dict:
        data = {
            "fitness": round(self.fitness, 6),
            "fitness_pct": round(self.fitness * 100.0, 2),
            "flow_cost": round(self.flow_cost, 2),
            "closeness_score": round(self.closeness_score, 2),
            "conflict_score": round(self.conflict_score, 2),
            "conflict_count": int(self.conflict_count),
            "evacuation_dist": round(self.evacuation_dist, 3),
            "normalized": {
                "flow": round(self.norm_flow, 4),
                "closeness": round(self.norm_closeness, 4),
                "conflicts": round(self.norm_conflicts, 4),
                "evacuation": round(self.norm_evacuation, 4),
            },
        }
        if self.details is not None:
            data["details"] = self.details
        return data


def evaluate_individual(
    ind: Individual,
    scenario: Scenario,
    weights: Weights,
    include_details: bool = False,
) -> EvaluationResult:
    """Evalúa un individuo calculando las 4 VO y su aptitud ponderada en [0, 1]."""
    w = weights.normalized()
    n = scenario.num_areas
    total_cells = scenario.total_cells

    # Mapear área -> celda y celda -> área
    corridor_set = set(ind.corridor_cells)
    cell_to_area = [CORRIDOR_CELL] * total_cells
    area_to_cell = [0] * n

    p_idx = 0
    for cell in range(total_cells):
        if cell not in corridor_set:
            area_id = ind.area_perm[p_idx]
            cell_to_area[cell] = area_id
            area_to_cell[area_id] = cell
            p_idx += 1

    dist_mat = scenario.cell_dist_matrix
    flow_mat = scenario.flow_matrix
    close_mat = scenario.closeness_matrix
    incomp_mat = scenario.incompatibility_matrix

    # 1. Costo de flujo diario entre todos los pares de áreas (minimizar)
    flow_cost = 0.0
    for i in range(n):
        ci = area_to_cell[i]
        for j in range(i + 1, n):
            f_ij = flow_mat[i, j]
            if f_ij > 0:
                flow_cost += f_ij * dist_mat[ci, area_to_cell[j]]

    # 2. Cercanía deseada (maximizar) y 3a. Conflictos de adyacencia (minimizar)
    closeness_score = 0.0
    conflict_score = 0.0
    conflict_count = 0
    details: List[str] = []

    for u, v in scenario.adjacent_cell_pairs:
        au = cell_to_area[u]
        av = cell_to_area[v]
        if au != CORRIDOR_CELL and av != CORRIDOR_CELL:
            c_val = close_mat[au, av]
            if c_val > 0:
                closeness_score += c_val
            inc_val = incomp_mat[au, av]
            if inc_val > 0:
                conflict_score += inc_val
                conflict_count += 1
                if include_details:
                    details.append(
                        f"Incompatibilidad adyacente: {scenario.areas[au].name} junto a {scenario.areas[av].name} (+{inc_val:.0f})"
                    )

    # 3b. Conflictos de ubicación: requerimiento de ventana y cercanía a entrada principal
    ent_cell, exit_cell = ind.access_pair
    win_set = scenario.window_cell_set
    for area_id in scenario.window_area_ids:
        if area_to_cell[area_id] not in win_set:
            conflict_score += scenario.window_penalty
            conflict_count += 1
            if include_details:
                details.append(
                    f"Sin ventana: {scenario.areas[area_id].name} requiere celda con ventana (+{scenario.window_penalty:.0f})"
                )

    for area_id in scenario.entrance_area_ids:
        d_ent = int(dist_mat[area_to_cell[area_id], ent_cell])
        if d_ent > scenario.entrance_max_dist:
            pen = (d_ent - scenario.entrance_max_dist) * scenario.entrance_penalty_per_unit
            conflict_score += pen
            conflict_count += 1
            if include_details:
                details.append(
                    f"Lejos de entrada: {scenario.areas[area_id].name} a distancia {d_ent} de entrada principal (+{pen:.0f})"
                )

    # 4. Distancia promedio de evacuación desde áreas de riesgo a la salida de emergencia (minimizar)
    if scenario.risk_area_ids:
        evac_sum = sum(int(dist_mat[area_to_cell[a_id], exit_cell]) for a_id in scenario.risk_area_ids)
        evacuation_dist = evac_sum / len(scenario.risk_area_ids)
    else:
        evacuation_dist = 0.0

    # Normalización acotada en [0, 1] donde 1 = ideal y 0 = cota máxima de penalización
    bounds = scenario.bounds
    norm_flow = max(0.0, min(1.0, 1.0 - (flow_cost / bounds["flow_max"])))
    norm_closeness = max(0.0, min(1.0, closeness_score / bounds["closeness_max"]))
    norm_conflicts = max(0.0, min(1.0, 1.0 - (conflict_score / bounds["conflicts_max"])))
    norm_evacuation = max(0.0, min(1.0, 1.0 - (evacuation_dist / bounds["evacuation_max"])))

    fitness = (
        w.flow * norm_flow
        + w.closeness * norm_closeness
        + w.conflicts * norm_conflicts
        + w.evacuation * norm_evacuation
    )

    return EvaluationResult(
        fitness=float(fitness),
        flow_cost=float(flow_cost),
        closeness_score=float(closeness_score),
        conflict_score=float(conflict_score),
        conflict_count=conflict_count,
        evacuation_dist=float(evacuation_dist),
        norm_flow=float(norm_flow),
        norm_closeness=float(norm_closeness),
        norm_conflicts=float(norm_conflicts),
        norm_evacuation=float(norm_evacuation),
        details=details if include_details else None,
    )
