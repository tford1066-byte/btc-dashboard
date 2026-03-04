import React from 'react'

const headerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '16px 20px',
  background: 'var(--bg-secondary)',
  borderRadius: 'var(--card-radius)',
  marginBottom: 12,
  flexWrap: 'wrap',
  gap: 12,
}

const titleGroup = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
}

const controls = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
}

const dot = (healthy) => ({
  width: 10,
  height: 10,
  borderRadius: '50%',
  background: healthy ? 'var(--accent-green)' : 'var(--accent-red)',
  boxShadow: healthy ? '0 0 6px var(--accent-green)' : '0 0 6px var(--accent-red)',
})

const selectStyle = {
  background: 'var(--bg-primary)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-color)',
  borderRadius: 6,
  padding: '6px 10px',
  fontSize: 14,
  cursor: 'pointer',
}

const btnStyle = {
  background: 'var(--accent-blue)',
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  padding: '6px 16px',
  fontSize: 14,
  cursor: 'pointer',
}

export default function Header({ healthy, horizon, onHorizonChange, onRefresh }) {
  return (
    <div style={headerStyle}>
      <div style={titleGroup}>
        <div style={dot(healthy)} />
        <h1 style={{ fontSize: 20, fontWeight: 600 }}>BTC Ensemble Dashboard</h1>
      </div>
      <div style={controls}>
        <label style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Horizon</label>
        <select
          style={selectStyle}
          value={horizon}
          onChange={(e) => onHorizonChange(e.target.value)}
        >
          <option value="1h">1 hour</option>
          <option value="4h">4 hours</option>
          <option value="8h">8 hours</option>
          <option value="12h">12 hours</option>
          <option value="24h">24 hours</option>
        </select>
        <button style={btnStyle} onClick={onRefresh}>Refresh</button>
      </div>
    </div>
  )
}
