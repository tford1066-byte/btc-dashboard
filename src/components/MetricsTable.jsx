import React from 'react'
import Spinner from './Spinner'

const card = {
  background: 'var(--bg-secondary)',
  borderRadius: 'var(--card-radius)',
  padding: 'var(--card-padding)',
}

const table = {
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: 13,
}

const th = {
  textAlign: 'left',
  padding: '8px 6px',
  borderBottom: '2px solid var(--border-color)',
  color: 'var(--text-secondary)',
  fontWeight: 600,
  fontSize: 12,
}

const td = {
  padding: '6px',
  borderBottom: '1px solid var(--border-color)',
  fontFamily: 'var(--font-mono)',
  fontSize: 13,
}

function fmtVal(v) {
  if (typeof v === 'number') return v.toFixed(4)
  return String(v)
}

export default function MetricsTable({ data, error }) {
  if (error) return <div style={card}><p style={{ color: 'var(--accent-red)' }}>Metrics unavailable</p></div>
  if (!data) return <div style={card}><Spinner /></div>

  const ensembleEntries = data.ensemble_metrics ? Object.entries(data.ensemble_metrics) : []
  const baseModels = data.base_model_metrics ? Object.entries(data.base_model_metrics) : []
  const weights = data.meta_learner_weights ? Object.entries(data.meta_learner_weights) : []
  const maxWeight = weights.length ? Math.max(...weights.map(([, w]) => Math.abs(w))) : 1

  return (
    <div style={card}>
      <h2 style={{ fontSize: 16, marginBottom: 12 }}>Model Metrics</h2>

      {ensembleEntries.length > 0 && (
        <>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6 }}>Ensemble</div>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Metric</th>
                <th style={{ ...th, textAlign: 'right' }}>Value</th>
              </tr>
            </thead>
            <tbody>
              {ensembleEntries.map(([k, v]) => (
                <tr key={k}>
                  <td style={td}>{k}</td>
                  <td style={{ ...td, textAlign: 'right' }}>{fmtVal(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {baseModels.length > 0 && (
        <>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 16, marginBottom: 6 }}>Per-Model</div>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Model</th>
                {baseModels[0] && Object.keys(baseModels[0][1]).map((k) => (
                  <th key={k} style={{ ...th, textAlign: 'right' }}>{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {baseModels.map(([name, metrics]) => (
                <tr key={name}>
                  <td style={td}>{name}</td>
                  {Object.values(metrics).map((v, i) => (
                    <td key={i} style={{ ...td, textAlign: 'right' }}>{fmtVal(v)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {weights.length > 0 && (
        <>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 16, marginBottom: 8 }}>Meta-Learner Weights</div>
          {weights.map(([name, w]) => (
            <div key={name} style={{ marginBottom: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 2 }}>
                <span style={{ color: 'var(--text-secondary)' }}>{name}</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{w.toFixed(4)}</span>
              </div>
              <div style={{ height: 6, background: 'var(--bg-primary)', borderRadius: 3 }}>
                <div style={{
                  height: '100%',
                  width: `${(Math.abs(w) / maxWeight) * 100}%`,
                  background: w >= 0 ? 'var(--accent-green)' : 'var(--accent-red)',
                  borderRadius: 3,
                }} />
              </div>
            </div>
          ))}
        </>
      )}

      {data.training_timestamp && (
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 12 }}>
          Trained: {new Date(data.training_timestamp).toLocaleString()}
        </div>
      )}
    </div>
  )
}
