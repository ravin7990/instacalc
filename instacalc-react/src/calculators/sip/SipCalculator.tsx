import { useEffect, useMemo, useRef, useState } from "react";
import type { SeoRecord } from "@/data/seo";
import { Layout } from "@/components/layout/Layout";
import { CalculatorHero } from "@/components/layout/CalculatorHero";
import { CalculatorShell, ResultList } from "@/components/calculator/CalculatorShell";
import { Field, type FieldSpec } from "@/components/calculator/CalculatorField";
import { FaqAccordion } from "@/components/calculator/FaqAccordion";
import { ProjectionTable } from "@/components/calculator/ProjectionTable";
import { SeoHead, extractFaq } from "@/components/seo/SeoHead";
import { calculateSip, requiredMonthlySip } from "@/engines/sip";
import { formatCompact, formatCurrency, formatWithUnits, symbol, money as moneyFormat } from "@/lib/currency";
import { useCurrency } from "@/app/CurrencyContext";
import { sipCopy } from "@/i18n/calculator-copy";
import { JaSipArticle } from "@/components/articles/ja/JaSipArticle";
import { RuCompoundArticle } from "@/components/articles/ru/RuCompoundArticle";
import { InSipArticle } from "@/components/articles/in/InSipArticle";
import { EsSipArticle } from "@/components/articles/es/EsFinanceArticles";
import { SipBreakdownChart, SipGrowthChart } from "@/components/calculator/SipCharts";
import { readUrlParams, syncUrlState } from "@/lib/urlState";


export default function SipCalculator({ seo }: { seo: SeoRecord }) {
  const { symbol: activeSym } = useCurrency();
  const c = sipCopy(seo.locale);
  const prefix = activeSym;
  const isEs = seo.locale === "es";

  const [monthly, setMonthly] = useState(isEs ? 300 : 25000);
  const [rate, setRate] = useState(isEs ? 8 : 12);
  const [years, setYears] = useState(isEs ? 15 : 10);
  const [stepUp, setStepUp] = useState(0);
  const [inflation, setInflation] = useState(0);
  const [advanced, setAdvanced] = useState(false);
  const [goalTarget, setGoalTarget] = useState(isEs ? 250_000 : 10_000_000);
  const [goalYears, setGoalYears] = useState(15);

  const defaults = useMemo(
    () => ({ monthly: isEs ? 300 : 25000, rate: isEs ? 8 : 12, years: isEs ? 15 : 10, stepUp: 0, inflation: 0 }),
    [isEs],
  );

  const initialHydrated = useRef(false);

  useEffect(() => {
    if (initialHydrated.current) return;
    initialHydrated.current = true;
    const p = readUrlParams(defaults);
    if (p.monthly !== undefined) setMonthly(p.monthly);
    if (p.rate !== undefined) setRate(p.rate);
    if (p.years !== undefined) setYears(p.years);
    if (p.stepUp !== undefined) setStepUp(p.stepUp);
    if (p.inflation !== undefined) setInflation(p.inflation);
  }, [defaults]);

  useEffect(() => {
    if (!initialHydrated.current) return;
    const timer = setTimeout(() => {
      syncUrlState({ monthly, rate, years, stepUp, inflation }, defaults);
    }, 200);
    return () => clearTimeout(timer);
  }, [monthly, rate, years, stepUp, inflation, defaults]);

  const result = useMemo(
    () => calculateSip({ monthly, annualRate: rate, years, stepUpPercent: stepUp, inflationPercent: inflation }),
    [monthly, rate, years, stepUp, inflation],
  );
  const required = useMemo(() => requiredMonthlySip(goalTarget, rate, goalYears), [goalTarget, rate, goalYears]);

  const money = (n: number) => moneyFormat(seo.locale, n);

  const setters: Record<string, (v: number) => void> = {
    monthly: setMonthly,
    rate: setRate,
    years: setYears,
    stepUp: setStepUp,
    inflation: setInflation,
  };

  const coreFields: FieldSpec[] = [
    {
      key: "monthly",
      label: c.monthly,
      value: monthly,
      min: isEs ? 50 : 500,
      max: 500000,
      step: isEs ? 50 : 500,
      slider: { min: isEs ? 50 : 500, max: isEs ? 5000 : 200000, step: isEs ? 50 : 500 },
      prefix,
      chips: isEs
        ? [100, 300, 500, 1000, 2000].map((v) => ({ label: `${v} €`, value: v }))
        : seo.locale === "ja"
        ? [1000, 5000, 10000, 25000, 50000].map((v) => ({
            label: v >= 10000 ? `${v / 10000}万円` : `${v / 1000}千円`,
            value: v,
          }))
        : seo.locale === "ru"
        ? [1000, 5000, 10000, 25000, 50000].map((v) => ({
            label: `${v / 1000} тыс. ₽`,
            value: v,
          }))
        : [1000, 5000, 10000, 25000, 50000].map((v) => ({ label: `${prefix}${v / 1000}K`, value: v })),
    },
    {
      key: "rate",
      label: c.rate,
      value: rate,
      min: 1,
      max: 30,
      step: 0.5,
      suffix: c.rateSuffix,
      chips: [6, 8, 10, 12, 14].map((v) => ({ label: `${v}%`, value: v })),
    },
    {
      key: "years",
      label: c.years,
      value: years,
      min: 1,
      max: 40,
      step: 1,
      slider: { min: 1, max: 30, step: 1 },
      suffix: c.yearsSuffix,
      chips: [5, 10, 15, 20, 30].map((v) => ({ label: `${v}`, value: v })),
    },
  ];

  const advancedFields: FieldSpec[] = [
    {
      key: "stepUp",
      label: c.stepUp,
      value: stepUp,
      min: 0,
      max: 25,
      step: 1,
      suffix: "%",
      chips: [0, 5, 10, 15].map((v) => ({ label: `${v}%`, value: v })),
    },
    { key: "inflation", label: c.inflation, value: inflation, min: 0, max: 15, step: 0.5, suffix: "%" },
  ];

  const faq = extractFaq(seo);

  return (
    <>
      <SeoHead seo={seo} appCategory="FinanceApplication" />
      <Layout locale={seo.locale}>
        <CalculatorHero seo={seo} eyebrow={c.advanced} points={[c.corpus, c.returns, c.realCorpus, c.goal]} />

        <CalculatorShell
          locale={seo.locale}
          id="sip-planner"
          title={c.corpus}
          path={seo.path}
          advanced={advanced}
          onToggleAdvanced={() => setAdvanced((v) => !v)}
          summary={{ label: c.corpus, value: formatCompact(seo.locale, result.corpus) }}
          inputs={
            <>
              {coreFields.map((spec) => (
                <Field key={spec.key} spec={spec} onChange={setters[spec.key]} />
              ))}
              {advanced ? (
                <>
                  {advancedFields.map((spec) => (
                    <Field key={spec.key} spec={spec} onChange={setters[spec.key]} />
                  ))}
                  <GoalPlanner
                    prefix={prefix}
                    locale={seo.locale}
                    target={goalTarget}
                    years={goalYears}
                    required={required}
                    onTarget={setGoalTarget}
                    onYears={setGoalYears}
                  />
                </>
              ) : null}
            </>
          }
          results={
            <>
              <ResultList
                // "corpus" is the headline and is not repeated as a tile.
                items={[
                  { label: c.invested, value: money(result.totalInvested) },
                  { label: c.returns, value: money(result.estimatedReturns) },
                  ...(advanced
                    ? [
                        { label: c.realCorpus, value: money(result.inflationAdjustedCorpus) },
                        { label: c.realReturns, value: money(result.realReturns) },
                      ]
                    : []),
                ]}
              />
              <SipBreakdownChart
                invested={result.totalInvested}
                returns={result.estimatedReturns}
                locale={seo.locale}
              />
            </>
          }
        >
          <SipGrowthChart rows={result.rows} locale={seo.locale} />
          <ProjectionTable
            caption={c.progress}
            head={["#", c.invested, c.corpus, c.returns]}
            rows={result.rows.map((r) => [
              String(r.year),
              formatCurrency(seo.locale, r.contributed),
              formatCurrency(seo.locale, r.balance),
              formatCurrency(seo.locale, r.interest),
            ])}
          />
        </CalculatorShell>

        {seo.locale === "ja" && <JaSipArticle />}
        {seo.locale === "ru" && <RuCompoundArticle />}
        {seo.locale === "es" && <EsSipArticle />}
        {seo.locale === "en" && <InSipArticle />}
        <FaqAccordion locale={seo.locale} items={faq} />
      </Layout>

    </>
  );
}

/** Advanced-only block: solve for the SIP required to hit a target corpus. */
function GoalPlanner({
  prefix,
  locale,
  target,
  years,
  required,
  onTarget,
  onYears,
}: {
  prefix: string;
  locale: SeoRecord["locale"];
  target: number;
  years: number;
  required: number;
  onTarget: (v: number) => void;
  onYears: (v: number) => void;
}) {
  const c = sipCopy(locale);
  const isEs = locale === "es";
  return (
    <>
      <Field
        spec={{
          key: "goalTarget",
          label: c.goalTarget,
          value: target,
          min: isEs ? 10000 : 100000,
          max: 1000000000,
          step: isEs ? 10000 : 100000,
          prefix,
        }}
        onChange={onTarget}
      />
      <Field
        spec={{ key: "goalYears", label: c.goalYears, value: years, min: 1, max: 40, step: 1, suffix: c.yearsSuffix }}
        onChange={onYears}
      />
      <p className="field-result">
        {c.requiredSip}: <strong>{formatCurrency(locale, required)}</strong>
      </p>
    </>
  );
}
