import { interpretRatio, statusColors } from '../../utils/ratioInterpretation.js';
import {
  calcEPS,
  calcBVPS,
  calcMarketCap,
  calcPE,
  calcPB,
  calcNetMargin,
  calcROE,
  calcDebtToEquity,
  calcNetDebtEBITDA,
  calcCurrentRatio,
  calcGrossMargin,
  calcOperatingMargin,
  calcROA,
  calcPS,
  calcEVEBITDA,
  calcPEG,
  calcInterestCoverage,
  calcQuickRatio,
} from '../../utils/calculations.js';

const RATIO_LABELS = {
  pe: 'P/E',
  pb: 'P/B',
  ps: 'P/S',
  evEbitda: 'EV/EBITDA',
  peg: 'PEG',
  grossMargin: 'Margen Bruto',
  operatingMargin: 'Margen Operativo',
  netMargin: 'Margen Neto',
  roe: 'ROE',
  roa: 'ROA',
  debtToEquity: 'Deuda/Patrimonio',
  netDebtEBITDA: 'Deuda Neta/EBITDA',
  interestCoverage: 'Cobertura de Intereses',
  currentRatio: 'Razón Corriente',
  quickRatio: 'Prueba Ácida',
};

function generateConclusion(goodKeys, neutralKeys, badKeys, data) {
  const total = goodKeys.length + neutralKeys.length + badKeys.length;
  if (total === 0) return 'No hay suficientes datos para generar una conclusión orientativa.';

  const company = data.company || data.ticker || 'La empresa';
  const goodRatio = total > 0 ? goodKeys.length / total : 0;
  const badRatio = total > 0 ? badKeys.length / total : 0;

  let overview;
  if (goodRatio >= 0.6) {
    overview = `${company} presenta un perfil financiero sólido, con la mayoría de sus indicadores en rangos favorables.`;
  } else if (badRatio >= 0.5) {
    overview = `${company} muestra varias señales de alerta que merecen atención antes de tomar decisiones de inversión.`;
  } else {
    overview = `${company} presenta un perfil financiero mixto, con fortalezas en algunas áreas y aspectos por mejorar en otras.`;
  }

  let profitabilityNote = '';
  if (goodKeys.includes('netMargin') || goodKeys.includes('roe')) {
    profitabilityNote = ' Su rentabilidad se destaca positivamente.';
  } else if (badKeys.includes('netMargin') || badKeys.includes('roe')) {
    profitabilityNote = ' La rentabilidad es un área de preocupación.';
  }

  let leverageNote = '';
  if (goodKeys.includes('debtToEquity') || goodKeys.includes('netDebtEBITDA')) {
    leverageNote = ' El nivel de endeudamiento parece manejable.';
  } else if (badKeys.includes('debtToEquity') || badKeys.includes('netDebtEBITDA')) {
    leverageNote = ' El nivel de deuda requiere monitoreo especial.';
  }

  return `${overview}${profitabilityNote}${leverageNote} Recordá complementar este análisis con una lectura de las notas a los estados financieros y el contexto del sector.`;
}

function SignalItem({ label, explanation, status }) {
  const dotColor = {
    good: 'bg-green-500',
    neutral: 'bg-yellow-500',
    watch: 'bg-orange-500',
    bad: 'bg-red-500',
  }[status] || 'bg-gray-400';

  return (
    <li className="flex items-start gap-2 text-sm text-gray-700">
      <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${dotColor}`} />
      <span>
        <strong>{label}:</strong> {explanation}
      </span>
    </li>
  );
}

function computeRatios(data) {
  if (!data) return {};
  const eps = calcEPS(data.netIncome, data.shares);
  const bvps = calcBVPS(data.equity, data.shares);
  const marketCap = calcMarketCap(data.price, data.shares);
  const revenuePerShare = data.shares > 0 ? data.revenue / data.shares : null;
  return {
    pe: calcPE(data.price, eps),
    pb: calcPB(data.price, bvps),
    ps: calcPS(data.price, revenuePerShare),
    evEbitda: calcEVEBITDA(marketCap, data.totalDebt, data.cash, data.ebitda),
    peg: calcPEG(calcPE(data.price, eps), data.expectedGrowthRate),
    grossMargin: calcGrossMargin(data.revenue, data.cogs),
    operatingMargin: calcOperatingMargin(data.ebit, data.revenue),
    netMargin: calcNetMargin(data.netIncome, data.revenue),
    roe: calcROE(data.netIncome, data.equity),
    roa: calcROA(data.netIncome, data.totalAssets),
    debtToEquity: calcDebtToEquity(data.totalDebt, data.equity),
    netDebtEBITDA: calcNetDebtEBITDA(data.totalDebt, data.cash, data.ebitda),
    interestCoverage: calcInterestCoverage(data.ebit, data.interestExpense),
    currentRatio: calcCurrentRatio(data.currentAssets, data.currentLiabilities),
    quickRatio: calcQuickRatio(data.currentAssets, data.inventory, data.currentLiabilities),
  };
}

export default function AnalysisSummary({ data }) {
  if (!data) return null;

  const ratios = computeRatios(data);

  const goodSignals = [];
  const neutralSignals = [];
  const badSignals = [];
  const watchSignals = [];

  Object.entries(RATIO_LABELS).forEach(([key, label]) => {
    const value = ratios[key];
    if (value == null) return;
    const interp = interpretRatio(key, value);
    const entry = { key, label, ...interp };
    if (interp.status === 'good') goodSignals.push(entry);
    else if (interp.status === 'neutral') neutralSignals.push(entry);
    else if (interp.status === 'watch') watchSignals.push(entry);
    else if (interp.status === 'bad') badSignals.push(entry);
  });

  const alertSignals = [...watchSignals, ...badSignals];
  const conclusion = generateConclusion(
    goodSignals.map((s) => s.key),
    neutralSignals.map((s) => s.key),
    alertSignals.map((s) => s.key),
    data
  );

  return (
    <div className="space-y-6 print:space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 print:gap-2">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            {data.company || 'Empresa'}{data.ticker ? ` (${data.ticker})` : ''}
          </h2>
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mt-0.5">
            Análisis Educativo Automatizado
          </p>
          <div className="flex flex-wrap gap-2 mt-1">
            {data.sector && (
              <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2 py-0.5 rounded-full">
                {data.sector}
              </span>
            )}
            {data.fiscalYear && (
              <span className="bg-gray-100 text-gray-700 text-xs font-medium px-2 py-0.5 rounded-full">
                Año fiscal: {data.fiscalYear}
              </span>
            )}
            {data.price != null && (
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded-full">
                Precio: ${data.price}
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="flex-shrink-0 flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium px-3 py-2 rounded-lg transition-colors print:hidden"
        >
          <span>🖨</span>
          Imprimir
        </button>
      </div>

      {/* Fortalezas */}
      {goodSignals.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <h3 className="text-sm font-bold text-green-800 mb-3 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-green-500 inline-flex items-center justify-center text-white text-xs font-bold">
              {goodSignals.length}
            </span>
            Fortalezas
          </h3>
          <ul className="space-y-2">
            {goodSignals.map((s) => (
              <SignalItem key={s.key} label={s.label} explanation={s.explanation} status="good" />
            ))}
          </ul>
        </div>
      )}

      {/* Puntos a monitorear */}
      {neutralSignals.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <h3 className="text-sm font-bold text-yellow-800 mb-3 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-yellow-500 inline-flex items-center justify-center text-white text-xs font-bold">
              {neutralSignals.length}
            </span>
            Puntos a monitorear
          </h3>
          <ul className="space-y-2">
            {neutralSignals.map((s) => (
              <SignalItem key={s.key} label={s.label} explanation={s.explanation} status="neutral" />
            ))}
          </ul>
        </div>
      )}

      {/* Señales de alerta */}
      {alertSignals.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <h3 className="text-sm font-bold text-red-800 mb-3 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-red-500 inline-flex items-center justify-center text-white text-xs font-bold">
              {alertSignals.length}
            </span>
            Señales de alerta
          </h3>
          <ul className="space-y-2">
            {alertSignals.map((s) => (
              <SignalItem
                key={s.key}
                label={s.label}
                explanation={s.explanation}
                status={s.status}
              />
            ))}
          </ul>
        </div>
      )}

      {/* No data case */}
      {goodSignals.length === 0 && neutralSignals.length === 0 && alertSignals.length === 0 && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center text-gray-500 text-sm">
          No hay suficientes datos calculados para generar señales.
        </div>
      )}

      {/* Conclusión */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5">
        <h3 className="text-sm font-bold text-indigo-800 mb-2">Conclusión orientativa</h3>
        <p className="text-sm text-indigo-900 leading-relaxed">{conclusion}</p>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-gray-200 pt-4">
        <p className="text-xs text-gray-500 italic text-center">
          Este resumen es generado automáticamente con fines educativos. No constituye asesoramiento financiero ni recomendación de inversión.
        </p>
      </div>
    </div>
  );
}
