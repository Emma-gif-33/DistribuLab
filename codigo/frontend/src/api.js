const API_BASE = import.meta.env.VITE_API_URL || '';

async function requestJson(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Error HTTP ${res.status}`);
  }
  return data;
}

export function fetchScenarios() {
  return requestJson('/api/scenarios');
}

export function runOptimization(payload) {
  return requestJson('/api/optimize', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function runComparison(payload) {
  return requestJson('/api/compare', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function runBruteForceValidation(payload) {
  return requestJson('/api/validate-brute-force', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
