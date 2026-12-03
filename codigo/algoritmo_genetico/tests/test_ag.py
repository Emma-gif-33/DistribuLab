"""Pruebas unitarias independientes del motor del Algoritmo Genético."""

import sys
from pathlib import Path

AG_DIR = Path(__file__).resolve().parent.parent
if str(AG_DIR) not in sys.path:
    sys.path.insert(0, str(AG_DIR))

from distribulab.baselines import run_brute_force_validation, run_comparison_benchmark
from distribulab.fitness import Weights
from distribulab.ga import GAConfig, run_genetic_algorithm
from distribulab.scenarios import get_scenario


def test_standalone_ga_base_4x4():
    sc = get_scenario("base_12_4x4")
    res = run_genetic_algorithm(sc, Weights(), GAConfig(pop_size=60, generations=50, seed=21))
    assert len(res["top_3"]) == 3
    assert res["metrics"]["best_fitness"] > 0.70


def test_standalone_ga_reaches_brute_force_optimum():
    sc = get_scenario("validacion_8_3x3")
    val = run_brute_force_validation(
        sc, Weights(), GAConfig(pop_size=120, generations=160, mutation_prob=0.30, seed=21)
    )
    assert val["reached_global_optimum"] is True
    assert val["optimality_gap_pct"] == 0.0


def test_standalone_comparison():
    sc = get_scenario("base_12_4x4")
    cmp_res = run_comparison_benchmark(sc, Weights(), GAConfig(pop_size=30, generations=25, seed=21), num_seeds=3)
    assert cmp_res["summary"]["genetic_algorithm"]["mean"] > cmp_res["summary"]["manual_layout"]["mean"]
