import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from 'recharts';
import { calcDCF } from '../../utils/calculations.js';

function SliderInput({ label, min, max, step = 0.5, value, onChange, format }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <span className="text-sm font-bold text-indigo-700 min-w-[56px] text-right">
          {format ? format(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-indigo-600 cursor-pointer"
      />
      <div className="flex justify-between text-xs text-gray-400">
        <span>{format ? format(min) : min}</span>
        <span>{format ? format(max) : max}</span>
      </div>
    </div>
  );
}

function buildProjections(fcf, growthRate, discountRate, years) {
  const g = growthRate / 100;
  const r = discountRate / 100;
  const projections = [];
  let currentFCF = fcf;
  for (let t = 1; t <= years; t++) {
    currentFCF = currentFCF * (1 + g);
    const pv = currentFCF / Math.pow(1 + r, t);
    projections.push({
      year: `Año ${t}`,
      fcfProyectado: parseFloat(currentFCF.toFixed(2)),
      valorPresente: parseFloat(pv.toFixed(2)),
    });
  }
  return projections;
}

const CustomTooltipContent = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-lg text-xs">
      <p className="font-semibold text-gray-800 mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} style={{ color: entry.color }}>
          {entry.name}: {entry.value != null ? `$${entry.value.toFixed(1)}M` : '—'}
        </p>
      ))}
    </div>
  );
};

export default function DCFCalculator({ freeCashFlow, shares, currentPrice }) {
  const [growthRate, setGrowthRate] = useState(10);
  const [discountRate, setDiscountRate] = useState(12);
  const [terminalGrowth, setTerminalGrowth] = useState(2.5);
  const [years, setYears] = useState(10);

  const intrinsicValue = useMemo(
    () => calcDCF(freeCashFlow, growthRate, discountRate, terminalGrowth, years, shares),
    [freeCashFlow, growthRate, discountRate, terminalGrowth, years, shares]
  );

  const projections = useMemo(
    () =>
      freeCashFlow != null && freeCashFlow !== 0
        ? buildProjections(freeCashFlow, growthRate, discountRate, years)
        : [],
    [freeCashFlow, growthRate, discountRate, years]
  );

  const isValid = intrinsicValue != null && !isNaN(intrinsicValue);
  const hasPrice = currentPrice != null && currentPrice > 0;

  let diff = null;
  let isUndervalued = false;
  if (isValid && hasPrice) {
    diff = ((intrinsicValue - currentPrice) / currentPrice) * 100;
    isUndervalued = diff > 0;
  }

  const priceBarWidth = hasPrice && isValid
    ? Math.min(100, (currentPrice / Math.max(currentPrice, intrinsicValue)) * 100)
    : 50;
  const intrinsicBarWidth = hasPrice && isValid
    ? Math.min(100, (intrinsicValue / Math.max(currentPrice, intrinsicValue)) * 100)
    : 50;

  if (freeCashFlow == null || freeCashFlow === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center text-gray-500">
        <p className="font-medium">Se necesita el Flujo de Caja Libre (FCF) para calcular el DCF.</p>
        <p className="text-sm mt-1">Completá el FCF en el formulario de datos.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-gray-50 rounded-xl p-5 border border-gray-200">
        <SliderInput
          label="Tasa crecimiento FCF"
          min={0}
          max={50}
          step={0.5}
          value={growthRate}
          onChange={setGrowthRate}
          format={(v) => `${v}%`}
        />
        <SliderInput
          label="Tasa de descuento"
          min={1}
          max={30}
          step={0.5}
          value={discountRate}
          onChange={setDiscountRate}
          format={(v) => `${v}%`}
        />
        <SliderInput
          label="Crecimiento terminal"
          min={0}
          max={5}
          step={0.25}
          value={terminalGrowth}
          onChange={setTerminalGrowth}
          format={(v) => `${v}%`}
        />
        <SliderInput
          label="Años proyección"
          min={5}
          max={20}
          step={1}
          value={years}
          onChange={setYears}
          format={(v) => `${v} años`}
        />
      </div>

      {/* Result */}
      <div className="bg-white border-2 border-indigo-200 rounded-xl p-6 text-center shadow-sm">
        <p className="text-sm font-medium text-gray-500 mb-1">Valor intrínseco estimado por acción</p>
        <p className="text-5xl font-extrabold text-indigo-700 mb-1">
          {isValid ? `$${intrinsicValue.toFixed(2)}` : '—'}
        </p>
        {!isValid && (
          <p className="text-xs text-red-500 mt-2">
            Parámetros inválidos: la tasa de descuento debe ser mayor que la tasa terminal.
          </p>
        )}

        {isValid && hasPrice && (
          <div className="mt-4">
            <p className="text-xs text-gray-500 mb-1">
              Precio actual <strong>${currentPrice.toFixed(2)}</strong> / Valor estimado <strong>${intrinsicValue.toFixed(2)}</strong>
            </p>
            <p
              className={`text-lg font-bold ${isUndervalued ? 'text-green-600' : 'text-red-600'}`}
            >
              {isUndervalued
                ? `Posible INFRAVALORACIÓN (+${Math.abs(diff).toFixed(1)}%)`
                : `Posible SOBREVALORACIÓN (-${Math.abs(diff).toFixed(1)}%)`}
            </p>
          </div>
        )}
      </div>

      {/* Bar comparison */}
      {isValid && hasPrice && (
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-gray-700">Comparación precio vs. valor intrínseco</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 w-32 flex-shrink-0">Precio actual</span>
              <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full transition-all duration-500"
                  style={{ width: `${priceBarWidth}%` }}
                />
              </div>
              <span className="text-xs font-bold text-blue-700 w-16 text-right">${currentPrice.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 w-32 flex-shrink-0">Valor intrínseco</span>
              <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${isUndervalued ? 'bg-green-500' : 'bg-red-400'}`}
                  style={{ width: `${intrinsicBarWidth}%` }}
                />
              </div>
              <span className={`text-xs font-bold w-16 text-right ${isUndervalued ? 'text-green-700' : 'text-red-700'}`}>
                ${intrinsicValue.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* FCF Projections Chart */}
      {projections.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-700">Proyección del FCF (USD millones)</h4>
          <div className="w-full" style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projections} margin={{ top: 4, right: 8, left: 8, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="year" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `$${v}`} />
                <Tooltip content={<CustomTooltipContent />} />
                <ReferenceLine y={0} stroke="#6b7280" strokeDasharray="3 3" />
                <Bar dataKey="fcfProyectado" name="FCF Proyectado" radius={[3, 3, 0, 0]}>
                  {projections.map((_, index) => (
                    <Cell key={index} fill={`rgba(99, 102, 241, ${0.4 + (index / projections.length) * 0.6})`} />
                  ))}
                </Bar>
                <Bar dataKey="valorPresente" name="Valor Presente" fill="#a5b4fc" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-gray-400 text-center">
            Barras más oscuras = FCF proyectado · Barras claras = Valor presente descontado
          </p>
        </div>
      )}

      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-xs text-amber-800">
        Modelo educativo. Los resultados dependen fuertemente de los supuestos. No constituye recomendación.
      </div>
    </div>
  );
}
