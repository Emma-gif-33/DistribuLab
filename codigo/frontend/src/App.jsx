import React, { useEffect, useState } from 'react';
import {
  Play,
  BarChart3,
  ShieldCheck,
  Database,
  LayoutGrid,
  TrendingUp,
  Sliders,
  CheckCircle2,
  Clock,
  Cpu,
  Box,
} from 'lucide-react';
import {
  fetchScenarios,
  runOptimization,
  runComparison,
  runBruteForceValidation,
} from './api';
import FloorPlanGrid from './components/FloorPlanGrid';
import ConvergenceChart from './components/ConvergenceChart';
import BenchmarkView from './components/BenchmarkView';
import KnowledgeBaseView from './components/KnowledgeBaseView';

export default function App() {
  const [scenarios, setScenarios] = useState([]);
  const [scenarioId, setScenarioId] = useState('base_12_4x4');
  const [activeTab, setActiveTab] = useState('plans');
  const [planViewMode, setPlanViewMode] = useState('3d');
  const [detail3d, setDetail3d] = useState('props');
  const [replayTrigger, setReplayTrigger] = useState(0);

  const [weights, setWeights] = useState({
    flow: 0.30,
    closeness: 0.25,
    conflicts: 0.25,
    evacuation: 0.20,
  });

  const [config, setConfig] = useState({
    pop_size: 120,
    generations: 160,
    crossover_prob: 0.85,
    mutation_prob: 0.30,
    elitism_pct: 0.05,
    seed: 21,
  });

  const [numSeeds, setNumSeeds] = useState(5);

  const [gaResult, setGaResult] = useState(null);
  const [benchmarkResult, setBenchmarkResult] = useState(null);
  const [validationResult, setValidationResult] = useState(null);

  const [loadingAction, setLoadingAction] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const activeScenario = scenarios.find((s) => s.id === scenarioId) || null;
  const validationScenario = scenarios.find((s) => s.id === 'validacion_8_3x3') || null;

  useEffect(() => {
    let mounted = true;
    async function init() {
      try {
        const data = await fetchScenarios();
        if (!mounted) return;
        setScenarios(data.scenarios || []);
        const defaultId = data.default_scenario_id || 'base_12_4x4';
        setScenarioId(defaultId);

        setLoadingAction('optimize');
        const initialOpt = await runOptimization({
          scenario_id: defaultId,
          weights,
          config,
        });
        if (mounted) {
          setGaResult(initialOpt);
        }
      } catch (err) {
        if (mounted) setErrorMsg(err.message || 'No se pudo conectar con la API Flask.');
      } finally {
        if (mounted) setLoadingAction('');
      }
    }
    init();
    return () => {
      mounted = false;
    };
  }, []);

  const weightSum =
    weights.flow + weights.closeness + weights.conflicts + weights.evacuation || 1;

  const pctWeight = (val) => `${Math.round((val / weightSum) * 100)}%`;

  async function handleOptimize() {
    setErrorMsg('');
    setLoadingAction('optimize');
    try {
      const res = await runOptimization({
        scenario_id: scenarioId,
        weights,
        config,
      });
      setGaResult(res);
      if (activeTab !== 'plans' && activeTab !== 'evolution') {
        setActiveTab('plans');
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoadingAction('');
    }
  }

  async function handleCompare() {
    setErrorMsg('');
    setLoadingAction('compare');
    try {
      const res = await runComparison({
        scenario_id: scenarioId,
        weights,
        config,
        num_seeds: numSeeds,
      });
      setBenchmarkResult(res);
      setActiveTab('benchmark');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoadingAction('');
    }
  }

  async function handleValidateBruteForce() {
    setErrorMsg('');
    setLoadingAction('validate');
    try {
      const res = await runBruteForceValidation({
        scenario_id: 'validacion_8_3x3',
        weights,
        config,
      });
      setValidationResult(res);
      setActiveTab('validation');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoadingAction('');
    }
  }

  const resultScenario =
    (gaResult && scenarios.find((s) => s.id === gaResult.scenario_id)) || activeScenario;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <div className="brand-logo">DL</div>
          <div>
            <h1>DistribuLab</h1>
            <p>
              Distribución inteligente de áreas, pasillos y accesos en planta de laboratorio mediante Algoritmos Genéticos
            </p>
          </div>
        </div>
        <div className="topbar-pills">
          <span className="meta-pill">3 Variables de Decisión</span>
          <span className="meta-pill">4 Objetivos Normalizados</span>
          <span className="meta-pill">Python + Flask + React</span>
        </div>
      </header>

      <div className="workspace-grid">
        {/* Panel lateral de Entradas */}
        <aside className="sidebar">
          <div className="sidebar-section">
            <h3>
              <Sliders size={16} /> Escenario de Planta
            </h3>
            <label className="field-label">Escenario activo</label>
            <select
              className="input-control"
              value={scenarioId}
              onChange={(e) => setScenarioId(e.target.value)}
            >
              {scenarios.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            {activeScenario && (
              <p className="scenario-hint">{activeScenario.description}</p>
            )}
          </div>

          <div className="sidebar-section">
            <h3>Pesos de la Función de Aptitud</h3>
            {[
              { key: 'flow', label: 'Costo de flujo (min)', color: '#3b82f6' },
              { key: 'closeness', label: 'Cercanía SLP (max)', color: '#10b981' },
              { key: 'conflicts', label: 'Ausencia conflictos (min)', color: '#8b5cf6' },
              { key: 'evacuation', label: 'Dist. evacuación (min)', color: '#f59e0b' },
            ].map((item) => (
              <div key={item.key} className="slider-group">
                <div className="slider-label-row">
                  <span>{item.label}</span>
                  <strong style={{ color: item.color }}>{pctWeight(weights[item.key])}</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={weights[item.key]}
                  onChange={(e) =>
                    setWeights({ ...weights, [item.key]: parseFloat(e.target.value) })
                  }
                />
              </div>
            ))}
          </div>

          <div className="sidebar-section">
            <h3>Parámetros del Algoritmo Genético</h3>
            <div className="two-col-inputs">
              <div>
                <label className="field-label">Población</label>
                <input
                  type="number"
                  min="10"
                  max="400"
                  className="input-control"
                  value={config.pop_size}
                  onChange={(e) =>
                    setConfig({ ...config, pop_size: Number(e.target.value) || 20 })
                  }
                />
              </div>
              <div>
                <label className="field-label">Generaciones</label>
                <input
                  type="number"
                  min="5"
                  max="600"
                  className="input-control"
                  value={config.generations}
                  onChange={(e) =>
                    setConfig({ ...config, generations: Number(e.target.value) || 10 })
                  }
                />
              </div>
              <div>
                <label className="field-label">Prob. Cruza (p_c)</label>
                <input
                  type="number"
                  min="0"
                  max="1"
                  step="0.05"
                  className="input-control"
                  value={config.crossover_prob}
                  onChange={(e) =>
                    setConfig({ ...config, crossover_prob: parseFloat(e.target.value) || 0 })
                  }
                />
              </div>
              <div>
                <label className="field-label">Prob. Mutación (p_m)</label>
                <input
                  type="number"
                  min="0"
                  max="1"
                  step="0.05"
                  className="input-control"
                  value={config.mutation_prob}
                  onChange={(e) =>
                    setConfig({ ...config, mutation_prob: parseFloat(e.target.value) || 0 })
                  }
                />
              </div>
              <div>
                <label className="field-label">Elitismo (0-0.5)</label>
                <input
                  type="number"
                  min="0.01"
                  max="0.5"
                  step="0.01"
                  className="input-control"
                  value={config.elitism_pct}
                  onChange={(e) =>
                    setConfig({ ...config, elitism_pct: parseFloat(e.target.value) || 0.05 })
                  }
                />
              </div>
              <div>
                <label className="field-label">Semilla aleatoria</label>
                <input
                  type="number"
                  className="input-control"
                  value={config.seed}
                  onChange={(e) => setConfig({ ...config, seed: Number(e.target.value) || 1 })}
                />
              </div>
            </div>

            <div style={{ marginTop: '0.65rem' }}>
              <label className="field-label">Núm. semillas (benchmark comparativo)</label>
              <input
                type="number"
                min="2"
                max="15"
                className="input-control"
                value={numSeeds}
                onChange={(e) => setNumSeeds(Number(e.target.value) || 5)}
              />
            </div>
          </div>

          <div className="actions-stack">
            <button
              type="button"
              className="btn-primary"
              disabled={Boolean(loadingAction)}
              onClick={handleOptimize}
            >
              <Play size={16} />
              {loadingAction === 'optimize' ? 'Evolucionando población...' : 'Ejecutar Algoritmo Genético'}
            </button>

            <button
              type="button"
              className="btn-secondary"
              disabled={Boolean(loadingAction)}
              onClick={handleCompare}
            >
              <BarChart3 size={16} />
              {loadingAction === 'compare'
                ? `Comparando ${numSeeds} semillas...`
                : 'Comparar vs. Aleatoria y Manual'}
            </button>

            <button
              type="button"
              className="btn-accent"
              disabled={Boolean(loadingAction)}
              onClick={handleValidateBruteForce}
            >
              <ShieldCheck size={16} />
              {loadingAction === 'validate'
                ? 'Evaluando 20.3M estados...'
                : 'Validar Óptimo Global (3×3)'}
            </button>
          </div>
        </aside>

        {/* Contenido principal */}
        <main className="main-area">
          {errorMsg && <div className="error-banner">{errorMsg}</div>}

          <nav className="tabs-bar">
            <button
              type="button"
              className={activeTab === 'plans' ? 'tab-btn active' : 'tab-btn'}
              onClick={() => setActiveTab('plans')}
            >
              <LayoutGrid size={16} /> Top-3 Distribuciones y Planos
            </button>
            <button
              type="button"
              className={activeTab === 'evolution' ? 'tab-btn active' : 'tab-btn'}
              onClick={() => setActiveTab('evolution')}
            >
              <TrendingUp size={16} /> Evolución de la Aptitud
            </button>
            <button
              type="button"
              className={activeTab === 'benchmark' ? 'tab-btn active' : 'tab-btn'}
              onClick={() => setActiveTab('benchmark')}
            >
              <BarChart3 size={16} /> Comparativa Multi-Semilla
            </button>
            <button
              type="button"
              className={activeTab === 'validation' ? 'tab-btn active' : 'tab-btn'}
              onClick={() => setActiveTab('validation')}
            >
              <ShieldCheck size={16} /> Validación Fuerza Bruta (3×3)
            </button>
            <button
              type="button"
              className={activeTab === 'kb' ? 'tab-btn active' : 'tab-btn'}
              onClick={() => setActiveTab('kb')}
            >
              <Database size={16} /> Base de Conocimiento
            </button>
          </nav>

          {/* KPIs principales de la corrida actual */}
          {gaResult && (activeTab === 'plans' || activeTab === 'evolution') && (
            <div className="kpi-row">
              <div className="kpi-card">
                <CheckCircle2 size={18} className="kpi-icon blue" />
                <div>
                  <span>Mejor Aptitud Alcanzada</span>
                  <strong>{(gaResult.metrics.best_fitness * 100).toFixed(2)}%</strong>
                </div>
              </div>
              <div className="kpi-card">
                <TrendingUp size={18} className="kpi-icon green" />
                <div>
                  <span>Generación de Convergencia</span>
                  <strong>Gen {gaResult.metrics.convergence_generation} / {gaResult.config.generations}</strong>
                </div>
              </div>
              <div className="kpi-card">
                <Cpu size={18} className="kpi-icon purple" />
                <div>
                  <span>Evaluaciones Realizadas</span>
                  <strong>{gaResult.metrics.total_evaluations.toLocaleString()}</strong>
                </div>
              </div>
              <div className="kpi-card">
                <Clock size={18} className="kpi-icon amber" />
                <div>
                  <span>Tiempo de Cómputo</span>
                  <strong>{gaResult.metrics.elapsed_ms} ms</strong>
                </div>
              </div>
            </div>
          )}

          {/* Pestaña 1: Top-3 Planos y Tabla */}
          {activeTab === 'plans' && gaResult && resultScenario && (
            <div className="stack-lg">
              <div className="view-mode-bar">
                <div className="view-mode-info">
                  <strong>Visualización de los 3 mejores candidatos</strong>
                  <span>
                    {planViewMode === '3d'
                      ? 'Modo 3D por etapas: 1) Plano base con ventanas y accesos → 2) Áreas (Cubitos o Figuritas 3D)'
                      : 'Modo 2D minimalista: cuadrícula ortogonal clásica'}
                  </span>
                </div>
                <div className="view-mode-controls">
                  {planViewMode === '3d' && (
                    <>
                      <div className="segmented-toggle">
                        <button
                          type="button"
                          className={detail3d === 'cubes' ? 'seg-btn active' : 'seg-btn'}
                          onClick={() => setDetail3d('cubes')}
                        >
                          Cubitos
                        </button>
                        <button
                          type="button"
                          className={detail3d === 'props' ? 'seg-btn active' : 'seg-btn'}
                          onClick={() => setDetail3d('props')}
                        >
                          Figuritas 3D
                        </button>
                      </div>
                      <button
                        type="button"
                        className="btn-replay-all"
                        onClick={() => setReplayTrigger((n) => n + 1)}
                      >
                        <Play size={14} /> Reproducir secuencia
                      </button>
                    </>
                  )}
                  <div className="segmented-toggle">
                    <button
                      type="button"
                      className={planViewMode === '2d' ? 'seg-btn active' : 'seg-btn'}
                      onClick={() => setPlanViewMode('2d')}
                    >
                      <LayoutGrid size={14} /> Vista 2D
                    </button>
                    <button
                      type="button"
                      className={planViewMode === '3d' ? 'seg-btn active' : 'seg-btn'}
                      onClick={() => setPlanViewMode('3d')}
                    >
                      <Box size={14} /> Vista 3D
                    </button>
                  </div>
                </div>
              </div>

              <div className="plans-grid-3">
                {gaResult.top_3.map((entry, idx) => {
                  const palette = ['#2563eb', '#0d9488', '#7c3aed'];
                  return (
                    <FloorPlanGrid
                      key={entry.rank}
                      title={`Individuo #${entry.rank}`}
                      subtitle={`Planta ${resultScenario.rows}×${resultScenario.cols} (${resultScenario.num_areas} áreas + ${resultScenario.num_corridors} pasillos)`}
                      badgeText={`Top ${entry.rank}`}
                      scenario={resultScenario}
                      individual={entry.individual}
                      evaluation={entry.evaluation}
                      highlightColor={palette[idx] || '#2563eb'}
                      viewMode={planViewMode}
                      detail3d={detail3d}
                      replayTrigger={replayTrigger}
                    />
                  );
                })}
              </div>

              <div className="card-panel">
                <h4>Tabla Comparativa de los 3 Mejores Individuos Distintos vs. Distribución Manual</h4>
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th> Solución</th>
                        <th>Aptitud Global</th>
                        <th>Costo de Flujo (min)</th>
                        <th>Cercanía SLP (max)</th>
                        <th>Conflictos (núm / pen.)</th>
                        <th>Dist. Evacuación (min)</th>
                        <th>VD2: (Entrada, Salida)</th>
                        <th>VD3: Celdas Pasillo</th>
                        <th>VD1: Permutación de Áreas</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gaResult.top_3.map((item) => (
                        <tr key={item.rank}>
                          <td><strong>Top #{item.rank} (AG)</strong></td>
                          <td><strong>{item.evaluation.fitness_pct}%</strong></td>
                          <td>{item.evaluation.flow_cost}</td>
                          <td>{item.evaluation.closeness_score}</td>
                          <td>{item.evaluation.conflict_count} ({item.evaluation.conflict_score})</td>
                          <td>{item.evaluation.evacuation_dist}</td>
                          <td>
                            <code>
                              (#{item.individual.access_pair[0]}, #{item.individual.access_pair[1]})
                            </code>
                          </td>
                          <td><code>[{item.individual.corridor_cells.join(', ')}]</code></td>
                          <td className="perm-cell">{item.individual.area_perm_codes.join(' → ')}</td>
                        </tr>
                      ))}
                      {gaResult.manual_reference && (
                        <tr className="manual-row">
                          <td><em>Referencia Manual</em></td>
                          <td><strong>{gaResult.manual_reference.evaluation.fitness_pct}%</strong></td>
                          <td>{gaResult.manual_reference.evaluation.flow_cost}</td>
                          <td>{gaResult.manual_reference.evaluation.closeness_score}</td>
                          <td>
                            {gaResult.manual_reference.evaluation.conflict_count} (
                            {gaResult.manual_reference.evaluation.conflict_score})
                          </td>
                          <td>{gaResult.manual_reference.evaluation.evacuation_dist}</td>
                          <td>
                            <code>
                              (#{gaResult.manual_reference.individual.access_pair[0]}, #
                              {gaResult.manual_reference.individual.access_pair[1]})
                            </code>
                          </td>
                          <td>
                            <code>
                              [{gaResult.manual_reference.individual.corridor_cells.join(', ')}]
                            </code>
                          </td>
                          <td className="perm-cell">
                            {gaResult.manual_reference.individual.area_perm_codes.join(' → ')}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {gaResult.viability_spectrum && gaResult.viability_spectrum.length === 3 && (
                <div className="stack-lg">
                  <div className="view-mode-bar">
                    <div className="view-mode-info">
                      <strong>Comparativa de Viabilidad: Mejor vs. Intermedio vs. Peor Evaluado</strong>
                      <span>
                        Contraste del espectro completo de soluciones evaluadas durante la ejecución para validar la mejora evolutiva.
                      </span>
                    </div>
                  </div>

                  <div className="plans-grid-3">
                    {gaResult.viability_spectrum.map((entry) => {
                      const tierStyle = {
                        best: { color: '#16a34a', badge: 'Mejor', sub: 'Máxima aptitud encontrada' },
                        median: { color: '#d97706', badge: 'Intermedio', sub: 'Solución cercana al punto medio' },
                        worst: { color: '#dc2626', badge: 'Peor', sub: 'Peor distribución evaluada en la corrida' },
                      }[entry.tier] || { color: '#2563eb', badge: entry.label, sub: '' };

                      return (
                        <FloorPlanGrid
                          key={entry.tier}
                          title={entry.label}
                          subtitle={tierStyle.sub}
                          badgeText={tierStyle.badge}
                          scenario={resultScenario}
                          individual={entry.individual}
                          evaluation={entry.evaluation}
                          highlightColor={tierStyle.color}
                          viewMode={planViewMode}
                          detail3d={detail3d}
                          replayTrigger={replayTrigger}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Pestaña 2: Gráfica de Evolución */}
          {activeTab === 'evolution' && gaResult && (
            <div className="stack-lg">
              <ConvergenceChart
                history={gaResult.history}
                convergenceGeneration={gaResult.metrics.convergence_generation}
                referenceLineValue={
                  gaResult.manual_reference ? gaResult.manual_reference.evaluation.fitness : null
                }
                referenceLineLabel="Distribución Manual"
                referenceColor="#64748b"
              />

              <div className="card-panel">
                <h4>Progreso de los 4 Criterios entre Generación Inicial (Gen 0) y Final (Gen {gaResult.config.generations})</h4>
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Etapa</th>
                        <th>Mejor Aptitud</th>
                        <th>Aptitud Promedio</th>
                        <th>Costo de Flujo (mejor)</th>
                        <th>Cercanía SLP (mejor)</th>
                        <th>Penalización Conflictos</th>
                        <th>Distancia Evacuación</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[gaResult.history[0], gaResult.history[gaResult.history.length - 1]].map(
                        (row, i) => (
                          <tr key={i}>
                            <td>
                              <strong>
                                {i === 0 ? 'Generación 0 (Inicial)' : `Generación ${row.generation} (Final)`}
                              </strong>
                            </td>
                            <td>{(row.best_fitness * 100).toFixed(2)}%</td>
                            <td>{(row.avg_fitness * 100).toFixed(2)}%</td>
                            <td>{row.best_flow_cost}</td>
                            <td>{row.best_closeness_score}</td>
                            <td>{row.best_conflict_score}</td>
                            <td>{row.best_evacuation_dist}</td>
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {gaResult.viability_spectrum && gaResult.viability_spectrum.length === 3 && (
                <div className="stack-lg">
                  <div className="view-mode-bar">
                    <div className="view-mode-info">
                      <strong>Comparativa de Viabilidad: Mejor vs. Intermedio vs. Peor Evaluado</strong>
                      <span>
                        Contraste del espectro completo de soluciones evaluadas durante la ejecución para validar la mejora evolutiva.
                      </span>
                    </div>
                  </div>

                  <div className="plans-grid-3">
                    {gaResult.viability_spectrum.map((entry) => {
                      const tierStyle = {
                        best: { color: '#16a34a', badge: 'Mejor', sub: 'Máxima aptitud encontrada' },
                        median: { color: '#d97706', badge: 'Intermedio', sub: 'Solución cercana al punto medio' },
                        worst: { color: '#dc2626', badge: 'Peor', sub: 'Peor distribución evaluada en la corrida' },
                      }[entry.tier] || { color: '#2563eb', badge: entry.label, sub: '' };

                      return (
                        <FloorPlanGrid
                          key={entry.tier}
                          title={entry.label}
                          subtitle={tierStyle.sub}
                          badgeText={tierStyle.badge}
                          scenario={resultScenario}
                          individual={entry.individual}
                          evaluation={entry.evaluation}
                          highlightColor={tierStyle.color}
                          viewMode={planViewMode}
                          detail3d={detail3d}
                          replayTrigger={replayTrigger}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Pestaña 3: Comparación contra Referencias */}
          {activeTab === 'benchmark' && (
            <div>
              {!benchmarkResult ? (
                <div className="empty-state-card">
                  <h4>Comparación contra Búsqueda Aleatoria y Distribución Manual</h4>
                  <p>
                    Haz clic en <strong>"Comparar vs. Aleatoria y Manual"</strong> en el panel izquierdo para ejecutar {numSeeds} semillas independientes con el mismo número exacto de evaluaciones.
                  </p>
                  <button type="button" className="btn-secondary" onClick={handleCompare}>
                    <BarChart3 size={16} /> Ejecutar Comparación Multi-Semilla Ahora
                  </button>
                </div>
              ) : (
                <BenchmarkView
                  benchmark={benchmarkResult}
                  scenario={
                    scenarios.find((s) => s.id === benchmarkResult.scenario_id) || activeScenario
                  }
                />
              )}
            </div>
          )}

          {/* Pestaña 4: Validación con Fuerza Bruta Exacta */}
          {activeTab === 'validation' && (
            <div>
              {!validationResult ? (
                <div className="empty-state-card">
                  <h4>Validación con Óptimo Global Conocido por Fuerza Bruta (Planta 3×3: 8 áreas + 1 pasillo)</h4>
                  <p>
                    Evalúa de forma exacta las <strong>20,321,280 combinaciones</strong> (9! permutaciones de áreas/pasillo × 56 pares perimetrales de entrada/salida) y verifica en qué generación nuestro Algoritmo Genético alcanza el óptimo global exacto.
                  </p>
                  <button type="button" className="btn-accent" onClick={handleValidateBruteForce}>
                    <ShieldCheck size={16} /> Ejecutar Validación por Fuerza Bruta
                  </button>
                </div>
              ) : (
                <div className="stack-lg">
                  <div className="validation-banner">
                    <div>
                      <h4>
                        {validationResult.reached_global_optimum
                          ? `¡Óptimo Global Exacto Alcanzado en la Generación ${validationResult.optimum_reached_generation}!`
                          : `Brecha frente al óptimo global: ${validationResult.optimality_gap_pct}%`}
                      </h4>
                      <p>
                        Fuerza bruta evaluó{' '}
                        <strong>
                          {validationResult.brute_force.total_combinations_evaluated.toLocaleString()}
                        </strong>{' '}
                        combinaciones totales en{' '}
                        <strong>{validationResult.brute_force.elapsed_ms} ms</strong>{' '}
                        {validationResult.brute_force.from_cache ? '(en caché)' : '(cálculo completo)'}. El AG evaluó solo{' '}
                        <strong>
                          {validationResult.ga_run.metrics.total_evaluations.toLocaleString()}
                        </strong>{' '}
                        individuos ({((validationResult.ga_run.metrics.total_evaluations / validationResult.brute_force.total_combinations_evaluated) * 100).toFixed(3)}% del espacio total) en{' '}
                        <strong>{validationResult.ga_run.metrics.elapsed_ms} ms</strong>.
                      </p>
                    </div>
                    <div className="gap-pill">
                      Gap: <strong>{validationResult.optimality_gap_pct}%</strong>
                    </div>
                  </div>

                  <ConvergenceChart
                    history={validationResult.ga_run.history}
                    convergenceGeneration={
                      validationResult.optimum_reached_generation ??
                      validationResult.ga_run.metrics.convergence_generation
                    }
                    referenceLineValue={validationResult.brute_force.optimal_evaluation.fitness}
                    referenceLineLabel="Óptimo Global Exacto (Fuerza Bruta)"
                    referenceColor="#dc2626"
                  />

                  {validationScenario && (
                    <div className="plans-grid-2">
                      <FloorPlanGrid
                        title="Óptimo Global Exacto (Fuerza Bruta)"
                        subtitle="Máximo matemático verificado sobre los 20,321,280 estados"
                        badgeText="Óptimo Global"
                        scenario={validationScenario}
                        individual={validationResult.brute_force.optimal_individual}
                        evaluation={validationResult.brute_force.optimal_evaluation}
                        highlightColor="#dc2626"
                      />
                      <FloorPlanGrid
                        title="Mejor Solución Encontrada por el AG"
                        subtitle={`Tiempo AG: ${validationResult.ga_run.metrics.elapsed_ms} ms (${validationResult.ga_run.metrics.total_evaluations.toLocaleString()} evaluaciones)`}
                        badgeText="Mejor AG"
                        scenario={validationScenario}
                        individual={validationResult.ga_run.top_3[0].individual}
                        evaluation={validationResult.ga_run.top_3[0].evaluation}
                        highlightColor="#2563eb"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Pestaña 5: Base de Conocimiento */}
          {activeTab === 'kb' && <KnowledgeBaseView scenario={activeScenario} />}
        </main>
      </div>
    </div>
  );
}
