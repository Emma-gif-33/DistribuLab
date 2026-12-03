import React, { useState } from 'react';

export default function KnowledgeBaseView({ scenario }) {
  const [matrixTab, setMatrixTab] = useState('flow');
  if (!scenario) return null;

  const matrices = {
    flow: {
      title: 'Matriz de Flujo Diario (F_ij)',
      desc: 'Desplazamientos diarios estimados de personas/materiales entre cada par de áreas (se minimiza F_ij × distancia Manhattan).',
      data: scenario.flow_matrix,
      color: '59, 130, 246',
      maxVal: 85,
    },
    closeness: {
      title: 'Matriz de Cercanía Deseada SLP (C_ij)',
      desc: 'Escala SLP: 16 = Indispensable (A), 8 = Muy importante (E), 4 = Importante (I), 2 = Deseable (O), 0 = Indiferente (U). Suma cuando d_Manhattan = 1.',
      data: scenario.closeness_matrix,
      color: '16, 185, 129',
      maxVal: 16,
    },
    incompatibility: {
      title: 'Matriz de Incompatibilidades (I_ij)',
      desc: 'Penalización por colocar dos áreas incompatibles en celdas ortogonalmente adyacentes (se anula al intercalar pasillo de amortiguamiento).',
      data: scenario.incompatibility_matrix,
      color: '239, 68, 68',
      maxVal: 24,
    },
  };

  const activeMat = matrices[matrixTab];

  return (
    <div className="stack-lg">
      <div className="card-panel">
        <h4>Catálogo de Áreas y Requisitos ({scenario.num_areas} áreas + {scenario.num_corridors} pasillos en {scenario.rows}×{scenario.cols})</h4>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Código</th>
                <th>Área</th>
                <th>Categoría</th>
                <th>Genera Ruido</th>
                <th>Req. Silencio</th>
                <th>Riesgo / Evacuación</th>
                <th>Req. Ventana</th>
                <th>Cerca de Entrada</th>
              </tr>
            </thead>
            <tbody>
              {scenario.areas.map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>
                    <span className="area-code-chip" style={{ backgroundColor: a.color }}>
                      {a.code}
                    </span>
                  </td>
                  <td><strong>{a.name}</strong></td>
                  <td>{a.category}</td>
                  <td>{a.generates_noise ? 'Sí' : '—'}</td>
                  <td>{a.requires_silence ? 'Sí' : '—'}</td>
                  <td>{a.hazardous ? 'Sí (Riesgo)' : '—'}</td>
                  <td>{a.needs_window ? 'Sí' : '—'}</td>
                  <td>{a.needs_entrance ? 'Sí' : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card-panel">
        <div className="subtabs-row">
          <button
            type="button"
            className={matrixTab === 'flow' ? 'subtab active' : 'subtab'}
            onClick={() => setMatrixTab('flow')}
          >
            Matriz de Flujo
          </button>
          <button
            type="button"
            className={matrixTab === 'closeness' ? 'subtab active' : 'subtab'}
            onClick={() => setMatrixTab('closeness')}
          >
            Matriz de Cercanía SLP
          </button>
          <button
            type="button"
            className={matrixTab === 'incompatibility' ? 'subtab active' : 'subtab'}
            onClick={() => setMatrixTab('incompatibility')}
          >
            Matriz de Incompatibilidades
          </button>
        </div>

        <h4>{activeMat.title}</h4>
        <p className="muted-text" style={{ marginBottom: '0.75rem' }}>{activeMat.desc}</p>

        <div className="table-scroll">
          <table className="matrix-table">
            <thead>
              <tr>
                <th>Área</th>
                {scenario.areas.map((a) => (
                  <th key={a.id} title={a.name}>{a.code}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {activeMat.data.map((row, rIdx) => (
                <tr key={rIdx}>
                  <th>{scenario.areas[rIdx].code}</th>
                  {row.map((val, cIdx) => {
                    const alpha = val > 0 ? Math.min(0.65, 0.1 + (val / activeMat.maxVal) * 0.55) : 0;
                    return (
                      <td
                        key={cIdx}
                        style={{
                          backgroundColor:
                            rIdx === cIdx
                              ? '#f1f5f9'
                              : val > 0
                              ? `rgba(${activeMat.color}, ${alpha})`
                              : 'transparent',
                          fontWeight: val > 0 ? 600 : 400,
                        }}
                      >
                        {rIdx === cIdx ? '·' : val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
