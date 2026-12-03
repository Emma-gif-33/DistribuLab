"""Ejecutor CLI independiente del Algoritmo Genético DistribuLab."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from distribulab.baselines import run_brute_force_validation, run_comparison_benchmark
from distribulab.fitness import Weights
from distribulab.ga import GAConfig, run_genetic_algorithm
from distribulab.scenarios import get_scenario


def main() -> None:
    parser = argparse.ArgumentParser(
        description="DistribuLab — Ejecución independiente del Algoritmo Genético"
    )
    parser.add_argument(
        "--modo",
        choices=["optimizar", "comparar", "validar"],
        default="optimizar",
        help="Modo de ejecución: optimizar (4x4), comparar (multi-semilla) o validar (fuerza bruta 3x3).",
    )
    parser.add_argument(
        "--escenario",
        default=None,
        help="ID del escenario (base_12_4x4 o validacion_8_3x3).",
    )
    parser.add_argument("--poblacion", type=int, default=120)
    parser.add_argument("--generaciones", type=int, default=160)
    parser.add_argument("--cruza", type=float, default=0.85)
    parser.add_argument("--mutacion", type=float, default=0.30)
    parser.add_argument("--elitismo", type=float, default=0.05)
    parser.add_argument("--semilla", type=int, default=21)
    parser.add_argument("--num-semillas", type=int, default=5)
    parser.add_argument("--salida-json", type=Path, default=None)

    args = parser.parse_args()
    default_sc = "validacion_8_3x3" if args.modo == "validar" else "base_12_4x4"
    scenario = get_scenario(args.escenario or default_sc)

    weights = Weights(flow=0.30, closeness=0.25, conflicts=0.25, evacuation=0.20)
    config = GAConfig(
        pop_size=args.poblacion,
        generations=args.generaciones,
        crossover_prob=args.cruza,
        mutation_prob=args.mutacion,
        elitism_pct=args.elitismo,
        seed=args.semilla,
    )

    if args.modo == "optimizar":
        result = run_genetic_algorithm(scenario, weights, config)
        print(f"=== DistribuLab AG ({scenario.name}) ===")
        print(f"Mejor aptitud: {result['metrics']['best_fitness']:.6f} ({result['metrics']['best_fitness']*100:.2f}%)")
        print(f"Generación convergencia: {result['metrics']['convergence_generation']}")
        print(f"Evaluaciones: {result['metrics']['total_evaluations']} | Tiempo: {result['metrics']['elapsed_ms']} ms")
        print("\nTop 3 soluciones distintas:")
        for item in result["top_3"]:
            ind = item["individual"]
            ev = item["evaluation"]
            print(
                f"  #{item['rank']} | Aptitud={ev['fitness_pct']}% | Flujo={ev['flow_cost']} | "
                f"Cercanía={ev['closeness_score']} | Conflictos={ev['conflict_count']} ({ev['conflict_score']}) | "
                f"Evac={ev['evacuation_dist']} | Accesos={ind['access_pair']} | Pasillos={ind['corridor_cells']}"
            )
    elif args.modo == "comparar":
        result = run_comparison_benchmark(scenario, weights, config, num_seeds=args.num_semillas)
        print(f"=== Comparativa ({args.num_semillas} semillas, {result['evaluations_per_run']} evals/corrida) ===")
        for method, stats in result["summary"].items():
            print(f"  {method:20s}: media={stats['mean']*100:.2f}% (±{stats['std']*100:.2f}%)")
    else:
        result = run_brute_force_validation(scenario, weights, config)
        bf = result["brute_force"]
        print(f"=== Validación Fuerza Bruta ({bf['total_combinations_evaluated']:,} combinaciones en {bf['elapsed_ms']} ms) ===")
        print(f"  Óptimo global: {bf['optimal_evaluation']['fitness_pct']}%")
        print(f"  Mejor AG:      {result['ga_run']['metrics']['best_fitness']*100:.2f}%")
        print(f"  Alcanzado en generación: {result['optimum_reached_generation']} | Gap: {result['optimality_gap_pct']}%")

    if args.salida_json is not None:
        args.salida_json.write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"\nResultado guardado en {args.salida_json}")


if __name__ == "__main__":
    main()
