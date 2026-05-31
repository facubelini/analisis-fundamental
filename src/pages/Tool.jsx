import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import DataInputForm from '../components/tool/DataInputForm.jsx'
import RatioDashboard from '../components/tool/RatioDashboard.jsx'
import DCFCalculator from '../components/tool/DCFCalculator.jsx'
import AnalysisSummary from '../components/tool/AnalysisSummary.jsx'
import { DEFAULT_ANALYSIS_DATA } from '../data/sampleData.js'

const TABS = [
  { id: 'ratios', label: 'Ratios', icon: '📊' },
  { id: 'dcf', label: 'DCF', icon: '💹' },
  { id: 'summary', label: 'Resumen', icon: '📝' },
]

function WelcomeScreen({ onLoadExample }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
      <div className="max-w-2xl mx-auto text-center">
        <div className="text-5xl mb-4">🔍</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Herramienta de Análisis Fundamental
        </h2>
        <p className="text-gray-600 mb-6">
          Calculá ratios financieros clave, realizá una valoración por Flujo de Caja Descontado (DCF)
          y obtené un resumen de inversión a partir de los datos financieros de cualquier empresa.
          Ingresá los datos manualmente o cargá el ejemplo precargado para explorar la herramienta.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 mb-8 text-left">
          <div className="bg-indigo-50 rounded-xl p-4">
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-semibold text-indigo-900 text-sm mb-1">Ratios Financieros</h3>
            <p className="text-indigo-700 text-xs">
              P/E, P/B, ROE, ROA, márgenes, liquidez y más, calculados automáticamente.
            </p>
          </div>
          <div className="bg-green-50 rounded-xl p-4">
            <div className="text-2xl mb-2">💹</div>
            <h3 className="font-semibold text-green-900 text-sm mb-1">Valoración DCF</h3>
            <p className="text-green-700 text-xs">
              Estimá el valor intrínseco con el modelo de Flujo de Caja Descontado interactivo.
            </p>
          </div>
          <div className="bg-amber-50 rounded-xl p-4">
            <div className="text-2xl mb-2">📝</div>
            <h3 className="font-semibold text-amber-900 text-sm mb-1">Resumen de Inversión</h3>
            <p className="text-amber-700 text-xs">
              Interpretación consolidada de los indicadores para una visión global rápida.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLoadExample}
          className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-3 px-8 rounded-xl text-sm transition-colors shadow-sm"
        >
          Cargar datos de ejemplo (TechCo S.A.)
        </button>
        <p className="text-xs text-gray-400 mt-3">
          O completá el formulario a continuación con los datos de la empresa que querés analizar.
        </p>
      </div>
    </div>
  )
}

export default function Tool() {
  const { analysisData, setAnalysisData } = useApp()
  const [activeTab, setActiveTab] = useState('ratios')

  const hasData = analysisData && Object.keys(analysisData).length > 0
  const [showForm, setShowForm] = useState(!hasData)

  function handleFormSubmit(data) {
    setAnalysisData(data)
    setShowForm(false)
    setActiveTab('ratios')
  }

  function handleLoadExample() {
    setAnalysisData(DEFAULT_ANALYSIS_DATA)
    setShowForm(false)
    setActiveTab('ratios')
  }

  function handleNewAnalysis() {
    setAnalysisData({})
    setShowForm(true)
    setActiveTab('ratios')
  }

  const hasResults = analysisData && Object.keys(analysisData).length > 0

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <nav className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                <Link to="/" className="hover:text-indigo-600 transition-colors">Inicio</Link>
                <span>/</span>
                <span className="text-gray-600">Herramienta</span>
              </nav>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {hasResults ? (analysisData.company || 'Empresa sin nombre') : 'Herramienta de Análisis'}
              </h1>
              {hasResults && analysisData.ticker && (
                <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded-full tracking-wide mt-1">
                  {analysisData.ticker}
                </span>
              )}
            </div>
            {hasResults && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowForm((v) => !v)}
                  className="text-sm border border-gray-300 hover:border-indigo-400 text-gray-600 hover:text-indigo-700 font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  {showForm ? 'Ver resultados' : 'Editar datos'}
                </button>
                <button
                  type="button"
                  onClick={handleNewAnalysis}
                  className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Nuevo análisis
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
        {/* Disclaimer always visible */}
        <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
          <span className="text-amber-500 text-lg mt-0.5 shrink-0">⚠️</span>
          <p className="text-sm text-amber-800">
            <strong>Herramienta educativa:</strong> Los cálculos son aproximaciones con fines de aprendizaje.
            No constituyen asesoramiento financiero ni recomendación de inversión.
          </p>
        </div>

        {/* Welcome screen when no data */}
        {!hasResults && (
          <WelcomeScreen onLoadExample={handleLoadExample} />
        )}

        {/* Form: visible when no results, or when editing */}
        {(!hasResults || showForm) && (
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">Datos Financieros</h2>
              {hasResults && (
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Cerrar formulario"
                >
                  ✕ Cerrar
                </button>
              )}
            </div>
            <DataInputForm
              onSubmit={handleFormSubmit}
              initialData={hasResults ? analysisData : undefined}
            />
          </div>
        )}

        {/* Results panel */}
        {hasResults && !showForm && (
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            {/* Company sub-header */}
            <div className="px-6 pt-5 pb-4 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-bold text-gray-900">
                      {analysisData.company || 'Empresa sin nombre'}
                    </h2>
                    {analysisData.ticker && (
                      <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded-full tracking-wide">
                        {analysisData.ticker}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    {analysisData.sector && (
                      <span className="text-xs text-gray-500">{analysisData.sector}</span>
                    )}
                    {analysisData.fiscalYear && (
                      <span className="text-xs text-gray-400">Año fiscal: {analysisData.fiscalYear}</span>
                    )}
                    {analysisData.price != null && (
                      <span className="text-xs font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded">
                        Precio: USD {Number(analysisData.price).toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="shrink-0 text-xs border border-indigo-200 hover:border-indigo-400 text-indigo-600 hover:text-indigo-800 font-medium py-1.5 px-3 rounded-lg transition-colors"
                >
                  Editar datos
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-100 px-4 overflow-x-auto">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-indigo-600 text-indigo-700'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="p-5">
              {activeTab === 'ratios' && (
                <RatioDashboard data={analysisData} />
              )}
              {activeTab === 'dcf' && (
                <DCFCalculator
                  freeCashFlow={analysisData.freeCashFlow || 0}
                  shares={analysisData.shares || 1}
                  currentPrice={analysisData.price || 0}
                />
              )}
              {activeTab === 'summary' && (
                <AnalysisSummary data={analysisData} />
              )}
            </div>
          </div>
        )}

        {/* Bottom educational link */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="font-semibold text-indigo-900 text-sm">¿Necesitás entender estos conceptos?</p>
            <p className="text-indigo-700 text-xs mt-0.5">
              El curso cubre en detalle cada ratio y metodología de valoración utilizada en esta herramienta.
            </p>
          </div>
          <Link
            to="/curso"
            className="shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm py-2 px-5 rounded-lg transition-colors shadow-sm"
          >
            Ver Curso
          </Link>
        </div>
      </div>
    </div>
  )
}
