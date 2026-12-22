'use client';

import React, { useMemo, useState } from 'react';
import { Calculator, MessageSquare, RotateCcw } from 'lucide-react';
import {
  MAHARASHTRA_STAMP_DUTY,
  MaharashtraCityKey,
  calculateHomePurchaseCost,
  formatCompactINR,
  formatIndianCurrency,
  inferCityKey,
  inferIsReadyToMove,
} from '@/lib/calculators';
import { getWhatsAppLink } from '@/lib/config';

interface CostCalculatorProps {
  initialPrice?: number;
  initialCity?: string;
  initialAvailability?: string;
  propertyTitle?: string;
  compact?: boolean;
  id?: string;
}

export default function CostCalculator({
  initialPrice = 6500000,
  initialCity,
  initialAvailability,
  propertyTitle,
  compact = false,
  id = 'emi-calculator',
}: CostCalculatorProps) {
  const defaultCity = inferCityKey(initialCity);
  const defaultReady = initialAvailability ? inferIsReadyToMove(initialAvailability) : false;

  const [propertyPrice, setPropertyPrice] = useState<number>(
    Math.min(12000000, Math.max(3500000, initialPrice))
  );
  const [cityKey, setCityKey] = useState<MaharashtraCityKey>(defaultCity);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [annualInterestRate, setAnnualInterestRate] = useState<number>(8.65);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [isFemaleBuyer, setIsFemaleBuyer] = useState<boolean>(false);
  const [isReadyToMove, setIsReadyToMove] = useState<boolean>(defaultReady);

  const result = useMemo(
    () =>
      calculateHomePurchaseCost({
        propertyPrice,
        downPaymentPct,
        annualInterestRate,
        tenureYears,
        cityKey,
        isFemaleBuyer,
        isReadyToMove,
      }),
    [propertyPrice, downPaymentPct, annualInterestRate, tenureYears, cityKey, isFemaleBuyer, isReadyToMove]
  );

  const totalOutflow = result.totalLoanPayable + result.downPaymentAmount + result.taxesAndFeesTotal;
  const principalPct = totalOutflow > 0 ? Math.round((propertyPrice / totalOutflow) * 100) : 60;
  const interestPct = totalOutflow > 0 ? Math.round((result.totalInterest / totalOutflow) * 100) : 30;
  const taxesPct = Math.max(1, 100 - principalPct - interestPct);

  const cityInfo = MAHARASHTRA_STAMP_DUTY[cityKey];

  const handleReset = () => {
    setPropertyPrice(Math.min(12000000, Math.max(3500000, initialPrice)));
    setCityKey(defaultCity);
    setDownPaymentPct(20);
    setAnnualInterestRate(8.65);
    setTenureYears(20);
    setIsFemaleBuyer(false);
    setIsReadyToMove(defaultReady);
  };

  const whatsappCostSheetHref = getWhatsAppLink(
    `Hello Signature Aura, please share the official cost sheet${
      propertyTitle ? ` for ${propertyTitle}` : ''
    }.\n\nMy Estimate:\n- Home Price: ${formatCompactINR(propertyPrice)}\n- City: ${
      cityInfo.shortLabel
    }\n- Down Payment (${downPaymentPct}%): ${formatCompactINR(
      result.downPaymentAmount
    )}\n- Monthly EMI (${annualInterestRate}%, ${tenureYears} yrs): ${formatIndianCurrency(
      result.monthlyEmi
    )}/mo\n- Stamp Duty (${result.stampDutyRate}%): ${formatIndianCurrency(
      result.stampDutyAmount
    )}\n- Registration + GST (${result.gstRate}%): ${formatIndianCurrency(
      result.registrationFee + result.gstAmount
    )}\n- Estimated All-Inclusive Cost: ${formatCompactINR(result.allInclusiveCost)}`
  );

  return (
    <section
      id={id}
      className={`bg-white border border-[#E2DCCB] rounded-2xl shadow-xs scroll-mt-28 ${
        compact ? 'p-5 sm:p-6' : 'p-5 sm:p-8'
      }`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-[#E2DCCB]">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#706028] uppercase">
            <Calculator className="w-4 h-4 text-[#C9A44C]" />
            <span>Home Loan & Maharashtra Cost Planner</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#302D22] mt-1">
            EMI, Stamp Duty & Cost Breakdown
          </h2>
          <p className="text-xs sm:text-sm text-[#777263] mt-1 font-light leading-relaxed">
            {propertyTitle
              ? `Estimate your monthly EMI and all-inclusive registration cost for ${propertyTitle}.`
              : 'Calculate realistic monthly EMI, Maharashtra stamp duty, registration cap, and GST for 2 & 3 BHK homes.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="self-start inline-flex items-center gap-1.5 text-xs font-medium text-[#777263] hover:text-[#302D22] px-3 py-2 rounded-lg border border-[#E2DCCB] hover:border-[#C9A44C] transition-colors min-h-[40px] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-5">
          {/* City Selector */}
          <div>
            <label className="block text-xs font-semibold text-[#302D22] mb-2">
              Location (Stamp Duty Rate)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(Object.keys(MAHARASHTRA_STAMP_DUTY) as MaharashtraCityKey[]).map((key) => {
                const cfg = MAHARASHTRA_STAMP_DUTY[key];
                const active = cityKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCityKey(key)}
                    className={`px-3 py-2.5 rounded-xl border text-left transition-all min-h-[44px] ${
                      active
                        ? 'bg-[#292719] text-[#FAF9F4] border-[#292719]'
                        : 'bg-[#FAF9F4] text-[#302D22] border-[#E2DCCB] hover:border-[#C9A44C]'
                    }`}
                  >
                    <span className="block text-xs font-semibold truncate">{cfg.shortLabel}</span>
                    <span
                      className={`block text-[11px] tabular-nums ${
                        active ? 'text-[#E5D18A]' : 'text-[#777263]'
                      }`}
                    >
                      {isFemaleBuyer ? cfg.femaleRate : cfg.maleRate}% stamp duty
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#777263] mt-1.5">{cityInfo.note}</p>
          </div>

          {/* Property Price */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={`${id}-price`} className="text-xs font-semibold text-[#302D22]">
                Agreement Value
              </label>
              <span className="font-serif text-lg text-[#302D22] tabular-nums">
                {formatCompactINR(propertyPrice)}
              </span>
            </div>
            <input
              id={`${id}-price`}
              type="range"
              min={3500000}
              max={12000000}
              step={100000}
              value={propertyPrice}
              onChange={(e) => setPropertyPrice(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-[#E2DCCB] accent-[#706028]"
            />
            <div className="flex justify-between text-[11px] text-[#777263] tabular-nums">
              <span>₹ 35L</span>
              <span>₹ 65L</span>
              <span>₹ 85L</span>
              <span>₹ 1.2 Cr</span>
            </div>
          </div>

          {/* Sliders Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-1">
                <label htmlFor={`${id}-down`} className="text-xs font-medium text-[#302D22]">
                  Down Payment
                </label>
                <span className="text-xs font-semibold text-[#706028] tabular-nums">
                  {downPaymentPct}%
                </span>
              </div>
              <input
                id={`${id}-down`}
                type="range"
                min={10}
                max={50}
                step={5}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-[#E2DCCB] accent-[#706028]"
              />
              <span className="block text-[11px] text-[#777263] tabular-nums">
                {formatCompactINR(result.downPaymentAmount)}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-1">
                <label htmlFor={`${id}-rate`} className="text-xs font-medium text-[#302D22]">
                  Interest Rate
                </label>
                <span className="text-xs font-semibold text-[#706028] tabular-nums">
                  {annualInterestRate.toFixed(2)}%
                </span>
              </div>
              <input
                id={`${id}-rate`}
                type="range"
                min={7.5}
                max={11.5}
                step={0.05}
                value={annualInterestRate}
                onChange={(e) => setAnnualInterestRate(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-[#E2DCCB] accent-[#706028]"
              />
              <span className="block text-[11px] text-[#777263]">p.a. floating</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-1">
                <label htmlFor={`${id}-tenure`} className="text-xs font-medium text-[#302D22]">
                  Loan Tenure
                </label>
                <span className="text-xs font-semibold text-[#706028] tabular-nums">
                  {tenureYears} yrs
                </span>
              </div>
              <input
                id={`${id}-tenure`}
                type="range"
                min={5}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-[#E2DCCB] accent-[#706028]"
              />
              <span className="block text-[11px] text-[#777263] tabular-nums">
                {tenureYears * 12} monthly EMIs
              </span>
            </div>
          </div>

          {/* Buyer & Possession Status Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setIsFemaleBuyer((prev) => !prev)}
              aria-pressed={isFemaleBuyer}
              className={`flex items-center justify-between gap-2 px-4 py-3 rounded-xl border text-left transition-all min-h-[48px] ${
                isFemaleBuyer
                  ? 'bg-[#F1EDE2] border-[#C9A44C] text-[#292719]'
                  : 'bg-[#FAF9F4] border-[#E2DCCB] text-[#302D22] hover:border-[#C9A44C]'
              }`}
            >
              <div>
                <span className="block text-xs font-semibold">Woman Co-Owner</span>
                <span className="block text-[11px] text-[#777263]">1% stamp duty concession</span>
              </div>
              <span
                className={`w-10 h-6 rounded-full transition-colors flex items-center px-0.5 shrink-0 ${
                  isFemaleBuyer ? 'bg-[#706028] justify-end' : 'bg-stone-300 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsReadyToMove((prev) => !prev)}
              aria-pressed={isReadyToMove}
              className={`flex items-center justify-between gap-2 px-4 py-3 rounded-xl border text-left transition-all min-h-[48px] ${
                isReadyToMove
                  ? 'bg-[#F1EDE2] border-[#C9A44C] text-[#292719]'
                  : 'bg-[#FAF9F4] border-[#E2DCCB] text-[#302D22] hover:border-[#C9A44C]'
              }`}
            >
              <div>
                <span className="block text-xs font-semibold">Ready to Move (OC)</span>
                <span className="block text-[11px] text-[#777263]">
                  {isReadyToMove ? '0% GST applicable' : `${result.gstRate}% GST under-construction`}
                </span>
              </div>
              <span
                className={`w-10 h-6 rounded-full transition-colors flex items-center px-0.5 shrink-0 ${
                  isReadyToMove ? 'bg-[#706028] justify-end' : 'bg-stone-300 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
              </span>
            </button>
          </div>
        </div>

        {/* Summary Column */}
        <div className="lg:col-span-5 bg-[#292719] text-[#FAF9F4] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-[#E5D18A] font-medium block">
              Estimated Monthly EMI
            </span>
            <p className="font-serif text-3xl sm:text-4xl text-white mt-1 tabular-nums">
              {formatIndianCurrency(result.monthlyEmi)}
              <span className="text-sm font-sans font-light text-stone-300 ml-1">/ mo</span>
            </p>
            <p className="text-xs text-stone-300 mt-1 tabular-nums">
              Loan Amount: {formatCompactINR(result.loanAmount)} ({100 - downPaymentPct}%)
            </p>

            {/* Stacked Composition Bar */}
            <div className="mt-4 space-y-2">
              <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-[#413D28]">
                <div style={{ width: `${principalPct}%` }} className="bg-[#C9A44C]" />
                <div style={{ width: `${interestPct}%` }} className="bg-[#E5D18A]/55" />
                <div style={{ width: `${taxesPct}%` }} className="bg-[#FAF9F4]/85" />
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-stone-300">
                <span>Home Price {principalPct}%</span>
                <span aria-hidden="true">·</span>
                <span>Interest {interestPct}%</span>
                <span aria-hidden="true">·</span>
                <span>Govt. Costs {taxesPct}%</span>
              </div>
            </div>

            {/* Detailed Line Items */}
            <dl className="mt-5 pt-4 border-t border-[#413D28] space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-300">Stamp Duty ({result.stampDutyRate}%)</dt>
                <dd className="font-medium text-white tabular-nums">
                  {formatIndianCurrency(result.stampDutyAmount)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-300">Registration Fee (capped)</dt>
                <dd className="font-medium text-white tabular-nums">
                  {formatIndianCurrency(result.registrationFee)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-300">GST ({result.gstRate}%)</dt>
                <dd className="font-medium text-white tabular-nums">
                  {result.gstAmount === 0 ? '₹ 0 (Nil)' : formatIndianCurrency(result.gstAmount)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#413D28]">
                <dt className="text-[#E5D18A] font-medium">Upfront Cash Needed</dt>
                <dd className="font-semibold text-[#E5D18A] tabular-nums">
                  {formatCompactINR(result.upfrontCashRequired)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-200 font-semibold">All-Inclusive Home Cost</dt>
                <dd className="font-serif text-lg text-white tabular-nums">
                  {formatCompactINR(result.allInclusiveCost)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] text-stone-400">
                <dt>Total Interest ({tenureYears} yrs)</dt>
                <dd className="tabular-nums">{formatCompactINR(result.totalInterest)}</dd>
              </div>
            </dl>
          </div>

          <a
            href={whatsappCostSheetHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#C9A44C] hover:bg-[#E5D18A] text-[#292719] text-xs font-semibold uppercase tracking-wider px-4 py-3 rounded-xl transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Get Official Cost Sheet on WhatsApp</span>
          </a>
        </div>
      </div>

      <p className="mt-4 text-[11px] text-[#777263] leading-relaxed">
        Estimates are indicative and exclude society maintenance deposit, legal/floor-rise charges, and lender processing fees. Consult our advisory desk for the unit-specific MahaRERA cost sheet.
      </p>
    </section>
  );
}
