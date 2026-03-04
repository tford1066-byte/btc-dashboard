import React from 'react'
import Spinner from './Spinner'

const card = {
  background: 'var(--bg-secondary)',
  borderRadius: 'var(--card-radius)',
  padding: 'var(--card-padding)',
}

export default function FeatureImportances({ data, error }) {
  if (error) return <div style={card}><p style={{ color: 'var(--accent-red)' }}>Features unavailable</p></div>
  if (!data) return <div style={card}><Spinner /></div>

  const features = data.top_features || []
  const max = features.length ? Math.max(...features.map((f) => f.importance)) : 1

  return (
    <div style={card}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
        <h2 style={{ fontSize: 16 }}>Feature Importances</h2>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          Top {features.length} of {data.total_features}
        </span>
      </div>
      <div style={{ maxHeight: 400, overflowY: 'auto' }}>
        {features.map((f, i) => (
          <div key={i} style={{ marginBottom: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
              <span style={{ color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '70%' }}>
                {f.name}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {f.importance.toFixed(4)}
              </span>
            </div>
            <div style={{ height: 5, background: 'var(--bg-primary)', borderRadius: 3 }}>
              <div style={{
                height: '100%',
                width: `${(f.importance / max) * 100}%`,
                background: `hsl(${210 + i * 4}, 70%, 55%)`,
                borderRadius: 3,
                transition: 'width 0.3s',
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
