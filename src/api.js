const BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, options);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

export function fetchHealth() {
  return request('/health');
}

export function fetchPrediction(horizon = '12h') {
  return request('/predict', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ horizon }),
  });
}

export function fetchPolymarketSignal() {
  return request('/polymarket/predict', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
}

export function fetchMetrics() {
  return request('/metrics');
}

export function fetchFeatures() {
  return request('/features');
}
