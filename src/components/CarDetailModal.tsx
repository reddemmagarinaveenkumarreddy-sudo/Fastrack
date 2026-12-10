import { useEffect } from "react";
import { X, ArrowLeftRight, ShieldCheck, Gauge, Wrench, Globe, Calendar } from "lucide-react";
import type { CarModel, CurrencyCode } from "../types/automotive";
import { formatCurrencyAmount, formatRange } from "../utils/currency";

interface CarDetailModalProps {
  car: CarModel | null;
  currency: CurrencyCode;
  isCompared: boolean;
  onToggleCompare: (carId: string) => void;
  onAskAboutCar: (prompt: string) => void;
  onClose: () => void;
}

export function CarDetailModal({
  car,
  currency,
  isCompared,
  onToggleCompare,
  onAskAboutCar,
  onClose,
}: CarDetailModalProps) {
  useEffect(() => {
    if (!car) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [car, onClose]);

  if (!car) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050505]/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#15102E] border border-[#6366F1]/40 rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-[0_0_50px_rgba(99,102,241,0.3)]">
        {/* Sticky modal header */}
        <div className="sticky top-0 z-10 bg-[#050505]/95 backdrop-blur-md border-b border-[#6366F1]/25 px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs text-[#C4C4D4] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[#38BDF8]">{car.category}</span>
              <span aria-hidden="true">·</span>
              <span>{car.manufacturingCountry}</span>
              <span aria-hidden="true">·</span>
              <span>Model Year {car.modelYear}</span>
            </div>
            <h2 id="car-modal-title" className="font-display text-2xl font-bold text-white truncate">
              {car.brand} {car.model}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(car.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isCompared
                  ? "bg-[#6366F1] text-white border-[#6366F1]"
                  : "bg-[#050505] text-white border-[#6366F1]/40 hover:border-[#38BDF8]"
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>{isCompared ? "In Comparison" : "Add to Compare"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close vehicle dossier"
              className="p-2 text-[#C4C4D4] hover:text-white hover:bg-[#1B1740] rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Summary & Core Numbers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-[#6366F1]/20">
            <div className="md:col-span-2 space-y-3">
              <p className="text-[#C4C4D4] leading-relaxed">{car.summary}</p>
              <div className="text-xs text-[#C4C4D4]/85 space-y-1">
                <div>
                  <span className="font-medium text-white">Launch Year:</span> {car.launchYear} ·{" "}
                  <span className="font-medium text-white">Generations:</span> {car.generations.join(" → ")}
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    Source: {car.source}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    Updated: {car.lastUpdated}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#1B1740] border border-[#6366F1]/35 rounded-lg p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#C4C4D4]">Starting Base Price</span>
                <span className="font-medium text-[#38BDF8]">{car.costs.priceStatus}</span>
              </div>
              <div className="font-mono text-xl font-bold text-white tabular-nums">
                {formatCurrencyAmount(car.costs.msrpUSD, currency, car.costs.exShowroomINR)}
              </div>
              <p className="text-xs text-[#C4C4D4]/80">
                {currency === "INR" && car.costs.exShowroomINR
                  ? "Official Ex-Showroom India (before RTO & insurance)"
                  : currency === "INR"
                    ? "Estimated INR equivalent (not officially sold locally)"
                    : "Base MSRP / market equivalent"}
              </p>
              <button
                type="button"
                onClick={() =>
                  onAskAboutCar(
                    `Give me a full ownership, variant-wise pricing, and engine reliability analysis for the ${car.brand} ${car.model}.`
                  )
                }
                className="w-full mt-2 px-3 py-2 text-xs font-semibold text-white bg-[#6366F1] hover:bg-[#5558E6] hover:shadow-[0_0_16px_rgba(56,189,248,0.45)] rounded-lg transition-all cursor-pointer"
              >
                Ask AI Expert about this car
              </button>
            </div>
          </div>

          {/* Engine & Performance Specs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-[#6366F1]/20">
            <div>
              <h3 className="font-display text-base font-semibold text-white mb-3 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Engine Specifications</span>
              </h3>
              <dl className="divide-y divide-[#6366F1]/15 text-sm">
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">Engine Code / Type</dt>
                  <dd className="font-medium text-white text-right">{car.engine.code}</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">Architecture</dt>
                  <dd className="text-white text-right">{car.engine.type}</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">Displacement</dt>
                  <dd className="font-mono tabular-nums text-white text-right">{car.engine.displacementLabel}</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">Cylinders / Layout</dt>
                  <dd className="text-white text-right">{car.engine.cylinders}</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">Horsepower</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#38BDF8] text-right">{car.engine.horsepowerHP} HP</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">Peak Torque</dt>
                  <dd className="font-mono tabular-nums font-semibold text-white text-right">{car.engine.torqueNm} Nm ({car.engine.peakRpm})</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">Transmission &amp; Drive</dt>
                  <dd className="text-white text-right">{car.engine.transmission} · {car.engine.drivetrain}</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-display text-base font-semibold text-white mb-3 flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>Performance &amp; Efficiency</span>
                </h3>
                <dl className="divide-y divide-[#6366F1]/15 text-sm">
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#C4C4D4]">0 – 100 km/h</dt>
                    <dd className="font-mono tabular-nums font-semibold text-[#38BDF8]">{car.performance.zeroToHundredSec} s</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#C4C4D4]">Top Speed</dt>
                    <dd className="font-mono tabular-nums text-white">{car.performance.topSpeedKmh} km/h</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#C4C4D4]">Mileage / Range</dt>
                    <dd className="text-white text-right">{car.performance.efficiencyLabel}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#C4C4D4]">Testing Standard</dt>
                    <dd className="text-[#C4C4D4] text-right">{car.performance.efficiencyStandard}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#C4C4D4]">Fuel / Battery</dt>
                    <dd className="text-white text-right">{car.performance.fuelTankOrBattery}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-white mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>Safety &amp; Structure</span>
                </h3>
                <div className="text-sm text-[#C4C4D4] space-y-1">
                  <div>
                    <span className="font-medium text-white">{car.safety.rating}</span> ({car.safety.agency})
                  </div>
                  <div className="text-xs text-[#C4C4D4]/85">
                    {car.safety.airbags} · {car.safety.adas}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Available Variants */}
          <div className="pb-6 border-b border-[#6366F1]/20">
            <h3 className="font-display text-base font-semibold text-white mb-3">
              Available Variants &amp; Pricing
            </h3>
            <div className="overflow-x-auto border border-[#6366F1]/30 rounded-lg bg-[#050505]/70">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#1B1740] text-xs text-[#38BDF8] border-b border-[#6366F1]/25">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">Variant</th>
                    <th className="py-2.5 px-4 font-medium">Powertrain</th>
                    <th className="py-2.5 px-4 font-medium">Transmission</th>
                    <th className="py-2.5 px-4 font-medium text-right">Base Price ({currency})</th>
                    <th className="py-2.5 px-4 font-medium text-right">Data Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#6366F1]/15">
                  {car.variants.map((v) => (
                    <tr key={v.name} className="hover:bg-[#1B1740]/50">
                      <td className="py-2.5 px-4 font-medium text-white">{v.name}</td>
                      <td className="py-2.5 px-4 text-[#C4C4D4]">{v.powertrain}</td>
                      <td className="py-2.5 px-4 text-[#C4C4D4]">{v.transmission}</td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-right text-white">
                        {formatCurrencyAmount(v.priceUSD, currency, v.priceINR)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs font-medium">
                        <span className={v.priceStatus === "Verified" ? "text-[#38BDF8]" : "text-amber-400"}>
                          {v.priceStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Country-wise Prices & Lifecycle Costs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-[#6366F1]/20">
            <div>
              <h3 className="font-display text-base font-semibold text-white mb-3">
                Country-Wise Market Pricing
              </h3>
              <div className="space-y-3">
                {car.costs.countryPrices.map((cp) => (
                  <div key={cp.country} className="bg-[#1B1740] border border-[#6366F1]/30 rounded-lg p-3 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-white">
                        {cp.country} ({cp.currency})
                      </span>
                      <span className={`text-xs font-medium ${cp.status === "Verified" ? "text-[#38BDF8]" : "text-amber-400"}`}>
                        {cp.status} Base
                      </span>
                    </div>
                    <div className="mt-1 font-mono tabular-nums text-white font-semibold">
                      {cp.basePriceDisplay}
                    </div>
                    <div className="mt-1 text-xs text-[#C4C4D4]">
                      On-Road Estimate: <span className="font-mono tabular-nums text-white">{cp.estimatedOnRoadDisplay}</span>
                    </div>
                    <div className="mt-1 text-xs text-[#C4C4D4]/75">{cp.note}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-white mb-3">
                Engine &amp; Ownership Cost Estimates
              </h3>
              <dl className="divide-y divide-[#6366F1]/15 border border-[#6366F1]/30 bg-[#050505]/70 rounded-lg px-4 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">Full Engine / Drive Replacement (Est.)</dt>
                  <dd className="font-mono tabular-nums text-amber-400 font-medium text-right">
                    {formatRange(car.costs.engineReplacementUSD, car.costs.engineReplacementINR, currency)}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">Annual Routine Maintenance (Est.)</dt>
                  <dd className="font-mono tabular-nums text-white text-right">
                    {formatRange(car.costs.annualMaintenanceUSD, car.costs.annualMaintenanceINR, currency)}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">Set of 4 Tyres (Est.)</dt>
                  <dd className="font-mono tabular-nums text-white text-right">
                    {formatCurrencyAmount(car.costs.tyreSetUSD, currency, car.costs.tyreSetINR)}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">
                    {car.fuelCategory === "Electric" || car.fuelCategory === "Hybrid"
                      ? "HV Battery Replacement (Est.)"
                      : "12V AGM Battery Replacement (Est.)"}
                  </dt>
                  <dd className="font-mono tabular-nums text-white text-right">
                    {formatCurrencyAmount(car.costs.batteryReplacementUSD, currency, car.costs.batteryReplacementINR)}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">3-Year Used Resale Retention (Est.)</dt>
                  <dd className="font-mono tabular-nums text-white text-right">{car.costs.usedValue3YrPct}% of original price</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#C4C4D4]">Factory Warranty</dt>
                  <dd className="text-white text-right text-xs max-w-[240px]">{car.costs.warrantyStandard}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="font-display text-base font-semibold text-white mb-2">Notable Features &amp; Hardware</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-[#C4C4D4]">
              {car.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <span className="text-[#38BDF8] font-bold" aria-hidden="true">·</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
