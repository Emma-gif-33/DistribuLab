"""Servidor API REST en Flask para DistribuLab."""

from __future__ import annotations

from flask import Flask, jsonify, request
from flask_cors import CORS

from distribulab.baselines import (
    run_brute_force_validation,
    run_comparison_benchmark,
)
from distribulab.fitness import Weights, evaluate_individual
from distribulab.ga import GAConfig, run_genetic_algorithm
from distribulab.scenarios import get_scenario, get_scenarios


def _parse_weights(payload: dict) -> Weights:
    w = payload.get("weights", {}) or {}
    return Weights(
        flow=float(w.get("flow", 0.30)),
        closeness=float(w.get("closeness", 0.25)),
        conflicts=float(w.get("conflicts", 0.25)),
        evacuation=float(w.get("evacuation", 0.20)),
    )


def _parse_ga_config(payload: dict) -> GAConfig:
    cfg = payload.get("config", {}) or {}
    return GAConfig(
        pop_size=max(10, min(500, int(cfg.get("pop_size", 120)))),
        generations=max(5, min(1000, int(cfg.get("generations", 160)))),
        crossover_prob=max(0.0, min(1.0, float(cfg.get("crossover_prob", 0.85)))),
        mutation_prob=max(0.0, min(1.0, float(cfg.get("mutation_prob", 0.30)))),
        elitism_pct=max(0.01, min(0.50, float(cfg.get("elitism_pct", 0.05)))),
        tournament_k=max(2, min(10, int(cfg.get("tournament_k", 3)))),
        seed=int(cfg.get("seed", 21)),
    )


def create_app() -> Flask:
    app = Flask(__name__)
    CORS(app)

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok", "service": "DistribuLab API"})

    @app.get("/api/scenarios")
    def list_scenarios():
        scenarios = get_scenarios()
        return jsonify(
            {
                "scenarios": [sc.to_metadata_dict() for sc in scenarios.values()],
                "default_scenario_id": "base_12_4x4",
            }
        )

    @app.get("/api/scenarios/<scenario_id>")
    def scenario_detail(scenario_id: str):
        try:
            sc = get_scenario(scenario_id)
        except KeyError as exc:
            return jsonify({"error": str(exc)}), 404
        return jsonify(sc.to_metadata_dict())

    @app.post("/api/optimize")
    def optimize():
        payload = request.get_json(silent=True) or {}
        scenario_id = payload.get("scenario_id", "base_12_4x4")
        try:
            scenario = get_scenario(scenario_id)
        except KeyError as exc:
            return jsonify({"error": str(exc)}), 404

        weights = _parse_weights(payload)
        config = _parse_ga_config(payload)
        result = run_genetic_algorithm(scenario, weights, config)

        manual_ev = evaluate_individual(
            scenario.manual_individual, scenario, weights, include_details=True
        )
        result["manual_reference"] = {
            "individual": scenario.manual_individual.to_dict(scenario),
            "evaluation": manual_ev.to_dict(),
        }
        return jsonify(result)

    @app.post("/api/compare")
    def compare():
        payload = request.get_json(silent=True) or {}
        scenario_id = payload.get("scenario_id", "base_12_4x4")
        try:
            scenario = get_scenario(scenario_id)
        except KeyError as exc:
            return jsonify({"error": str(exc)}), 404

        weights = _parse_weights(payload)
        config = _parse_ga_config(payload)
        num_seeds = max(2, min(15, int(payload.get("num_seeds", 5))))
        benchmark = run_comparison_benchmark(scenario, weights, config, num_seeds=num_seeds)
        return jsonify(benchmark)

    @app.post("/api/validate-brute-force")
    def validate_brute_force():
        payload = request.get_json(silent=True) or {}
        scenario_id = payload.get("scenario_id", "validacion_8_3x3")
        try:
            scenario = get_scenario(scenario_id)
        except KeyError as exc:
            return jsonify({"error": str(exc)}), 404

        if not scenario.allow_brute_force:
            return (
                jsonify(
                    {
                        "error": (
                            f"El escenario '{scenario_id}' no admite fuerza bruta exacta "
                            "(espacio combinatorio > 10^14). Use 'validacion_8_3x3'."
                        )
                    }
                ),
                400,
            )

        weights = _parse_weights(payload)
        config = _parse_ga_config(payload)
        validation = run_brute_force_validation(scenario, weights, config)
        return jsonify(validation)

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
