import React from 'react'

const colors = {
  xgboost: '#4488ff',
  lightgbm: '#00d09c',
  random_forest: '#f5a623',
}

const barWrap = {
  marginBottom: 8,
}

const labelRow = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: 12,
  marginBottom: 3,
}

export default function BaseModelBreakdown({ models }) {
  if (!models) return null

  const entries = Object.entries(models)
  const maxAbs = Math.max(...entries.map(([, v]) => Math.abs(v.predicted_pct_change || 0)), 0.01)

  return (
    <div>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>Base Models</div>
      {entries.map(([name, m]) => {
        const pct = m.predicted_pct_change || 0
        const width = (Math.abs(pct) / maxAbs) * 100
        const color = colors[name] || 'var(--accent-blue)'
        return (
          <div key={name} style={barWrap}>
            <div style={labelRow}>
              <span style={{ color: 'var(--text-secondary)' }}>{name}</span>
              <span style={{ color: pct >= 0 ? 'var(--accent-green)' : 'var(--accent-red)', fontFamily: 'var(--font-mono)' }}>
                {pct >= 0 ? '+' : ''}{pct.toFixed(2)}%
              </span>
            </div>
            <div style={{ height: 6, background: 'var(--bg-primary)', borderRadius: 3 }}>
              <div style={{
                height: '100%',
                width: `${width}%`,
                background: color,
                borderRadius: 3,
                transition: 'width 0.3s',
              }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
