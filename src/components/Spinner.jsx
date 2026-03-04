import React from 'react'

const style = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '40px',
}

const spinnerStyle = {
  width: 32,
  height: 32,
  border: '3px solid var(--grid-color)',
  borderTopColor: 'var(--accent-blue)',
  borderRadius: '50%',
  animation: 'spin 0.8s linear infinite',
}

export default function Spinner() {
  return (
    <div style={style}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={spinnerStyle} />
    </div>
  )
}
