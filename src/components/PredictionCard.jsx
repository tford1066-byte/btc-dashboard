import React from 'react'
import Spinner from './Spinner'
import ConfidenceInterval from './ConfidenceInterval'
import BaseModelBreakdown from './BaseModelBreakdown'

const card = {
  background: 'var(--bg-secondary)',
  borderRadius: 'var(--card-radius)',
  padding: 'var(--card-padding)',
}

const priceRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  marginBottom: 8,
}

const label = {
  fontSize: 13,
  color: 'var(--text-secondary)',
  marginBottom: 4,
}

const bigPrice = {
  fontSize: 28,
  fontWeight: 700,
  fontFamily: 'var(--font-mono)',
}

const pctBadge = (pct) => ({
  fontSize: 16,
  fontWeight: 600,
  color: pct >= 0 ? 'var(--accent-green)' : 'var(--accent-red)',
})

const fmt = (n) => n?.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export default function PredictionCard({ data, error }) {
  if (error) return <div style={card}><p style={{ color: 'var(--accent-red)' }}>Prediction unavailable</p></div>
  if (!data) return <div style={card}><Spinner /></div>

  const pct = data.predicted_pct_change

  return (
    <div style={card}>
      <h2 style={{ fontSize: 16, marginBottom: 16 }}>Price Prediction</h2>
      <div style={priceRow}>
        <div>
          <div style={label}>Current</div>
          <div style={{ ...bigPrice, fontSize: 20 }}>{fmt(data.current_price)}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={label}>Predicted ({data.horizon_hours}h)</div>
          <div style={{ ...bigPrice, color: pct >= 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
            {fmt(data.predicted_price)}
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'right', marginBottom: 16 }}>
        <span style={pctBadge(pct)}>{pct >= 0 ? '+' : ''}{pct?.toFixed(2)}%</span>
      </div>
      <ConfidenceInterval
        low={data.confidence_low}
        high={data.confidence_high}
        predicted={data.predicted_price}
        level={data.confidence_level}
      />
      <div style={{ marginTop: 16 }}>
        <BaseModelBreakdown models={data.base_models} />
      </div>
    </div>
  )
}
