import React, { useState } from 'react';

export default function ConvergenceChart({
  history,
  convergenceGeneration,
  referenceLineValue = null,
  referenceLineLabel = '',
  referenceColor = '#dc2626',
}) {
  const [hoverIdx, setHoverIdx] = useState(null);

  if (!history || history.length === 0) return null;

  const width = 820;
  const height = 310;
  const padLeft = 56;
  const padRight = 26;
  const padTop = 24;
  const padBottom = 42;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const allValues = history.flatMap((h) => [h.best_fitness, h.avg_fitness]);
  if (referenceLineValue !== null) allValues.push(referenceLineValue);

  const minY = Math.max(0, Math.min(...allValues) - 0.04);
  const maxY = Math.min(1, Math.max(...allValues) + 0.03);
  const spanY = Math.max(0.05, maxY - minY);
  const maxGen = Math.max(1, history[history.length - 1].generation);

  const toX = (gen) => padLeft + (gen / maxGen) * innerW;
  const toY = (val) => padTop + (1 - (val - minY) / spanY) * innerH;

  const bestPath = history
    .map((h, i) => `${i === 0 ? 'M' : 'L'} ${toX(h.generation).toFixed(1)} ${toY(h.best_fitness).toFixed(1)}`)
    .join(' ');
  const avgPath = history
    .map((h, i) => `${i === 0 ? 'M' : 'L'} ${toX(h.generation).toFixed(1)} ${toY(h.avg_fitness).toFixed(1)}`)
    .join(' ');

  const yTicks = 5;
  const activePoint = hoverIdx !== null ? history[hoverIdx] : history[history.length - 1];

  return (
    <div className="chart-card">
      <div className="chart-header-bar">
        <div>
          <h4>Curva de Evolución de la Aptitud por Generación</h4>
          <p className="muted-text">
            Seguimiento de la mejor aptitud de la población frente a la aptitud promedio generacional.
          </p>
        </div>
        <div className="chart-readout">
          <span>Gen {activePoint.generation}:</span>
          <strong style={{ color: '#2563eb' }}>
            Mejor {(activePoint.best_fitness * 100).toFixed(2)}%
          </strong>
          <strong style={{ color: '#0ea5e9' }}>
            Prom. {(activePoint.avg_fitness * 100).toFixed(2)}%
          </strong>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="svg-chart"
        onMouseLeave={() => setHoverIdx(null)}
      >
        {/* Rejilla horizontal */}
        {Array.from({ length: yTicks + 1 }).map((_, idx) => {
          const val = minY + (spanY * idx) / yTicks;
          const y = toY(val);
          return (
            <g key={idx}>
              <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />
              <text x={padLeft - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#64748b">
                {(val * 100).toFixed(0)}%
              </text>
            </g>
          );
        })}

        {/* Eje X marcas */}
        {[0, 0.25, 0.5, 0.75, 1].map((frac, idx) => {
          const g = Math.round(maxGen * frac);
          const x = toX(g);
          return (
            <g key={idx}>
              <line x1={x} y1={height - padBottom} x2={x} y2={height - padBottom + 5} stroke="#94a3b8" />
              <text x={x} y={height - 14} textAnchor="middle" fontSize="11" fill="#64748b">
                Gen {g}
              </text>
            </g>
          );
        })}

        {/* Línea horizontal de referencia (Manual o Fuerza Bruta) */}
        {referenceLineValue !== null && (
          <g>
            <line
              x1={padLeft}
              y1={toY(referenceLineValue)}
              x2={width - padRight}
              y2={toY(referenceLineValue)}
              stroke={referenceColor}
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
            <text
              x={width - padRight - 4}
              y={toY(referenceLineValue) - 6}
              textAnchor="end"
              fontSize="11"
              fontWeight="600"
              fill={referenceColor}
            >
              {referenceLineLabel}: {(referenceLineValue * 100).toFixed(2)}%
            </text>
          </g>
        )}

        {/* Línea vertical de generación de convergencia */}
        {convergenceGeneration !== null && convergenceGeneration !== undefined && (
          <g>
            <line
              x1={toX(convergenceGeneration)}
              y1={padTop}
              x2={toX(convergenceGeneration)}
              y2={height - padBottom}
              stroke="#16a34a"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <text
              x={Math.min(width - padRight - 10, toX(convergenceGeneration) + 6)}
              y={padTop + 14}
              fontSize="11"
              fontWeight="600"
              fill="#16a34a"
            >
              Convergencia (Gen {convergenceGeneration})
            </text>
          </g>
        )}

        {/* Curvas promedio y mejor */}
        <path d={avgPath} fill="none" stroke="#38bdf8" strokeWidth="2" />
        <path d={bestPath} fill="none" stroke="#2563eb" strokeWidth="2.8" />

        {/* Punto interactivo */}
        {hoverIdx !== null && (
          <g>
            <line
              x1={toX(activePoint.generation)}
              y1={padTop}
              x2={toX(activePoint.generation)}
              y2={height - padBottom}
              stroke="#94a3b8"
              strokeDasharray="2 2"
            />
            <circle
              cx={toX(activePoint.generation)}
              cy={toY(activePoint.best_fitness)}
              r="4.5"
              fill="#2563eb"
            />
            <circle
              cx={toX(activePoint.generation)}
              cy={toY(activePoint.avg_fitness)}
              r="4"
              fill="#38bdf8"
            />
          </g>
        )}

        {/* Capa transparente para hover por generación */}
        <rect
          x={padLeft}
          y={padTop}
          width={innerW}
          height={innerH}
          fill="transparent"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width;
            const idx = Math.min(
              history.length - 1,
              Math.max(0, Math.round(relX * (history.length - 1)))
            );
            setHoverIdx(idx);
          }}
        />
      </svg>

      <div className="chart-legend">
        <span>
          <i className="legend-dot" style={{ background: '#2563eb' }} /> Mejor aptitud
        </span>
        <span>
          <i className="legend-dot" style={{ background: '#38bdf8' }} /> Aptitud promedio
        </span>
        <span>
          <i className="legend-dot" style={{ background: '#16a34a' }} /> Generación de convergencia
        </span>
        {referenceLineValue !== null && (
          <span>
            <i className="legend-dot" style={{ background: referenceColor }} /> {referenceLineLabel}
          </span>
        )}
      </div>
    </div>
  );
}
