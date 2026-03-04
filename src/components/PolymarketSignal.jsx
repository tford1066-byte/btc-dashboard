import React from 'react'
import Spinner from './Spinner'

const card = {
  background: 'var(--bg-secondary)',
  borderRadius: 'var(--card-radius)',
  padding: 'var(--card-padding)',
}

const recBadge = (rec) => {
  const isBuy = rec?.toUpperCase().includes('ABOVE') || rec?.toUpperCase().includes('BUY')
  return {
    display: 'inline-block',
    padding: '4px 14px',
    borderRadius: 20,
    fontSize: 14,
    fontWeight: 700,
    background: isBuy ? 'rgba(0,208,156,0.15)' : 'rgba(255,68,68,0.15)',
    color: isBuy ? 'var(--accent-green)' : 'var(--accent-red)',
    marginBottom: 12,
  }
}

const fmt = (n) => n?.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

const row = {
  display: 'flex',
  justifyContent: 'space-between',
  padding: '6px 0',
  borderBottom: '1px solid var(--border-color)',
  fontSize: 14,
}

export default function PolymarketSignal({ data, error }) {
  if (error) return <div style={card}><p style={{ color: 'var(--accent-red)' }}>Polymarket signal unavailable</p></div>
  if (!data) return <div style={card}><Spinner /></div>

  return (
    <div style={card}>
      <h2 style={{ fontSize: 16, marginBottom: 12 }}>Polymarket Signal</h2>
      <div style={recBadge(data.recommendation)}>{data.recommendation}</div>
      <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12, fontStyle: 'italic' }}>
        {data.recommendation_reason}
      </div>
      <div style={row}>
        <span style={{ color: 'var(--text-secondary)' }}>Confidence</span>
        <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{data.recommendation_confidence}</span>
      </div>
      <div style={row}>
        <span style={{ color: 'var(--text-secondary)' }}>Midnight Open</span>
        <span style={{ fontFamily: 'var(--font-mono)' }}>{fmt(data.midnight_open)}</span>
      </div>
      <div style={row}>
        <span style={{ color: 'var(--text-secondary)' }}>Predicted</span>
        <span style={{ fontFamily: 'var(--font-mono)' }}>{fmt(data.predicted_price)}</span>
      </div>
      <div style={row}>
        <span style={{ color: 'var(--text-secondary)' }}>Position vs Open</span>
        <span style={{
          fontFamily: 'var(--font-mono)',
          color: data.price_vs_open_pct >= 0 ? 'var(--accent-green)' : 'var(--accent-red)',
        }}>
          {data.price_vs_open_pct >= 0 ? '+' : ''}{data.price_vs_open_pct?.toFixed(2)}%
        </span>
      </div>
      <div style={{ ...row, borderBottom: 'none' }}>
        <span style={{ color: 'var(--text-secondary)' }}>Horizon</span>
        <span>{data.horizon_hours}h</span>
      </div>
    </div>
  )
}
