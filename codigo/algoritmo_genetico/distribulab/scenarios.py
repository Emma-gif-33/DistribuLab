"""Carga y registro en memoria de los escenarios disponibles."""

from pathlib import Path
from typing import Dict
from .models import Scenario, load_scenario_from_json

DATA_DIR = Path(__file__).resolve().parent.parent / "data"

_SCENARIOS_CACHE: Dict[str, Scenario] = {}


def get_scenarios() -> Dict[str, Scenario]:
    if not _SCENARIOS_CACHE:
        for json_file in sorted(DATA_DIR.glob("*.json")):
            sc = load_scenario_from_json(json_file)
            _SCENARIOS_CACHE[sc.id] = sc
    return _SCENARIOS_CACHE


def get_scenario(scenario_id: str) -> Scenario:
    scenarios = get_scenarios()
    if scenario_id not in scenarios:
        raise KeyError(f"Escenario '{scenario_id}' no encontrado. Disponibles: {list(scenarios.keys())}")
    return scenarios[scenario_id]
