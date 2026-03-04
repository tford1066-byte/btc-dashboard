import React, { useState, useEffect, useCallback } from 'react'
import { fetchHealth, fetchPrediction, fetchPolymarketSignal, fetchMetrics, fetchFeatures } from './api'
import Header from './components/Header'
import HealthBanner from './components/HealthBanner'
import PredictionCard from './components/PredictionCard'
import PressureGauge from './components/PressureGauge'
import SellingPressureChart from './components/SellingPressureChart'
import PolymarketSignal from './components/PolymarketSignal'
import MetricsTable from './components/MetricsTable'
import FeatureImportances from './components/FeatureImportances'
import './App.css'

const REFRESH_MS = 5 * 60 * 1000

export default function App() {
  const [horizon, setHorizon] = useState('12h')
  const [health, setHealth] = useState({ data: null, error: null })
  const [prediction, setPrediction] = useState({ data: null, error: null })
  const [polymarket, setPolymarket] = useState({ data: null, error: null })
  const [metrics, setMetrics] = useState({ data: null, error: null })
  const [features, setFeatures] = useState({ data: null, error: null })

  const loadAll = useCallback((h) => {
    setHealth({ data: null, error: null })
    setPrediction({ data: null, error: null })
    setPolymarket({ data: null, error: null })
    setMetrics({ data: null, error: null })
    setFeatures({ data: null, error: null })

    fetchHealth()
      .then((data) => setHealth({ data, error: null }))
      .catch((error) => setHealth({ data: null, error }))

    fetchPrediction(h)
      .then((data) => setPrediction({ data, error: null }))
      .catch((error) => setPrediction({ data: null, error }))

    fetchPolymarketSignal()
      .then((data) => setPolymarket({ data, error: null }))
      .catch((error) => setPolymarket({ data: null, error }))

    fetchMetrics()
      .then((data) => setMetrics({ data, error: null }))
      .catch((error) => setMetrics({ data: null, error }))

    fetchFeatures()
      .then((data) => setFeatures({ data, error: null }))
      .catch((error) => setFeatures({ data: null, error }))
  }, [])

  useEffect(() => {
    loadAll(horizon)
    const id = setInterval(() => loadAll(horizon), REFRESH_MS)
    return () => clearInterval(id)
  }, [horizon, loadAll])

  const handleHorizonChange = (h) => {
    setHorizon(h)
    setPrediction({ data: null, error: null })
    fetchPrediction(h)
      .then((data) => setPrediction({ data, error: null }))
      .catch((error) => setPrediction({ data: null, error }))
  }

  const isHealthy = health.data?.status === 'healthy'

  return (
    <div className="app">
      <Header
        healthy={isHealthy}
        horizon={horizon}
        onHorizonChange={handleHorizonChange}
        onRefresh={() => loadAll(horizon)}
      />
      <HealthBanner data={health.data} error={health.error} />
      <div className="grid">
        <PredictionCard data={prediction.data} error={prediction.error} />
        <PolymarketSignal data={polymarket.data} error={polymarket.error} />
        <PressureGauge data={prediction.data} error={prediction.error} />
        <SellingPressureChart
          chartBase64={prediction.data?.selling_pressure_chart}
          error={prediction.error}
        />
        <MetricsTable data={metrics.data} error={metrics.error} />
        <FeatureImportances data={features.data} error={features.error} />
      </div>
    </div>
  )
}
