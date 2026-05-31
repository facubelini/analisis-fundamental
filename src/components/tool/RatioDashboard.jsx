import {
  calcEPS,
  calcBVPS,
  calcMarketCap,
  calcPE,
  calcPB,
  calcPS,
  calcEVEBITDA,
  calcPEG,
  calcGrossMargin,
  calcOperatingMargin,
  calcNetMargin,
  calcROE,
  calcROA,
  calcDebtToEquity,
  calcNetDebtEBITDA,
  calcInterestCoverage,
  calcCurrentRatio,
  calcQuickRatio,
} from '../../utils/calculations.js';
import { interpretRatio } from '../../utils/ratioInterpretation.js';
import RatioCard from './RatioCard.jsx';

function SectionTitle({ children }) {
  return (
    <h3 className="text-base font-bold text-gray-800 border-b border-gray-200 pb-2 mb-3">
      {children}
    </h3>
  );
}

export default function RatioDashboard({ data }) {
  if (!data) return null;

  const eps = calcEPS(data.netIncome, data.shares);
  const bvps = calcBVPS(data.equity, data.shares);
  const marketCap = calcMarketCap(data.price, data.shares);
  const pe = calcPE(data.price, eps);
  const pb = calcPB(data.price, bvps);
  const ps = calcPS(data.price, data.revenue != null && data.shares ? data.revenue / data.shares : null);
  const evEbitda = calcEVEBITDA(marketCap, data.totalDebt, data.cash, data.ebitda);
  const peg = calcPEG(pe, data.expectedGrowthRate);
  const grossMargin = calcGrossMargin(data.revenue, data.cogs);
  const operatingMargin = calcOperatingMargin(data.ebit, data.revenue);
  const netMargin = calcNetMargin(data.netIncome, data.revenue);
  const roe = calcROE(data.netIncome, data.equity);
  const roa = calcROA(data.netIncome, data.totalAssets);
  const debtToEquity = calcDebtToEquity(data.totalDebt, data.equity);
  const netDebtEBITDA = calcNetDebtEBITDA(data.totalDebt, data.cash, data.ebitda);
  const interestCoverage = calcInterestCoverage(data.ebit, data.interestExpense);
  const currentRatio = calcCurrentRatio(data.currentAssets, data.currentLiabilities);
  const quickRatio = calcQuickRatio(data.currentAssets, data.inventory, data.currentLiabilities);

  return (
    <div className="space-y-8">
      {/* Company Header */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex flex-wrap items-start gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {data.company || 'Empresa'}{data.ticker ? ` (${data.ticker})` : ''}
            </h2>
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
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-800">
        <span className="text-lg leading-tight">⚠️</span>
        <p>
          <strong>Benchmarks referenciales:</strong> Los valores de referencia varían significativamente según el sector y el momento del mercado. Estos indicadores son un punto de partida para el análisis, no un veredicto definitivo.
        </p>
      </div>

      {/* Valoración */}
      <div>
        <SectionTitle>Valoración</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <RatioCard label="P/E (Precio / Ganancias)" value={pe} unit="x" ratioKey="pe" moduleLink={6} />
          <RatioCard label="P/B (Precio / Valor Libro)" value={pb} unit="x" ratioKey="pb" moduleLink={6} />
          <RatioCard label="P/S (Precio / Ventas)" value={ps} unit="x" ratioKey="ps" moduleLink={6} />
          <RatioCard label="EV/EBITDA" value={evEbitda} unit="x" ratioKey="evEbitda" moduleLink={6} />
          <RatioCard label="PEG (P/E ajustado por crecimiento)" value={peg} unit="x" ratioKey="peg" moduleLink={6} />
        </div>
      </div>

      {/* Rentabilidad */}
      <div>
        <SectionTitle>Rentabilidad</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <RatioCard label="Margen Bruto" value={grossMargin} unit="%" ratioKey="grossMargin" moduleLink={7} />
          <RatioCard label="Margen Operativo" value={operatingMargin} unit="%" ratioKey="operatingMargin" moduleLink={7} />
          <RatioCard label="Margen Neto" value={netMargin} unit="%" ratioKey="netMargin" moduleLink={7} />
          <RatioCard label="ROE (Retorno sobre Patrimonio)" value={roe} unit="%" ratioKey="roe" moduleLink={7} />
          <RatioCard label="ROA (Retorno sobre Activos)" value={roa} unit="%" ratioKey="roa" moduleLink={7} />
        </div>
      </div>

      {/* Endeudamiento */}
      <div>
        <SectionTitle>Endeudamiento</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <RatioCard label="Deuda / Patrimonio" value={debtToEquity} unit="x" ratioKey="debtToEquity" moduleLink={8} />
          <RatioCard label="Deuda Neta / EBITDA" value={netDebtEBITDA} unit="x" ratioKey="netDebtEBITDA" moduleLink={8} />
          <RatioCard label="Cobertura de Intereses" value={interestCoverage} unit="x" ratioKey="interestCoverage" moduleLink={8} />
        </div>
      </div>

      {/* Liquidez */}
      <div>
        <SectionTitle>Liquidez</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <RatioCard label="Razón Corriente" value={currentRatio} unit="x" ratioKey="currentRatio" moduleLink={8} />
          <RatioCard label="Prueba Ácida (Quick Ratio)" value={quickRatio} unit="x" ratioKey="quickRatio" moduleLink={8} />
        </div>
      </div>
    </div>
  );
}

export function calcAllRatios(data) {
  if (!data) return {};
  const eps = calcEPS(data.netIncome, data.shares);
  const bvps = calcBVPS(data.equity, data.shares);
  const marketCap = calcMarketCap(data.price, data.shares);
  return {
    eps,
    bvps,
    marketCap,
    pe: calcPE(data.price, eps),
    pb: calcPB(data.price, bvps),
    ps: calcPS(data.price, data.revenue != null && data.shares ? data.revenue / data.shares : null),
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
