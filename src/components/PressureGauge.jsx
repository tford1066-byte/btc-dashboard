import React from 'react'
import Spinner from './Spinner'

const card = {
  background: 'var(--bg-secondary)',
  borderRadius: 'var(--card-radius)',
  padding: 'var(--card-padding)',
}

export default function PressureGauge({ data, error }) {
  if (error) return <div style={card}><p style={{ color: 'var(--accent-red)' }}>Pressure data unavailable</p></div>
  if (!data) return <div style={card}><Spinner /></div>

  const buy = data.buying_pressure_pct || 0
  const sell = data.selling_pressure_pct || 0
  const dominant = data.pressure_dominant || 'neutral'

  return (
    <div style={card}>
      <h2 style={{ fontSize: 16, marginBottom: 12 }}>Market Pressure</h2>
      <div style={{
        display: 'flex',
        height: 28,
        borderRadius: 14,
        overflow: 'hidden',
        background: 'var(--bg-primary)',
      }}>
        <div style={{
          width: `${buy}%`,
          background: 'var(--accent-blue)',
          transition: 'width 0.4s',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          fontWeight: 600,
          color: '#fff',
        }}>
          {buy >= 10 && `${buy.toFixed(1)}%`}
        </div>
        <div style={{
          width: `${sell}%`,
          background: 'var(--accent-red)',
          transition: 'width 0.4s',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          fontWeight: 600,
          color: '#fff',
        }}>
          {sell >= 10 && `${sell.toFixed(1)}%`}
        </div>
      </div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: 8,
        fontSize: 13,
      }}>
        <span style={{ color: 'var(--accent-blue)' }}>Buying</span>
        <span style={{
          fontWeight: 600,
          color: dominant === 'buying' ? 'var(--accent-blue)' : 'var(--accent-red)',
          textTransform: 'capitalize',
        }}>
          {dominant}
        </span>
        <span style={{ color: 'var(--accent-red)' }}>Selling</span>
      </div>
    </div>
  )
}
