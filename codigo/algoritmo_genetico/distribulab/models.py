"""Modelos de dominio y carga de escenarios para DistribuLab."""

from __future__ import annotations

from dataclasses import dataclass, field
import json
from pathlib import Path
from typing import Dict, List, Tuple
import numpy as np

CORRIDOR_CELL = -1


@dataclass(frozen=True)
class Area:
    id: int
    code: str
    name: str
    category: str
    color: str
    generates_noise: bool = False
    requires_silence: bool = False
    hazardous: bool = False          # Área de riesgo para distancia de evacuación
    needs_window: bool = False
    needs_entrance: bool = False


@dataclass(frozen=True)
class Individual:
    """Genotipo explícito con las 3 Variables de Decisión (VD) del problema.

    - VD 1 (area_perm): Permutación de longitud N con los índices [0..N-1] de las áreas.
    - VD 2 (access_pair): Par ordenado (entrance_cell, emergency_exit_cell) en el perímetro.
    - VD 3 (corridor_cells): Tupla ordenada de K índices de celda [0..M-1] que fungen como pasillos.
    """

    area_perm: Tuple[int, ...]
    access_pair: Tuple[int, int]
    corridor_cells: Tuple[int, ...]

    def decode_grid(self, rows: int, cols: int) -> List[int]:
        """Convierte las 3 VD en el plano lineal de M = rows * cols celdas."""
        total = rows * cols
        corridor_set = set(self.corridor_cells)
        grid = [CORRIDOR_CELL] * total
        area_idx = 0
        for cell in range(total):
            if cell not in corridor_set:
                grid[cell] = self.area_perm[area_idx]
                area_idx += 1
        return grid

    def phenotype_key(self, rows: int, cols: int) -> Tuple[Tuple[int, ...], Tuple[int, int]]:
        """Clave canónica del fenotipo para garantizar individuos distintos en elitismo y Top-3."""
        return (tuple(self.decode_grid(rows, cols)), self.access_pair)

    def to_dict(self, scenario: "Scenario") -> Dict:
        grid_flat = self.decode_grid(scenario.rows, scenario.cols)
        grid_2d = [
            grid_flat[r * scenario.cols : (r + 1) * scenario.cols]
            for r in range(scenario.rows)
        ]
        ent, ext = self.access_pair
        return {
            "area_perm": list(self.area_perm),
            "area_perm_codes": [scenario.areas[i].code for i in self.area_perm],
            "access_pair": [ent, ext],
            "entrance_coord": list(scenario.cell_coords[ent]),
            "emergency_exit_coord": list(scenario.cell_coords[ext]),
            "corridor_cells": list(self.corridor_cells),
            "corridor_coords": [list(scenario.cell_coords[c]) for c in self.corridor_cells],
            "grid_flat": grid_flat,
            "grid_2d": grid_2d,
        }


@dataclass
class Scenario:
    id: str
    name: str
    description: str
    rows: int
    cols: int
    num_corridors: int
    perimeter_cells: List[int]
    window_cells: List[int]
    areas: List[Area]
    flow_matrix: np.ndarray            # N x N: desplazamientos diarios
    closeness_matrix: np.ndarray       # N x N: cercanía deseada (escala SLP)
    incompatibility_matrix: np.ndarray # N x N: penalización por contigüidad
    window_penalty: float              # Penalización si requiere ventana y no está en celda ventana
    entrance_max_dist: int             # Distancia máxima aceptable a entrada principal si needs_entrance
    entrance_penalty_per_unit: float   # Penalización por unidad extra de distancia a la entrada
    manual_individual: Individual      # Distribución manual de referencia
    allow_brute_force: bool = False

    # Campos precalculados para evaluación rápida
    cell_coords: List[Tuple[int, int]] = field(init=False)
    cell_dist_matrix: np.ndarray = field(init=False)
    adjacent_cell_pairs: List[Tuple[int, int]] = field(init=False)
    window_cell_set: set = field(init=False)
    risk_area_ids: List[int] = field(init=False)
    entrance_area_ids: List[int] = field(init=False)
    window_area_ids: List[int] = field(init=False)
    bounds: Dict[str, float] = field(init=False)

    def __post_init__(self) -> None:
        total_cells = self.rows * self.cols
        if len(self.areas) + self.num_corridors != total_cells:
            raise ValueError(
                f"Inconsistencia en escenario {self.id}: "
                f"{len(self.areas)} áreas + {self.num_corridors} pasillos != {total_cells} celdas."
            )

        self.cell_coords = [(idx // self.cols, idx % self.cols) for idx in range(total_cells)]
        dist = np.zeros((total_cells, total_cells), dtype=np.int32)
        adj_pairs: List[Tuple[int, int]] = []
        for u in range(total_cells):
            ru, cu = self.cell_coords[u]
            for v in range(u + 1, total_cells):
                rv, cv = self.cell_coords[v]
                d = abs(ru - rv) + abs(cu - cv)
                dist[u, v] = d
                dist[v, u] = d
                if d == 1:
                    adj_pairs.append((u, v))

        self.cell_dist_matrix = dist
        self.adjacent_cell_pairs = adj_pairs
        self.window_cell_set = set(self.window_cells)
        self.risk_area_ids = [a.id for a in self.areas if a.hazardous]
        self.entrance_area_ids = [a.id for a in self.areas if a.needs_entrance]
        self.window_area_ids = [a.id for a in self.areas if a.needs_window]
        self.bounds = self._compute_normalization_bounds()

    @property
    def num_areas(self) -> int:
        return len(self.areas)

    @property
    def total_cells(self) -> int:
        return self.rows * self.cols

    def _compute_normalization_bounds(self) -> Dict[str, float]:
        """Calcula cotas superiores analíticas y ajustadas del escenario para normalizar las 4 VO a [0, 1]."""
        n = self.num_areas
        max_cell_dist = (self.rows - 1) + (self.cols - 1)

        # 1. Cota superior de costo de flujo: emparejar flujos más altos con mayores distancias posibles
        upper_flows = np.sort(self.flow_matrix[np.triu_indices(n, k=1)])[::-1]
        upper_dists = np.sort(
            self.cell_dist_matrix[np.triu_indices(self.total_cells, k=1)]
        )[::-1][: len(upper_flows)]
        f1_max = float(np.sum(upper_flows * upper_dists)) or 1.0

        # 2. Cota superior de cercanía deseada: máximo número de adyacencias posibles entre N áreas
        max_adj_edges = min(len(self.adjacent_cell_pairs), n * (n - 1) // 2)
        upper_closeness = np.sort(self.closeness_matrix[np.triu_indices(n, k=1)])[::-1]
        f2_max = float(np.sum(upper_closeness[:max_adj_edges])) or 1.0

        # 3. Cota superior de conflictos (adyacencia incompatible + ventanas + lejanía a entrada)
        upper_incomp = np.sort(self.incompatibility_matrix[np.triu_indices(n, k=1)])[::-1]
        adj_incomp_max = float(np.sum(upper_incomp[:max_adj_edges]))
        win_pen_max = len(self.window_area_ids) * self.window_penalty
        ent_pen_max = (
            len(self.entrance_area_ids)
            * max(0, max_cell_dist - self.entrance_max_dist)
            * self.entrance_penalty_per_unit
        )
        f3_max = (adj_incomp_max + win_pen_max + ent_pen_max) or 1.0

        # 4. Cota superior de distancia promedio de evacuación
        f4_max = float(max_cell_dist) or 1.0

        return {
            "flow_max": f1_max,
            "closeness_max": f2_max,
            "conflicts_max": f3_max,
            "evacuation_max": f4_max,
        }

    def to_metadata_dict(self) -> Dict:
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "rows": self.rows,
            "cols": self.cols,
            "total_cells": self.total_cells,
            "num_areas": self.num_areas,
            "num_corridors": self.num_corridors,
            "perimeter_cells": self.perimeter_cells,
            "window_cells": self.window_cells,
            "allow_brute_force": self.allow_brute_force,
            "bounds": self.bounds,
            "areas": [
                {
                    "id": a.id,
                    "code": a.code,
                    "name": a.name,
                    "category": a.category,
                    "color": a.color,
                    "generates_noise": a.generates_noise,
                    "requires_silence": a.requires_silence,
                    "hazardous": a.hazardous,
                    "needs_window": a.needs_window,
                    "needs_entrance": a.needs_entrance,
                }
                for a in self.areas
            ],
            "flow_matrix": self.flow_matrix.tolist(),
            "closeness_matrix": self.closeness_matrix.tolist(),
            "incompatibility_matrix": self.incompatibility_matrix.tolist(),
        }


def load_scenario_from_json(path: Path) -> Scenario:
    raw = json.loads(path.read_text(encoding="utf-8"))
    areas = [Area(**a) for a in raw["areas"]]
    manual = Individual(
        area_perm=tuple(raw["manual_individual"]["area_perm"]),
        access_pair=tuple(raw["manual_individual"]["access_pair"]),
        corridor_cells=tuple(sorted(raw["manual_individual"]["corridor_cells"])),
    )
    return Scenario(
        id=raw["id"],
        name=raw["name"],
        description=raw["description"],
        rows=raw["rows"],
        cols=raw["cols"],
        num_corridors=raw["num_corridors"],
        perimeter_cells=raw["perimeter_cells"],
        window_cells=raw["window_cells"],
        areas=areas,
        flow_matrix=np.array(raw["flow_matrix"], dtype=np.float64),
        closeness_matrix=np.array(raw["closeness_matrix"], dtype=np.float64),
        incompatibility_matrix=np.array(raw["incompatibility_matrix"], dtype=np.float64),
        window_penalty=float(raw["window_penalty"]),
        entrance_max_dist=int(raw["entrance_max_dist"]),
        entrance_penalty_per_unit=float(raw["entrance_penalty_per_unit"]),
        manual_individual=manual,
        allow_brute_force=bool(raw.get("allow_brute_force", False)),
    )
