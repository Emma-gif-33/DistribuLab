import React from 'react';
import { DoorOpen, Flame, Volume2, VolumeX, AlertTriangle, Sun } from 'lucide-react';
import FloorPlan3D from './FloorPlan3D';

export default function FloorPlanGrid({
  title,
  subtitle,
  badgeText,
  scenario,
  individual,
  evaluation,
  highlightColor = '#2563eb',
  viewMode = '2d',
  detail3d = 'cubes',
  replayTrigger = 0,
}) {
  if (!scenario || !individual || !evaluation) return null;

  const areaMap = {};
  scenario.areas.forEach((a) => {
    areaMap[a.id] = a;
  });

  const windowSet = new Set(scenario.window_cells || []);
  const [entCell, exitCell] = individual.access_pair;

  return (
    <div className="plan-card" style={{ borderTop: `4px solid ${highlightColor}` }}>
      <div className="plan-card-header">
        <div>
          <div className="plan-title-row">
            <h4>{title}</h4>
            {badgeText && (
              <span className="plan-badge" style={{ backgroundColor: highlightColor }}>
                {badgeText}
              </span>
            )}
          </div>
          {subtitle && <p className="plan-subtitle">{subtitle}</p>}
        </div>
        <div className="plan-fitness-pill">
          <span className="plan-fitness-label">Aptitud</span>
          <strong>{(evaluation.fitness * 100).toFixed(2)}%</strong>
        </div>
      </div>

      {viewMode === '3d' ? (
        <FloorPlan3D
          scenario={scenario}
          individual={individual}
          detail3d={detail3d}
          replayTrigger={replayTrigger}
        />
      ) : (
        <div
          className="floor-grid"
          style={{
            gridTemplateColumns: `repeat(${scenario.cols}, minmax(0, 1fr))`,
          }}
        >
        {individual.grid_flat.map((areaId, cellIdx) => {
          const isCorridor = areaId < 0;
          const area = !isCorridor ? areaMap[areaId] : null;
          const hasWindow = windowSet.has(cellIdx);
          const isEntrance = cellIdx === entCell;
          const isExit = cellIdx === exitCell;
          const r = Math.floor(cellIdx / scenario.cols);
          const c = cellIdx % scenario.cols;

          return (
            <div
              key={cellIdx}
              className={`floor-cell ${isCorridor ? 'corridor-cell' : ''} ${
                hasWindow ? 'window-cell' : ''
              }`}
              style={
                !isCorridor && area
                  ? {
                      backgroundColor: `${area.color}16`,
                      borderColor: hasWindow ? '#0284c7' : `${area.color}66`,
                    }
                  : undefined
              }
            >
              <div className="cell-top-meta">
                <span className="cell-coord">
                  #{cellIdx} ({r},{c})
                </span>
                {hasWindow && (
                  <span className="tag-window" title="Celda con ventana perimetral">
                    <Sun size={11} /> Ventana
                  </span>
                )}
              </div>

              {isCorridor ? (
                <div className="cell-body corridor-body">
                  <span className="corridor-code">PASILLO</span>
                  <span className="corridor-desc">Zona de amortiguamiento</span>
                </div>
              ) : (
                <div className="cell-body">
                  <span
                    className="area-code-chip"
                    style={{ backgroundColor: area.color }}
                  >
                    {area.code}
                  </span>
                  <span className="area-name-text">{area.name}</span>
                  <div className="area-prop-icons">
                    {area.generates_noise && (
                      <span title="Genera ruido" className="prop-dot warn">
                        <Volume2 size={11} />
                      </span>
                    )}
                    {area.requires_silence && (
                      <span title="Requiere silencio" className="prop-dot info">
                        <VolumeX size={11} />
                      </span>
                    )}
                    {area.hazardous && (
                      <span title="Área de riesgo (evacuación)" className="prop-dot danger">
                        <Flame size={11} />
                      </span>
                    )}
                  </div>
                </div>
              )}

              {(isEntrance || isExit) && (
                <div className="cell-access-row">
                  {isEntrance && (
                    <span className="access-pill entrance-pill" title="Entrada Principal (VD 2)">
                      <DoorOpen size={11} /> Entrada
                    </span>
                  )}
                  {isExit && (
                    <span className="access-pill exit-pill" title="Salida de Emergencia (VD 2)">
                      <Flame size={11} /> Salida Emerg.
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
        </div>
      )}

      <div className="plan-metrics-grid">
        <div className="mini-metric">
          <span>Costo flujo</span>
          <strong>{evaluation.flow_cost}</strong>
          <div className="mini-bar">
            <div style={{ width: `${evaluation.normalized.flow * 100}%`, background: '#3b82f6' }} />
          </div>
        </div>
        <div className="mini-metric">
          <span>Cercanía SLP</span>
          <strong>{evaluation.closeness_score} pts</strong>
          <div className="mini-bar">
            <div
              style={{ width: `${evaluation.normalized.closeness * 100}%`, background: '#10b981' }}
            />
          </div>
        </div>
        <div className="mini-metric">
          <span>Conflictos ({evaluation.conflict_count})</span>
          <strong>{evaluation.conflict_score} pen.</strong>
          <div className="mini-bar">
            <div
              style={{ width: `${evaluation.normalized.conflicts * 100}%`, background: '#8b5cf6' }}
            />
          </div>
        </div>
        <div className="mini-metric">
          <span>Dist. evacuación</span>
          <strong>{evaluation.evacuation_dist} celdas</strong>
          <div className="mini-bar">
            <div
              style={{ width: `${evaluation.normalized.evacuation * 100}%`, background: '#f59e0b' }}
            />
          </div>
        </div>
      </div>

      <div className="vd-summary-box">
        <div>
          <strong>VD1 (Permutación):</strong> [{individual.area_perm_codes.join(', ')}]
        </div>
        <div>
          <strong>VD2 (Entrada, Salida):</strong> Celda #{entCell} ({individual.entrance_coord.join(',')}) → Celda #{exitCell} ({individual.emergency_exit_coord.join(',')})
        </div>
        <div>
          <strong>VD3 (Pasillos):</strong> Celdas [{individual.corridor_cells.join(', ')}]
        </div>
      </div>

      {evaluation.details && evaluation.details.length > 0 ? (
        <div className="conflict-list">
          {evaluation.details.map((msg, i) => (
            <div key={i} className="conflict-item">
              <AlertTriangle size={13} />
              <span>{msg}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-conflict-banner">
          Sin conflictos de adyacencia ni incumplimientos de ventana/acceso.
        </div>
      )}
    </div>
  );
}
