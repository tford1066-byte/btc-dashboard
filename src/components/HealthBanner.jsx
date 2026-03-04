import React from 'react'
import Spinner from './Spinner'

const banner = {
  display: 'flex',
  alignItems: 'center',
  gap: 20,
  padding: '12px 20px',
  background: 'var(--bg-secondary)',
  borderRadius: 'var(--card-radius)',
  marginBottom: 12,
  flexWrap: 'wrap',
  fontSize: 14,
}

const badge = (ok) => ({
  padding: '2px 10px',
  borderRadius: 20,
  fontSize: 12,
  fontWeight: 600,
  background: ok ? 'rgba(0,208,156,0.15)' : 'rgba(255,68,68,0.15)',
  color: ok ? 'var(--accent-green)' : 'var(--accent-red)',
})

export default function HealthBanner({ data, error }) {
  if (error) return (
    <div style={{ ...banner, borderLeft: '3px solid var(--accent-red)' }}>
      <span style={badge(false)}>ERROR</span>
      <span style={{ color: 'var(--accent-red)' }}>API unreachable</span>
    </div>
  )
  if (!data) return <div style={banner}><Spinner /></div>

  return (
    <div style={banner}>
      <span style={badge(data.status === 'healthy')}>{data.status?.toUpperCase()}</span>
      <span>Model: {data.model_loaded ? 'Loaded' : 'Not loaded'}</span>
      <span style={{ color: 'var(--text-muted)' }}>v{data.api_version}</span>
      <span style={{ color: 'var(--text-muted)', marginLeft: 'auto' }}>
        {new Date(data.timestamp).toLocaleString()}
      </span>
    </div>
  )
}
