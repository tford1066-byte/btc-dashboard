import React from 'react'
import Spinner from './Spinner'

const card = {
  background: 'var(--bg-secondary)',
  borderRadius: 'var(--card-radius)',
  padding: 'var(--card-padding)',
}

export default function SellingPressureChart({ chartBase64, error }) {
  if (error) return <div style={card}><p style={{ color: 'var(--accent-red)' }}>Chart unavailable</p></div>
  if (!chartBase64) return <div style={card}><Spinner /></div>

  return (
    <div style={card}>
      <h2 style={{ fontSize: 16, marginBottom: 12 }}>Selling Pressure (3-Day)</h2>
      <img
        src={`data:image/png;base64,${chartBase64}`}
        alt="Selling pressure chart"
        style={{ width: '100%', borderRadius: 8 }}
      />
    </div>
  )
}
