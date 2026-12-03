import React from 'react';
import FloorPlanGrid from './FloorPlanGrid';

export default function BenchmarkView({ benchmark, scenario }) {
  if (!benchmark) return null;

  const { summary, per_seed, num_seeds, evaluations_per_run, manual_reference } = benchmark;
  const methods = [
    {
      key: 'genetic_algorithm',
      label: 'Algoritmo Genético (DistribuLab)',
      color: '#2563eb',
      stats: summary.genetic_algorithm,
    },
    {
      key: 'random_search',
      label: 'Búsqueda Aleatoria Uniforme',
      color: '#f59e0b',
      stats: summary.random_search,
    },
    {
      key: 'manual_layout',
      label: 'Distribución Manual Base',
      color: '#64748b',
      stats: summary.manual_layout,
    },
  ];

  const width = 720;
  const height = 260;
  const padLeft = 58;
  const padBottom = 42;
  const padTop = 26;
  const innerH = height - padTop - padBottom;

  const toY = (val) => padTop + (1 - val) * innerH;

  return (
    <div className="stack-lg">
      <div className="chart-card">
        <div className="chart-header-bar">
          <div>
            <h4>
              Comparativa Estadística ({num_seeds} semillas × {evaluations_per_run.toLocaleString()} evaluaciones)
            </h4>
            <p className="muted-text">
              Cada barra representa la aptitud media y las líneas verticales indican el rango [mín, máx] bajo el mismo presupuesto exacto de evaluaciones.
            </p>
          </div>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} className="svg-chart">
          {[0, 0.25, 0.5, 0.75, 1.0].map((val) => (
            <g key={val}>
              <line
                x1={padLeft}
                y1={toY(val)}
                x2={width - 24}
                y2={toY(val)}
                stroke="#e2e8f0"
                strokeDasharray="3 3"
              />
              <text x={padLeft - 8} y={toY(val) + 4} textAnchor="end" fontSize="11" fill="#64748b">
                {(val * 100).toFixed(0)}%
              </text>
            </g>
          ))}

          {methods.map((m, idx) => {
            const groupX = padLeft + 115 + idx * 210;
            const barW = 92;
            const yMean = toY(m.stats.mean);
            const barH = height - padBottom - yMean;
            const yMin = toY(m.stats.min);
            const yMax = toY(m.stats.max);

            return (
              <g key={m.key}>
                <rect
                  x={groupX - barW / 2}
                  y={yMean}
                  width={barW}
                  height={Math.max(2, barH)}
                  rx="6"
                  fill={m.color}
                  opacity="0.88"
                />
                {m.stats.max > m.stats.min && (
                  <g stroke="#0f172a" strokeWidth="2">
                    <line x1={groupX} y1={yMax} x2={groupX} y2={yMin} />
                    <line x1={groupX - 10} y1={yMax} x2={groupX + 10} y2={yMax} />
                    <line x1={groupX - 10} y1={yMin} x2={groupX + 10} y2={yMin} />
                  </g>
                )}
                <text
                  x={groupX}
                  y={Math.min(yMean, yMax) - 8}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="#0f172a"
                >
                  {(m.stats.mean * 100).toFixed(2)}% (±{(m.stats.std * 100).toFixed(2)}%)
                </text>
                <text
                  x={groupX}
                  y={height - 16}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#334155"
                >
                  {m.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="card-panel">
        <h4>Resultados por Semilla Aleatoria (Presupuesto Idéntico = {evaluations_per_run.toLocaleString()} evals)</h4>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Semilla</th>
                <th>Evaluaciones</th>
                <th>Aptitud AG</th>
                <th>Aptitud Búsqueda Aleatoria</th>
                <th>Aptitud Distribución Manual</th>
                <th>Ventaja AG vs. Aleatoria</th>
                <th>Ventaja AG vs. Manual</th>
              </tr>
            </thead>
            <tbody>
              {per_seed.map((row) => {
                const diffRnd = (row.ga_fitness - row.random_fitness) * 100;
                const diffMan = (row.ga_fitness - row.manual_fitness) * 100;
                return (
                  <tr key={row.seed}>
                    <td><code>{row.seed}</code></td>
                    <td>{row.evaluations.toLocaleString()}</td>
                    <td><strong>{(row.ga_fitness * 100).toFixed(2)}%</strong></td>
                    <td>{(row.random_fitness * 100).toFixed(2)}%</td>
                    <td>{(row.manual_fitness * 100).toFixed(2)}%</td>
                    <td className="pos-delta">+{diffRnd.toFixed(2)} pts</td>
                    <td className="pos-delta">+{diffMan.toFixed(2)} pts</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {manual_reference && scenario && (
        <div className="single-plan-wrapper">
          <FloorPlanGrid
            title="Distribución Manual de Referencia (Línea Base)"
            subtitle="Asignación secuencial intuitiva por bloques sin optimización combinatoria"
            badgeText="Manual"
            scenario={scenario}
            individual={manual_reference.individual}
            evaluation={manual_reference.evaluation}
            highlightColor="#64748b"
          />
        </div>
      )}
    </div>
  );
}
