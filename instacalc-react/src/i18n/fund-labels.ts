import type { Locale } from "@/config/site";

/** Labels for the mutual fund return calculator. */
export interface FundCopy {
  eyebrow: string;
  initialInvestment: string;
  monthlyTopup: string;
  returnRate: string;
  years: string;
  stepUp: string;
  expenseRatio: string;
  inflation: string;
  exitLoad: string;
  ltcgRate: string;
  ltcgExemption: string;
  netRedemption: string;
  grossCorpus: string;
  totalInvested: string;
  estimatedReturns: string;
  expenseDrag: string;
  exitLoadAmount: string;
  taxAmount: string;
  realTerms: string;
  effectiveCagr: string;
  cumulativeSwp: string;
  targetCorpus: string;
  requiredInitial: string;
  scenario: string;
  conservative: string;
  base: string;
  aggressive: string;
  swpStartYear: string;
  swpMonthly: string;
  yearsTable: string;
  year: string;
}

const en: FundCopy = {
  eyebrow: "Mutual Fund Planning",
  initialInvestment: "Initial Investment",
  monthlyTopup: "Monthly Top-Up",
  returnRate: "Expected Return (CAGR)",
  years: "Investment Period",
  stepUp: "Annual Step-Up",
  expenseRatio: "Expense Ratio",
  inflation: "Expected Inflation",
  exitLoad: "Exit Load",
  ltcgRate: "LTCG Tax Rate",
  ltcgExemption: "LTCG Exemption",
  netRedemption: "Net Value on Redemption",
  grossCorpus: "Gross Corpus",
  totalInvested: "Total Invested",
  estimatedReturns: "Estimated Returns",
  expenseDrag: "Expense Drag",
  exitLoadAmount: "Exit Load Charged",
  taxAmount: "Tax Paid",
  realTerms: "Value in Today's Money",
  effectiveCagr: "Effective CAGR",
  cumulativeSwp: "Total Withdrawn (SWP)",
  targetCorpus: "Target Corpus",
  requiredInitial: "Lump Sum Needed",
  scenario: "Risk Scenario",
  conservative: "Conservative",
  base: "Base Case",
  aggressive: "Aggressive",
  swpStartYear: "SWP Start Year",
  swpMonthly: "Monthly Withdrawal (SWP)",
  yearsTable: "Year-wise Growth",
  year: "Year",
};

const ru: FundCopy = {
  eyebrow: "Инвестиции и паевые фонды",
  initialInvestment: "Начальные инвестиции",
  monthlyTopup: "Ежемесячное пополнение",
  returnRate: "Ожидаемая доходность (CAGR)",
  years: "Срок инвестирования",
  stepUp: "Ежегодная индексация взноса",
  expenseRatio: "Комиссия фонда (TER)",
  inflation: "Ожидаемая инфляция",
  exitLoad: "Комиссия за досрочный вывод",
  ltcgRate: "Ставка налога на доход (НДФЛ)",
  ltcgExemption: "Необлагаемый лимит дохода",
  netRedemption: "Сумма на руки (после налогов)",
  grossCorpus: "Итоговый капитал",
  totalInvested: "Всего инвестировано",
  estimatedReturns: "Инвестиционный доход",
  expenseDrag: "Потери на комиссиях",
  exitLoadAmount: "Удержанная комиссия за выход",
  taxAmount: "Уплаченный налог",
  realTerms: "Сумма в сегодняшних ценах",
  effectiveCagr: "Фактический CAGR (чистыми)",
  cumulativeSwp: "Всего выведено (SWP)",
  targetCorpus: "Целевой капитал",
  requiredInitial: "Необходимый начальный взнос",
  scenario: "Сценарий риска",
  conservative: "Консервативный",
  base: "Базовый",
  aggressive: "Агрессивный",
  swpStartYear: "Год начала выплат (SWP)",
  swpMonthly: "Ежемесячная выплата (SWP)",
  yearsTable: "Погодовая динамика роста",
  year: "Год",
};

const es: FundCopy = {
  eyebrow: "Fondos de inversión y ETFs",
  initialInvestment: "Inversión inicial",
  monthlyTopup: "Aportación mensual",
  returnRate: "Rentabilidad esperada (CAGR)",
  years: "Plazo de inversión",
  stepUp: "Incremento anual de aportación",
  expenseRatio: "Comisión anual del fondo (TER)",
  inflation: "Inflación esperada",
  exitLoad: "Comisión de reembolso",
  ltcgRate: "Impuesto sobre plusvalías",
  ltcgExemption: "Mínimo exento de plusvalías",
  netRedemption: "Valor neto al reembolso",
  grossCorpus: "Capital bruto acumulado",
  totalInvested: "Total invertido",
  estimatedReturns: "Rendimientos estimados",
  expenseDrag: "Impacto de comisiones",
  exitLoadAmount: "Comisión de salida aplicada",
  taxAmount: "Impuestos estimados",
  realTerms: "Valor en poder adquisitivo actual",
  effectiveCagr: "CAGR efectivo neto",
  cumulativeSwp: "Total retirado (SWP)",
  targetCorpus: "Capital objetivo",
  requiredInitial: "Capital inicial necesario",
  scenario: "Escenario de riesgo",
  conservative: "Conservador",
  base: "Escenario base",
  aggressive: "Dinámico / Agresivo",
  swpStartYear: "Año de inicio de retiros",
  swpMonthly: "Retiro mensual programado",
  yearsTable: "Evolución año por año",
  year: "Año",
};

// No Arabic fund page exists yet; the type requires a key, so English stands in.
const ALL: Record<Locale, FundCopy> = { en, us: en, ja: en, ru, ko: en, es, ar: en };

export function fundCopy(locale: Locale): FundCopy {
  return ALL[locale] ?? en;
}