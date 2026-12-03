"""Pruebas unitarias e integrales del motor AG y API Flask de DistribuLab."""

import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app import create_app
from distribulab.baselines import solve_brute_force_exact
from distribulab.fitness import Weights, evaluate_individual
from distribulab.ga import GAConfig, run_genetic_algorithm
from distribulab.models import CORRIDOR_CELL
from distribulab.scenarios import get_scenario


def test_base_scenario_structure():
    sc = get_scenario("base_12_4x4")
    assert sc.rows == 4 and sc.cols == 4
    assert sc.num_areas == 12
    assert sc.num_corridors == 4
    assert len(sc.perimeter_cells) == 12


def test_ga_produces_distinct_valid_top3():
    sc = get_scenario("base_12_4x4")
    w = Weights(0.30, 0.25, 0.25, 0.20)
    res = run_genetic_algorithm(sc, w, GAConfig(pop_size=60, generations=50, seed=21))

    assert len(res["top_3"]) == 3
    seen_layouts = set()
    for entry in res["top_3"]:
        ind = entry["individual"]
        assert sorted(ind["area_perm"]) == list(range(12))
        assert len(ind["corridor_cells"]) == 4
        ent, ext = ind["access_pair"]
        assert ent != ext
        assert ent in sc.perimeter_cells and ext in sc.perimeter_cells
        grid = ind["grid_flat"]
        assert grid.count(CORRIDOR_CELL) == 4
        key = (tuple(grid), (ent, ext))
        assert key not in seen_layouts
        seen_layouts.add(key)


def test_brute_force_consistency_with_evaluator():
    sc = get_scenario("validacion_8_3x3")
    w = Weights(0.30, 0.25, 0.25, 0.20)
    bf = solve_brute_force_exact(sc, w)
    assert bf["total_combinations_evaluated"] == 362880 * 56
    assert 0.0 < bf["optimal_evaluation"]["fitness"] <= 1.0


def test_flask_api_endpoints():
    app = create_app()
    client = app.test_client()

    r_health = client.get("/api/health")
    assert r_health.status_code == 200

    r_sc = client.get("/api/scenarios")
    assert r_sc.status_code == 200
    assert len(r_sc.get_json()["scenarios"]) == 2

    r_opt = client.post(
        "/api/optimize",
        json={
            "scenario_id": "base_12_4x4",
            "weights": {"flow": 0.3, "closeness": 0.25, "conflicts": 0.25, "evacuation": 0.2},
            "config": {"pop_size": 40, "generations": 30, "seed": 21},
        },
    )
    assert r_opt.status_code == 200
    data_opt = r_opt.get_json()
    assert len(data_opt["history"]) == 31
    assert len(data_opt["top_3"]) == 3
    assert len(data_opt["viability_spectrum"]) == 3
    b_fit, m_fit, w_fit = [v["evaluation"]["fitness"] for v in data_opt["viability_spectrum"]]
    assert b_fit >= m_fit >= w_fit

    r_cmp = client.post(
        "/api/compare",
        json={
            "scenario_id": "base_12_4x4",
            "config": {"pop_size": 30, "generations": 20, "seed": 21},
            "num_seeds": 3,
        },
    )
    assert r_cmp.status_code == 200
    data_cmp = r_cmp.get_json()
    assert data_cmp["num_seeds"] == 3
    assert data_cmp["summary"]["genetic_algorithm"]["mean"] > data_cmp["summary"]["manual_layout"]["mean"]

    r_val = client.post(
        "/api/validate-brute-force",
        json={
            "scenario_id": "validacion_8_3x3",
            "config": {"pop_size": 120, "generations": 160, "mutation_prob": 0.30, "seed": 21},
        },
    )
    assert r_val.status_code == 200
    data_val = r_val.get_json()
    assert data_val["reached_global_optimum"] is True
