import { useMemo, useState } from "react";
import { CARS_CATALOG } from "../data/carsCatalog";
import type { CurrencyCode, MarketCountry } from "../types/automotive";
import { MARKETS, formatCurrencyAmount, formatRange } from "../utils/currency";

interface CostCalculatorSectionProps {
  country: MarketCountry;
  currency: CurrencyCode;
  onCountryChange: (c: MarketCountry) => void;
}

export function CostCalculatorSection({
  country,
  currency,
  onCountryChange,
}: CostCalculatorSectionProps) {
  const [selectedCarId, setSelectedCarId] = useState<string>(CARS_CATALOG[0].id);
  const [annualKm, setAnnualKm] = useState<number>(12000);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [interestRatePct, setInterestRatePct] = useState<number>(9.0);
  const [loanYears, setLoanYears] = useState<number>(5);

  const car = CARS_CATALOG.find((c) => c.id === selectedCarId) ?? CARS_CATALOG[0];
  const market = MARKETS[country];

  const calculations = useMemo(() => {
    const usdToRate =
      currency === "INR"
        ? 84.5
        : currency === "EUR"
          ? 0.92
          : currency === "GBP"
            ? 0.79
            : currency === "JPY"
              ? 152
              : currency === "AED"
                ? 3.67
                : 1;

    const basePriceLocal =
      currency === "INR" && car.costs.exShowroomINR
        ? car.costs.exShowroomINR
        : car.costs.msrpUSD * usdToRate;

    const effectiveTaxPct =
      car.fuelCategory === "Electric" && country === "India" ? 4 : market.roadTaxPct;
    const roadTaxLocal = basePriceLocal * (effectiveTaxPct / 100);
    const registrationAndHandling = currency === "INR" ? 18000 : 450 * usdToRate;
    const insuranceAnnualLocal = basePriceLocal * (market.insurancePct / 100);
    const accessoriesAndWarranty = basePriceLocal * 0.025;
    const onRoadEstimateLocal = basePriceLocal + roadTaxLocal + registrationAndHandling + insuranceAnnualLocal;

    let annualEnergyLocal = 0;
    if (car.fuelCategory === "Electric") {
      const kwhPerKm = 0.165;
      annualEnergyLocal = annualKm * kwhPerKm * market.electricityPerKwh;
    } else {
      let kmPerLitre = 13.5;
      if (car.fuelCategory === "Hybrid" && (car.engine.displacementCC ?? 2000) <= 2600) {
        kmPerLitre = 21.0;
      } else if (car.fuelCategory === "Diesel") {
        kmPerLitre = 15.0;
      } else if ((car.engine.displacementCC ?? 2000) >= 3500) {
        kmPerLitre = 7.0;
      }
      annualEnergyLocal = (annualKm / kmPerLitre) * market.fuelPricePerLitre;
    }

    const avgAnnualServicingLocal =
      currency === "INR"
        ? (car.costs.annualMaintenanceINR[0] + car.costs.annualMaintenanceINR[1]) / 2
        : ((car.costs.annualMaintenanceUSD[0] + car.costs.annualMaintenanceUSD[1]) / 2) * usdToRate;

    const tyresPerYearLocal =
      (currency === "INR" ? car.costs.tyreSetINR : car.costs.tyreSetUSD * usdToRate) / 4;

    const totalAnnualRunningLocal =
      annualEnergyLocal + insuranceAnnualLocal + avgAnnualServicingLocal + tyresPerYearLocal;

    const fiveYearRunningLocal = totalAnnualRunningLocal * 5;
    const threeYearResaleLocal = basePriceLocal * (car.costs.usedValue3YrPct / 100);

    const principal = onRoadEstimateLocal * (1 - downPaymentPct / 100);
    const monthlyRate = interestRatePct / 12 / 100;
    const months = loanYears * 12;
    const monthlyEmi =
      monthlyRate > 0
        ? (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1)
        : principal / months;
    const totalLoanInterest = monthlyEmi * months - principal;

    const formatLocal = (val: number) => {
      if (currency === "INR") {
        if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
        if (val >= 100000) return `₹${(val / 100000).toFixed(2)} Lakh`;
        return `₹${Math.round(val).toLocaleString("en-IN")}`;
      }
      if (currency === "JPY") return `¥${Math.round(val).toLocaleString("en-US")}`;
      if (currency === "AED") return `AED ${Math.round(val).toLocaleString("en-US")}`;
      const sym = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";
      return `${sym}${Math.round(val).toLocaleString("en-US")}`;
    };

    return {
      basePrice: formatLocal(basePriceLocal),
      effectiveTaxPct,
      roadTax: formatLocal(roadTaxLocal),
      registration: formatLocal(registrationAndHandling),
      insuranceAnnual: formatLocal(insuranceAnnualLocal),
      accessoriesAndWarranty: formatLocal(accessoriesAndWarranty),
      onRoadEstimate: formatLocal(onRoadEstimateLocal),
      annualEnergy: formatLocal(annualEnergyLocal),
      avgAnnualServicing: formatLocal(avgAnnualServicingLocal),
      tyresPerYear: formatLocal(tyresPerYearLocal),
      totalAnnualRunning: formatLocal(totalAnnualRunningLocal),
      fiveYearRunning: formatLocal(fiveYearRunningLocal),
      threeYearResale: formatLocal(threeYearResaleLocal),
      monthlyEmi: formatLocal(monthlyEmi),
      totalLoanInterest: formatLocal(totalLoanInterest),
    };
  }, [car, country, currency, market, annualKm, downPaymentPct, interestRatePct, loanYears]);

  return (
    <section id="costs" className="py-16 border-b border-[#6366F1]/20 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#38BDF8]">03. Complete Car &amp; Ownership Cost Matrix</div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance">
              Purchase, Engine Repair, Running &amp; Financing Breakdown
            </h2>
            <p className="text-[#C4C4D4] text-sm md:text-base leading-relaxed">
              Verified manufacturer base prices are separated explicitly from regional tax, fuel/charging, servicing, engine replacement, and EMI estimates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-medium text-[#C4C4D4] flex flex-col gap-1">
              <span>Select Vehicle</span>
              <select
                value={selectedCarId}
                onChange={(e) => setSelectedCarId(e.target.value)}
                className="px-3 py-2 text-sm bg-[#15102E] border border-[#6366F1]/40 rounded-lg text-white font-medium focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40"
              >
                {CARS_CATALOG.map((c) => (
                  <option key={c.id} value={c.id} className="bg-[#15102E] text-white">
                    {c.brand} {c.model}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs font-medium text-[#C4C4D4] flex flex-col gap-1">
              <span>Country &amp; Currency</span>
              <select
                value={country}
                onChange={(e) => onCountryChange(e.target.value as MarketCountry)}
                className="px-3 py-2 text-sm bg-[#15102E] border border-[#6366F1]/40 rounded-lg text-white font-medium focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40"
              >
                {(Object.keys(MARKETS) as MarketCountry[]).map((c) => (
                  <option key={c} value={c} className="bg-[#15102E] text-white">
                    {c} ({MARKETS[c].currency})
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 bg-[#15102E] border border-[#6366F1]/30 rounded-xl p-5">
          <label className="space-y-2 text-xs">
            <div className="flex justify-between font-medium text-[#C4C4D4]">
              <span>Annual Distance</span>
              <span className="font-mono tabular-nums text-[#38BDF8] font-semibold">{annualKm.toLocaleString()} km/yr</span>
            </div>
            <input
              type="range"
              min={5000}
              max={30000}
              step={1000}
              value={annualKm}
              onChange={(e) => setAnnualKm(Number(e.target.value))}
              className="w-full accent-[#38BDF8] cursor-pointer"
            />
          </label>

          <label className="space-y-2 text-xs">
            <div className="flex justify-between font-medium text-[#C4C4D4]">
              <span>Down Payment</span>
              <span className="font-mono tabular-nums text-[#38BDF8] font-semibold">{downPaymentPct}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              step={5}
              value={downPaymentPct}
              onChange={(e) => setDownPaymentPct(Number(e.target.value))}
              className="w-full accent-[#38BDF8] cursor-pointer"
            />
          </label>

          <label className="space-y-2 text-xs">
            <div className="flex justify-between font-medium text-[#C4C4D4]">
              <span>Loan Interest (APR)</span>
              <span className="font-mono tabular-nums text-[#38BDF8] font-semibold">{interestRatePct.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={15}
              step={0.5}
              value={interestRatePct}
              onChange={(e) => setInterestRatePct(Number(e.target.value))}
              className="w-full accent-[#38BDF8] cursor-pointer"
            />
          </label>

          <label className="space-y-2 text-xs">
            <div className="flex justify-between font-medium text-[#C4C4D4]">
              <span>Loan Tenure</span>
              <span className="font-mono tabular-nums text-[#38BDF8] font-semibold">{loanYears} Years</span>
            </div>
            <input
              type="range"
              min={2}
              max={7}
              step={1}
              value={loanYears}
              onChange={(e) => setLoanYears(Number(e.target.value))}
              className="w-full accent-[#38BDF8] cursor-pointer"
            />
          </label>
        </div>

        {/* 4 Cost Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* A. Vehicle Costs */}
          <div className="bg-indigo-card border border-[#6366F1]/30 hover:border-[#6366F1]/60 rounded-xl p-6 space-y-4 transition-colors">
            <div className="flex items-center justify-between border-b border-[#6366F1]/20 pb-3">
              <h3 className="font-display text-lg font-bold text-white">
                A. Vehicle Purchase &amp; Resale Costs
              </h3>
              <span className="text-xs text-[#C4C4D4]">{country} · {currency}</span>
            </div>

            <dl className="divide-y divide-[#6366F1]/15 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">
                  {country === "India" ? "Ex-Showroom Price" : "Base MSRP"}{" "}
                  <span className="text-xs font-medium text-[#38BDF8]">({car.costs.priceStatus})</span>
                </dt>
                <dd className="font-mono tabular-nums font-bold text-white">{calculations.basePrice}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">
                  Road Tax (~{calculations.effectiveTaxPct}%) <span className="text-xs text-amber-400">(Estimate)</span>
                </dt>
                <dd className="font-mono tabular-nums text-white">{calculations.roadTax}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">
                  Registration &amp; Handling <span className="text-xs text-amber-400">(Estimate)</span>
                </dt>
                <dd className="font-mono tabular-nums text-white">{calculations.registration}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="font-semibold text-white">
                  Estimated On-Road Price <span className="text-xs font-normal text-amber-400">(Estimate)</span>
                </dt>
                <dd className="font-mono tabular-nums font-bold text-[#38BDF8] text-base">{calculations.onRoadEstimate}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">
                  3-Year Used Value ({car.costs.usedValue3YrPct}% retention){" "}
                  <span className="text-xs text-amber-400">(Estimate)</span>
                </dt>
                <dd className="font-mono tabular-nums text-white">{calculations.threeYearResale}</dd>
              </div>
            </dl>

            <div className="pt-2 border-t border-[#6366F1]/20">
              <div className="text-xs font-semibold text-[#38BDF8] mb-2">Variant-Wise Base Prices</div>
              <div className="space-y-1.5 text-xs">
                {car.variants.map((v) => (
                  <div key={v.name} className="flex justify-between text-[#C4C4D4]">
                    <span>{v.name} ({v.powertrain})</span>
                    <span className="font-mono tabular-nums font-medium text-white">
                      {formatCurrencyAmount(v.priceUSD, currency, v.priceINR)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* C. Ownership Costs */}
          <div className="bg-indigo-card border border-[#6366F1]/30 hover:border-[#6366F1]/60 rounded-xl p-6 space-y-4 transition-colors">
            <div className="flex items-center justify-between border-b border-[#6366F1]/20 pb-3">
              <h3 className="font-display text-lg font-bold text-white">
                C. Annual &amp; 5-Year Ownership Costs
              </h3>
              <span className="text-xs text-amber-400 font-medium">Estimates at {annualKm.toLocaleString()} km/yr</span>
            </div>

            <dl className="divide-y divide-[#6366F1]/15 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">
                  {car.fuelCategory === "Electric" ? "Electricity Charging Expense / yr" : "Fuel Expense / yr"}
                </dt>
                <dd className="font-mono tabular-nums font-semibold text-white">{calculations.annualEnergy}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">Comprehensive Insurance / yr</dt>
                <dd className="font-mono tabular-nums text-white">{calculations.insuranceAnnual}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">Scheduled Servicing &amp; Fluids / yr</dt>
                <dd className="font-mono tabular-nums text-white">{calculations.avgAnnualServicing}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">Tyres Reserve (4-year amortized / yr)</dt>
                <dd className="font-mono tabular-nums text-white">{calculations.tyresPerYear}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="font-semibold text-white">Estimated Annual Running Total</dt>
                <dd className="font-mono tabular-nums font-bold text-white">{calculations.totalAnnualRunning}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="font-semibold text-white">5-Year Projected Running Spend</dt>
                <dd className="font-mono tabular-nums font-bold text-[#38BDF8]">{calculations.fiveYearRunning}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">
                  {car.fuelCategory === "Electric" || car.fuelCategory === "Hybrid"
                    ? "HV Battery Replacement (Out-of-Warranty)"
                    : "12V Battery Replacement"}
                </dt>
                <dd className="font-mono tabular-nums text-white">
                  {formatCurrencyAmount(car.costs.batteryReplacementUSD, currency, car.costs.batteryReplacementINR)}
                </dd>
              </div>
            </dl>
          </div>

          {/* B. Engine & Mechanical Component Costs */}
          <div className="bg-indigo-card border border-[#6366F1]/30 hover:border-[#6366F1]/60 rounded-xl p-6 space-y-4 transition-colors">
            <div className="flex items-center justify-between border-b border-[#6366F1]/20 pb-3">
              <h3 className="font-display text-lg font-bold text-white">
                B. Engine &amp; Repair Cost Estimates
              </h3>
              <span className="text-xs text-amber-400 font-medium">Segment Estimates</span>
            </div>

            <dl className="divide-y divide-[#6366F1]/15 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="font-medium text-white">Complete Engine / Drive Unit Replacement</dt>
                <dd className="font-mono tabular-nums font-bold text-amber-400">
                  {formatRange(car.costs.engineReplacementUSD, car.costs.engineReplacementINR, currency)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">Routine Annual Engine Maintenance</dt>
                <dd className="font-mono tabular-nums text-white">
                  {formatRange(car.costs.annualMaintenanceUSD, car.costs.annualMaintenanceINR, currency)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">Turbocharger Assembly (if equipped)</dt>
                <dd className="font-mono tabular-nums text-white">
                  {currency === "INR" ? "₹32,000 – ₹1,90,000+" : "$950 – $4,200+"}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">Fuel Injectors / High-Pressure Pump</dt>
                <dd className="font-mono tabular-nums text-white">
                  {currency === "INR" ? "₹24,000 – ₹95,000" : "$700 – $2,800"}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">Cooling Radiator &amp; Water Pump</dt>
                <dd className="font-mono tabular-nums text-white">
                  {currency === "INR" ? "₹14,000 – ₹65,000" : "$550 – $1,900"}
                </dd>
              </div>
            </dl>
          </div>

          {/* D. Financing & Warranty */}
          <div className="bg-indigo-card border border-[#6366F1]/30 hover:border-[#6366F1]/60 rounded-xl p-6 space-y-4 transition-colors">
            <div className="flex items-center justify-between border-b border-[#6366F1]/20 pb-3">
              <h3 className="font-display text-lg font-bold text-white">
                D. Financing, Warranty &amp; Additional Costs
              </h3>
              <span className="text-xs text-[#C4C4D4]">{loanYears} yrs @ {interestRatePct.toFixed(1)}%</span>
            </div>

            <dl className="divide-y divide-[#6366F1]/15 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="font-semibold text-white">
                  Estimated Monthly Loan EMI ({downPaymentPct}% down)
                </dt>
                <dd className="font-mono tabular-nums font-bold text-[#38BDF8] text-base">
                  {calculations.monthlyEmi} / mo
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">Total Interest Paid Over {loanYears} Years</dt>
                <dd className="font-mono tabular-nums text-white">{calculations.totalLoanInterest}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">Accessories &amp; Extended Warranty Budget (~2.5%)</dt>
                <dd className="font-mono tabular-nums text-white">{calculations.accessoriesAndWarranty}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#C4C4D4]">Manufacturer Standard Warranty</dt>
                <dd className="text-white text-right text-xs max-w-[260px]">{car.costs.warrantyStandard}</dd>
              </div>
            </dl>

            <div className="text-xs text-[#C4C4D4]/80 pt-2 border-t border-[#6366F1]/20">
              Data Source: {car.source} · Last Updated: {car.lastUpdated}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
