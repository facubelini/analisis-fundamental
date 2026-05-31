import { useState, useMemo } from 'react';

export default function InlineCalculator({
  title,
  inputs,
  calculate,
  resultLabel,
  formatResult,
  interpretation,
  resultUnit,
}) {
  const [values, setValues] = useState(() =>
    Object.fromEntries((inputs ?? []).map((inp) => [inp.key, '']))
  );

  function handleChange(key, raw) {
    setValues((prev) => ({ ...prev, [key]: raw }));
  }

  const { result, error } = useMemo(() => {
    const parsed = {};
    for (const inp of inputs ?? []) {
      const num = parseFloat(values[inp.key]);
      if (isNaN(num)) return { result: null, error: null };
      parsed[inp.key] = num;
    }
    try {
      const res = calculate(parsed);
      if (!isFinite(res)) {
        return { result: null, error: 'División por cero o valor inválido.' };
      }
      return { result: res, error: null };
    } catch {
      return { result: null, error: 'Error en el cálculo.' };
    }
  }, [values, calculate, inputs]);

  const displayResult = useMemo(() => {
    if (result === null) return null;
    if (formatResult) return formatResult(result);
    return Number.isInteger(result) ? result : result.toFixed(2);
  }, [result, formatResult]);

  const interpretationText = useMemo(() => {
    if (result === null || !interpretation) return null;
    try {
      return interpretation(result);
    } catch {
      return null;
    }
  }, [result, interpretation]);

  const hasValues = Object.values(values).some((v) => v !== '');

  return (
    <div className="my-6 rounded-xl border border-blue-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-blue-600 px-5 py-3 flex items-center gap-2">
        <svg className="w-4 h-4 text-blue-200 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 11h.01M12 11h.01M15 11h.01M4 19h16a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <h3 className="text-white font-semibold">{title}</h3>
      </div>

      <div className="p-5">
        {/* Input fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          {(inputs ?? []).map((inp) => (
            <div key={inp.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {inp.label}
                {inp.unit && (
                  <span className="ml-1 text-gray-400 font-normal">({inp.unit})</span>
                )}
              </label>
              <div className="relative">
                <input
                  type="number"
                  inputMode="decimal"
                  placeholder={inp.placeholder ?? '0'}
                  value={values[inp.key]}
                  onChange={(e) => handleChange(inp.key, e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition pr-10"
                />
                {inp.unit && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 pointer-events-none">
                    {inp.unit}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Result box */}
        {error ? (
          <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : displayResult !== null ? (
          <div className="rounded-lg bg-blue-50 border border-blue-200 px-5 py-4">
            <div className="flex items-baseline gap-2 flex-wrap">
              {resultLabel && (
                <span className="text-sm font-medium text-blue-700">{resultLabel}:</span>
              )}
              <span className="text-3xl font-bold text-blue-900">
                {displayResult}
              </span>
              {resultUnit && (
                <span className="text-sm text-blue-600">{resultUnit}</span>
              )}
            </div>
            {interpretationText && (
              <p className="mt-2 text-sm text-blue-800 leading-relaxed">
                {interpretationText}
              </p>
            )}
          </div>
        ) : hasValues ? (
          <div className="rounded-lg bg-gray-50 border border-gray-200 px-4 py-3 text-sm text-gray-400 italic">
            Completa todos los campos para ver el resultado.
          </div>
        ) : (
          <div className="rounded-lg bg-gray-50 border border-gray-200 px-4 py-3 text-sm text-gray-400 italic">
            Ingresa los valores para calcular.
          </div>
        )}
      </div>
    </div>
  );
}
