/**
 * Financial ratio and valuation calculation utilities.
 * All functions return null when inputs are invalid or would produce
 * a meaningless result (division by zero, negative denominator, etc.).
 */

export function calcPE(price, eps) {
  if (eps == null || eps <= 0) return null;
  if (price == null) return null;
  return price / eps;
}

export function calcPB(price, bookValuePerShare) {
  if (bookValuePerShare == null || bookValuePerShare === 0) return null;
  if (price == null) return null;
  return price / bookValuePerShare;
}

export function calcPS(price, revenuePerShare) {
  if (revenuePerShare == null || revenuePerShare === 0) return null;
  if (price == null) return null;
  return price / revenuePerShare;
}

export function calcEVEBITDA(marketCap, totalDebt, cash, ebitda) {
  if (ebitda == null || ebitda === 0) return null;
  if (marketCap == null || totalDebt == null || cash == null) return null;
  const ev = marketCap + totalDebt - cash;
  return ev / ebitda;
}

export function calcPEG(pe, growthRate) {
  if (growthRate == null || growthRate <= 0) return null;
  if (pe == null) return null;
  return pe / growthRate;
}

export function calcGrossMargin(revenue, cogs) {
  if (revenue == null || revenue === 0) return null;
  if (cogs == null) return null;
  return ((revenue - cogs) / revenue) * 100;
}

export function calcOperatingMargin(operatingIncome, revenue) {
  if (revenue == null || revenue === 0) return null;
  if (operatingIncome == null) return null;
  return (operatingIncome / revenue) * 100;
}

export function calcNetMargin(netIncome, revenue) {
  if (revenue == null || revenue === 0) return null;
  if (netIncome == null) return null;
  return (netIncome / revenue) * 100;
}

export function calcROE(netIncome, equity) {
  if (equity == null || equity === 0) return null;
  if (netIncome == null) return null;
  return (netIncome / equity) * 100;
}

export function calcROA(netIncome, totalAssets) {
  if (totalAssets == null || totalAssets === 0) return null;
  if (netIncome == null) return null;
  return (netIncome / totalAssets) * 100;
}

export function calcFreeCashFlow(operatingCF, capex) {
  if (operatingCF == null || capex == null) return null;
  return operatingCF - capex;
}

export function calcDebtToEquity(totalDebt, equity) {
  if (equity == null || equity === 0) return null;
  if (totalDebt == null) return null;
  return totalDebt / equity;
}

export function calcNetDebtEBITDA(totalDebt, cash, ebitda) {
  if (ebitda == null || ebitda === 0) return null;
  if (totalDebt == null || cash == null) return null;
  return (totalDebt - cash) / ebitda;
}

export function calcInterestCoverage(ebit, interestExpense) {
  if (interestExpense == null || interestExpense === 0) return null;
  if (ebit == null) return null;
  return ebit / interestExpense;
}

export function calcCurrentRatio(currentAssets, currentLiabilities) {
  if (currentLiabilities == null || currentLiabilities === 0) return null;
  if (currentAssets == null) return null;
  return currentAssets / currentLiabilities;
}

export function calcQuickRatio(currentAssets, inventory, currentLiabilities) {
  if (currentLiabilities == null || currentLiabilities === 0) return null;
  if (currentAssets == null || inventory == null) return null;
  return (currentAssets - inventory) / currentLiabilities;
}

export function calcEPS(netIncome, shares) {
  if (shares == null || shares === 0) return null;
  if (netIncome == null) return null;
  return netIncome / shares;
}

export function calcBVPS(equity, shares) {
  if (shares == null || shares === 0) return null;
  if (equity == null) return null;
  return equity / shares;
}

export function calcMarketCap(price, shares) {
  if (price == null || shares == null) return null;
  return price * shares;
}

/**
 * Discounted Cash Flow (DCF) valuation.
 *
 * Projects free cash flow growing at growthRatePct% for `years` years,
 * discounts each year's FCF at discountRatePct%, then adds a terminal value
 * using the Gordon Growth Model: FCFn * (1 + tg) / (r - tg), discounted back.
 * Divides total present value by shares to get intrinsic value per share.
 *
 * @param {number} freeCashFlow       - Current (base) FCF
 * @param {number} growthRatePct      - Annual FCF growth rate (e.g. 10 for 10%)
 * @param {number} discountRatePct    - Discount / required rate of return (e.g. 10 for 10%)
 * @param {number} terminalGrowthPct  - Perpetual terminal growth rate (e.g. 3 for 3%)
 * @param {number} years              - Projection horizon in years
 * @param {number} shares             - Shares outstanding
 * @returns {number|null} Intrinsic value per share, or null if inputs are invalid
 */
export function calcDCF(
  freeCashFlow,
  growthRatePct,
  discountRatePct,
  terminalGrowthPct,
  years,
  shares
) {
  if (
    freeCashFlow == null ||
    growthRatePct == null ||
    discountRatePct == null ||
    terminalGrowthPct == null ||
    years == null ||
    shares == null
  ) {
    return null;
  }

  if (shares <= 0) return null;

  const r = discountRatePct / 100;
  const g = growthRatePct / 100;
  const tg = terminalGrowthPct / 100;

  // Terminal growth must be strictly less than discount rate
  if (r <= tg) return null;

  let presentValue = 0;
  let fcf = freeCashFlow;

  for (let t = 1; t <= years; t++) {
    fcf = fcf * (1 + g);
    presentValue += fcf / Math.pow(1 + r, t);
  }

  // Terminal value at end of projection period (Gordon Growth Model)
  const terminalFCF = fcf * (1 + tg);
  const terminalValue = terminalFCF / (r - tg);
  const terminalPV = terminalValue / Math.pow(1 + r, years);

  const totalPV = presentValue + terminalPV;

  return totalPV / shares;
}
