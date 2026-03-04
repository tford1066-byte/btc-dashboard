import React from 'react'

const fmt = (n) => n?.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export default function ConfidenceInterval({ low, high, predicted, level }) {
  const range = high - low
  if (!range) return null
  const pos = ((predicted - low) / range) * 100

  return (
    <div>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>
        {((level || 0.95) * 100).toFixed(0)}% Confidence Interval
      </div>
      <div style={{
        position: 'relative',
        height: 24,
        background: 'var(--bg-primary)',
        borderRadius: 12,
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          left: 0,
          top: 0,
          height: '100%',
          width: '100%',
          background: 'linear-gradient(90deg, var(--accent-red) 0%, var(--accent-blue) 50%, var(--accent-green) 100%)',
          opacity: 0.25,
          borderRadius: 12,
        }} />
        <div style={{
          position: 'absolute',
          left: `${Math.min(Math.max(pos, 2), 98)}%`,
          top: 2,
          width: 4,
          height: 20,
          background: '#fff',
          borderRadius: 2,
          transform: 'translateX(-50%)',
        }} />
      </div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 12,
        color: 'var(--text-muted)',
        marginTop: 4,
      }}>
        <span>{fmt(low)}</span>
        <span>{fmt(high)}</span>
      </div>
    </div>
  )
}
