import { useState, useEffect } from 'react';
import { DEFAULT_ANALYSIS_DATA, SECTORS } from '../../data/sampleData.js';

const EMPTY_FORM = {
  company: '',
  ticker: '',
  sector: '',
  fiscalYear: '',
  price: '',
  shares: '',
  revenue: '',
  cogs: '',
  operatingExpenses: '',
  ebit: '',
  depreciation: '',
  amortization: '',
  ebitda: '',
  interestExpense: '',
  taxRate: '',
  netIncome: '',
  currentAssets: '',
  cash: '',
  inventory: '',
  totalAssets: '',
  currentLiabilities: '',
  totalDebt: '',
  totalLiabilities: '',
  equity: '',
  operatingCashFlow: '',
  capex: '',
  freeCashFlow: '',
  dividendPerShare: '',
  expectedGrowthRate: '',
  apiKey: '',
};

function toFormValues(data) {
  const result = {};
  Object.keys(EMPTY_FORM).forEach((k) => {
    result[k] = data[k] != null ? String(data[k]) : '';
  });
  return result;
}

const TOOLTIPS = {
  company: 'Nombre completo de la empresa. Ej: Apple Inc.',
  ticker: 'Símbolo bursátil de la acción. Ej: AAPL. Encontralo en tu broker o en Google Finance.',
  sector: 'Sector de la industria al que pertenece la empresa.',
  fiscalYear: 'Año fiscal del reporte financiero. Ej: 2024.',
  price: 'Precio actual de la acción en el mercado. Consultá tu broker o Google Finance.',
  shares: 'Cantidad de acciones en circulación, expresada en millones. Encontralo en la sección "Shares Outstanding" del 10-K.',
  revenue: 'Ingresos totales por ventas (en millones USD). Primera línea del Estado de Resultados.',
  cogs: 'Costo de los Bienes Vendidos (COGS). Costos directos de producción. En el Estado de Resultados, debajo de los ingresos.',
  operatingExpenses: 'Gastos operativos como ventas, marketing y administración general (SG&A). En el Estado de Resultados.',
  ebit: 'Ganancias antes de Intereses e Impuestos. Mide la rentabilidad operativa pura.',
  depreciation: 'Deducción contable por el desgaste de activos físicos. Se encuentra en el Estado de Flujo de Efectivo o notas del 10-K.',
  amortization: 'Deducción contable por activos intangibles (patentes, licencias). Similar a la depreciación.',
  ebitda: 'EBIT + Depreciación + Amortización. Medida del flujo operativo bruto sin efectos no monetarios.',
  interestExpense: 'Gastos financieros por deuda. Encontralo en el Estado de Resultados, debajo del EBIT.',
  taxRate: 'Tasa efectiva de impuesto a las ganancias (%). Calculala dividiendo impuestos pagados / ganancia antes de impuestos.',
  netIncome: 'Ganancia neta después de todos los gastos, intereses e impuestos. Última línea del Estado de Resultados.',
  currentAssets: 'Activos que se convertirán en efectivo en menos de 1 año: caja, cuentas por cobrar, inventario. En el Balance.',
  cash: 'Efectivo y equivalentes de caja. Activo más líquido de la empresa. En el Balance General.',
  inventory: 'Valor del inventario de productos. Solo aplica a empresas que venden bienes físicos. En el Balance.',
  totalAssets: 'Suma de todos los activos de la empresa. Parte superior del Balance General.',
  currentLiabilities: 'Deudas y obligaciones con vencimiento menor a 1 año. En el pasivo del Balance.',
  totalDebt: 'Deuda financiera total (corto y largo plazo). En el Balance, sumar "Short-term debt" + "Long-term debt".',
  totalLiabilities: 'Suma de todos los pasivos de la empresa. En el Balance General.',
  equity: 'Patrimonio neto (Activos - Pasivos). Representa el valor contable para los accionistas. En el Balance.',
  operatingCashFlow: 'Efectivo generado por las operaciones del negocio. Primera sección del Estado de Flujo de Efectivo.',
  capex: 'Gastos de Capital: inversiones en activos fijos (propiedades, equipos). En la sección de inversiones del Flujo de Efectivo.',
  freeCashFlow: 'Flujo de Caja Libre = Flujo Operativo - CAPEX. Se calcula automáticamente.',
  dividendPerShare: 'Dividendo anual pagado por acción. En el reporte de dividendos o Estado de Resultados.',
  expectedGrowthRate: 'Tasa de crecimiento esperada de las ganancias (%). Usada para calcular el PEG ratio. Podés usar estimaciones de analistas en sitios como Yahoo Finance o Seeking Alpha.',
};

function Tooltip({ text }) {
  const [visible, setVisible] = useState(false);
  return (
    <span className="relative inline-block ml-1">
      <button
        type="button"
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onFocus={() => setVisible(true)}
        onBlur={() => setVisible(false)}
        className="text-gray-400 hover:text-indigo-500 transition-colors"
        aria-label="Más información"
      >
        ℹ️
      </button>
      {visible && (
        <span className="absolute z-50 left-6 top-0 w-64 bg-gray-900 text-white text-xs rounded-lg p-3 shadow-lg leading-relaxed">
          {text}
        </span>
      )}
    </span>
  );
}

function FieldLabel({ label, fieldKey }) {
  return (
    <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
      {label}
      <Tooltip text={TOOLTIPS[fieldKey] || ''} />
    </label>
  );
}

function NumberField({ label, fieldKey, value, onChange, placeholder, step = '0.01', readOnly = false }) {
  return (
    <div>
      <FieldLabel label={label} fieldKey={fieldKey} />
      <input
        type="number"
        step={step}
        value={value}
        onChange={(e) => onChange(fieldKey, e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
          readOnly ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : 'bg-white'
        } border-gray-300`}
      />
    </div>
  );
}

function SectionHeader({ title, section, open, onToggle }) {
  return (
    <button
      type="button"
      onClick={() => onToggle(section)}
      className="w-full flex items-center justify-between px-4 py-3 bg-indigo-50 hover:bg-indigo-100 rounded-lg text-left transition-colors"
    >
      <span className="font-semibold text-indigo-800">{title}</span>
      <span className="text-indigo-500 text-lg">{open ? '▲' : '▼'}</span>
    </button>
  );
}

export default function DataInputForm({ onSubmit, initialData }) {
  const [values, setValues] = useState(() =>
    initialData ? toFormValues(initialData) : { ...EMPTY_FORM }
  );
  const [openSections, setOpenSections] = useState({
    empresa: true,
    resultados: true,
    balance: false,
    flujo: false,
    dividendos: false,
    api: false,
  });

  useEffect(() => {
    if (initialData) setValues(toFormValues(initialData));
  }, [initialData]);

  function handleChange(field, val) {
    setValues((prev) => {
      const next = { ...prev, [field]: val };
      if (field === 'operatingCashFlow' || field === 'capex') {
        const op = parseFloat(field === 'operatingCashFlow' ? val : next.operatingCashFlow);
        const cx = parseFloat(field === 'capex' ? val : next.capex);
        if (!isNaN(op) && !isNaN(cx)) {
          next.freeCashFlow = String((op - cx).toFixed(2));
        }
      }
      return next;
    });
  }

  function handleToggle(section) {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  }

  function loadExample() {
    setValues(toFormValues(DEFAULT_ANALYSIS_DATA));
    setOpenSections({ empresa: true, resultados: true, balance: true, flujo: true, dividendos: true, api: false });
  }

  function clearAll() {
    setValues({ ...EMPTY_FORM });
    setOpenSections({ empresa: true, resultados: false, balance: false, flujo: false, dividendos: false, api: false });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const parsed = {};
    Object.entries(values).forEach(([k, v]) => {
      const num = parseFloat(v);
      parsed[k] = v === '' ? null : isNaN(num) ? v : num;
    });
    onSubmit(parsed);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-2 mb-2">
        <button
          type="button"
          onClick={loadExample}
          className="flex-1 bg-indigo-100 hover:bg-indigo-200 text-indigo-800 font-medium py-2 px-4 rounded-lg text-sm transition-colors"
        >
          Cargar Datos de Ejemplo
        </button>
        <button
          type="button"
          onClick={clearAll}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg text-sm transition-colors"
        >
          Limpiar
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 text-xs text-blue-800">
        Podés encontrar estos datos en los estados financieros anuales (10-K) o en sitios como Macrotrends, Investing.com o el sitio de relaciones con inversores.
      </div>

      {/* EMPRESA */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <SectionHeader title="1. Empresa" section="empresa" open={openSections.empresa} onToggle={handleToggle} />
        {openSections.empresa && (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FieldLabel label="Nombre de la empresa" fieldKey="company" />
              <input
                type="text"
                value={values.company}
                onChange={(e) => handleChange('company', e.target.value)}
                placeholder="Ej: Apple Inc."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <div>
              <FieldLabel label="Ticker" fieldKey="ticker" />
              <input
                type="text"
                value={values.ticker}
                onChange={(e) => handleChange('ticker', e.target.value.toUpperCase())}
                placeholder="Ej: AAPL"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 uppercase"
              />
            </div>
            <div>
              <FieldLabel label="Sector" fieldKey="sector" />
              <select
                value={values.sector}
                onChange={(e) => handleChange('sector', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
              >
                <option value="">Seleccionar sector...</option>
                {SECTORS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <FieldLabel label="Año fiscal" fieldKey="fiscalYear" />
              <input
                type="text"
                value={values.fiscalYear}
                onChange={(e) => handleChange('fiscalYear', e.target.value)}
                placeholder="Ej: 2024"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <NumberField label="Precio actual de la acción (USD)" fieldKey="price" value={values.price} onChange={handleChange} placeholder="Ej: 182.50" />
            <NumberField label="Acciones en circulación (millones)" fieldKey="shares" value={values.shares} onChange={handleChange} placeholder="Ej: 15.44" />
          </div>
        )}
      </div>

      {/* ESTADO DE RESULTADOS */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <SectionHeader title="2. Estado de Resultados (USD millones)" section="resultados" open={openSections.resultados} onToggle={handleToggle} />
        {openSections.resultados && (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <NumberField label="Ingresos (Revenue)" fieldKey="revenue" value={values.revenue} onChange={handleChange} placeholder="Ej: 394.3" />
            <NumberField label="Costo de ventas (COGS)" fieldKey="cogs" value={values.cogs} onChange={handleChange} placeholder="Ej: 210.9" />
            <NumberField label="Gastos operativos" fieldKey="operatingExpenses" value={values.operatingExpenses} onChange={handleChange} placeholder="Ej: 54.8" />
            <NumberField label="EBIT (ganancia operativa)" fieldKey="ebit" value={values.ebit} onChange={handleChange} placeholder="Ej: 128.6" />
            <NumberField label="Depreciación" fieldKey="depreciation" value={values.depreciation} onChange={handleChange} placeholder="Ej: 11.5" />
            <NumberField label="Amortización" fieldKey="amortization" value={values.amortization} onChange={handleChange} placeholder="Ej: 2.1" />
            <NumberField label="EBITDA" fieldKey="ebitda" value={values.ebitda} onChange={handleChange} placeholder="Ej: 142.2" />
            <NumberField label="Gastos financieros (intereses)" fieldKey="interestExpense" value={values.interestExpense} onChange={handleChange} placeholder="Ej: 3.9" />
            <NumberField label="Tasa impositiva efectiva (%)" fieldKey="taxRate" value={values.taxRate} onChange={handleChange} placeholder="Ej: 24" step="0.1" />
            <NumberField label="Ganancia neta (Net Income)" fieldKey="netIncome" value={values.netIncome} onChange={handleChange} placeholder="Ej: 94.3" />
          </div>
        )}
      </div>

      {/* BALANCE GENERAL */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <SectionHeader title="3. Balance General (USD millones)" section="balance" open={openSections.balance} onToggle={handleToggle} />
        {openSections.balance && (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <NumberField label="Activos corrientes" fieldKey="currentAssets" value={values.currentAssets} onChange={handleChange} placeholder="Ej: 143.7" />
            <NumberField label="Caja y equivalentes" fieldKey="cash" value={values.cash} onChange={handleChange} placeholder="Ej: 62.5" />
            <NumberField label="Inventario" fieldKey="inventory" value={values.inventory} onChange={handleChange} placeholder="Ej: 4.1" />
            <NumberField label="Activos totales" fieldKey="totalAssets" value={values.totalAssets} onChange={handleChange} placeholder="Ej: 352.6" />
            <NumberField label="Pasivos corrientes" fieldKey="currentLiabilities" value={values.currentLiabilities} onChange={handleChange} placeholder="Ej: 145.3" />
            <NumberField label="Deuda total" fieldKey="totalDebt" value={values.totalDebt} onChange={handleChange} placeholder="Ej: 111.1" />
            <NumberField label="Pasivos totales" fieldKey="totalLiabilities" value={values.totalLiabilities} onChange={handleChange} placeholder="Ej: 290.4" />
            <NumberField label="Patrimonio neto (Equity)" fieldKey="equity" value={values.equity} onChange={handleChange} placeholder="Ej: 62.2" />
          </div>
        )}
      </div>

      {/* FLUJO DE EFECTIVO */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <SectionHeader title="4. Flujo de Efectivo (USD millones)" section="flujo" open={openSections.flujo} onToggle={handleToggle} />
        {openSections.flujo && (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <NumberField label="Flujo operativo (Operating Cash Flow)" fieldKey="operatingCashFlow" value={values.operatingCashFlow} onChange={handleChange} placeholder="Ej: 110.5" />
            <NumberField label="CAPEX (gastos de capital)" fieldKey="capex" value={values.capex} onChange={handleChange} placeholder="Ej: 10.7" />
            <div className="sm:col-span-2">
              <NumberField
                label="Flujo de Caja Libre (FCF) — calculado automáticamente"
                fieldKey="freeCashFlow"
                value={values.freeCashFlow}
                onChange={handleChange}
                placeholder="Se calcula: Flujo Operativo − CAPEX"
                readOnly={!!(values.operatingCashFlow && values.capex)}
              />
              <p className="text-xs text-gray-500 mt-1">Se calcula automáticamente cuando completás Flujo Operativo y CAPEX.</p>
            </div>
          </div>
        )}
      </div>

      {/* DIVIDENDOS */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <SectionHeader title="5. Dividendos (opcional)" section="dividendos" open={openSections.dividendos} onToggle={handleToggle} />
        {openSections.dividendos && (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <NumberField label="Dividendo por acción (USD)" fieldKey="dividendPerShare" value={values.dividendPerShare} onChange={handleChange} placeholder="Ej: 0.96" />
            <NumberField label="Tasa de crecimiento esperada (%)" fieldKey="expectedGrowthRate" value={values.expectedGrowthRate} onChange={handleChange} placeholder="Ej: 15" step="0.5" />
          </div>
        )}
      </div>

      {/* API KEY */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <SectionHeader title="API Key (opcional)" section="api" open={openSections.api} onToggle={handleToggle} />
        {openSections.api && (
          <div className="p-4 space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Financial Modeling Prep (FMP) API Key
              </label>
              <input
                type="password"
                value={values.apiKey}
                onChange={(e) => handleChange('apiKey', e.target.value)}
                placeholder="Tu API key de FMP..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <p className="text-xs text-gray-500">
              La API key es completamente opcional. Si la ingresás, podrás autocompletar datos financieros ingresando solo el ticker de la empresa.
              Podés obtener una clave gratuita en{' '}
              <a href="https://financialmodelingprep.com" target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
                financialmodelingprep.com
              </a>
              . Tu clave no se almacena en ningún servidor.
            </p>
          </div>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-3 px-6 rounded-lg text-base transition-colors shadow-sm"
      >
        Analizar
      </button>
    </form>
  );
}
