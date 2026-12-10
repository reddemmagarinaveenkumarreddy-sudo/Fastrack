import { useMemo, useState } from "react";
import { Plus, X } from "lucide-react";
import { CARS_CATALOG } from "../data/carsCatalog";
import { POWERTRAIN_COMPARISON_MATRIX } from "../data/educationCatalog";
import type { CurrencyCode } from "../types/automotive";
import { formatCurrencyAmount, formatRange } from "../utils/currency";

interface ComparisonSectionProps {
  currency: CurrencyCode;
  compareIds: string[];
  onToggleCompare: (carId: string) => void;
  onSetCompareIds: (ids: string[]) => void;
}

const CAPACITY_BRACKETS = [
  {
    bracket: "1.0L – 1.5L (3 or 4 Cyl)",
    typicalCars: "VW Virtus, Hyundai Creta, Honda City e:HEV",
    powerRange: "110 – 160 HP",
    torqueRange: "145 – 253 Nm",
    realEfficiency: "16 – 27 km/l",
    idealUse: "Daily city commuting & high fuel efficiency",
  },
  {
    bracket: "2.0L – 2.8L (I4 / Diesel / Hybrid)",
    typicalCars: "Mercedes E-Class, Mahindra XUV700, Toyota Camry, Fortuner",
    powerRange: "172 – 250 HP",
    torqueRange: "221 – 500 Nm",
    realEfficiency: "12 – 25 km/l",
    idealUse: "Highway touring, 7-seat SUVs & executive sedans",
  },
  {
    bracket: "3.0L – 4.0L (I6 / V6 / Flat-6)",
    typicalCars: "BMW M340i, Audi Q7, Porsche 911, Ferrari 296, Nissan GT-R",
    powerRange: "340 – 819 HP",
    torqueRange: "450 – 740 Nm",
    realEfficiency: "7 – 13 km/l",
    idealUse: "High-speed autobahn cruising & track performance",
  },
  {
    bracket: "5.0L – 8.0L (V8 / V12 / W16)",
    typicalCars: "Ford Mustang GT, Rolls-Royce Phantom, Lamborghini Revuelto, Chiron",
    powerRange: "480 – 1,578 HP",
    torqueRange: "563 – 1,600 Nm",
    realEfficiency: "4 – 8 km/l",
    idealUse: "Flagship exotics, V8 grand tourers & ultra-luxury",
  },
  {
    bracket: "Electric Traction (45 – 100 kWh)",
    typicalCars: "Tata Nexon.ev, Tesla Model 3 LR, Kia EV6",
    powerRange: "143 – 510 HP",
    torqueRange: "215 – 605+ Nm (0 RPM)",
    realEfficiency: "350 – 600 km / charge",
    idealUse: "Zero-tailpipe daily driving & lowest energy cost/km",
  },
];

export function ComparisonSection({
  currency,
  compareIds,
  onToggleCompare,
  onSetCompareIds,
}: ComparisonSectionProps) {
  const [mode, setMode] = useState<"cars" | "petrol-diesel" | "petrol-hybrid" | "hybrid-ev" | "capacities">("cars");
  const [addCarId, setAddCarId] = useState<string>(CARS_CATALOG[3].id);

  const selectedCars = useMemo(
    () => CARS_CATALOG.filter((c) => compareIds.includes(c.id)),
    [compareIds]
  );

  const bestHp = useMemo(
    () => (selectedCars.length ? Math.max(...selectedCars.map((c) => c.engine.horsepowerHP)) : 0),
    [selectedCars]
  );
  const bestTorque = useMemo(
    () => (selectedCars.length ? Math.max(...selectedCars.map((c) => c.engine.torqueNm)) : 0),
    [selectedCars]
  );
  const fastestZeroToHundred = useMemo(
    () => (selectedCars.length ? Math.min(...selectedCars.map((c) => c.performance.zeroToHundredSec)) : 0),
    [selectedCars]
  );

  return (
    <section id="compare" className="py-16 border-b border-[#6366F1]/20 bg-indigo-section">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#38BDF8]">04. Car &amp; Powertrain Comparison System</div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance">
              Side-by-Side Vehicle, Engine &amp; Running Cost Comparison
            </h2>
            <p className="text-[#C4C4D4] text-sm md:text-base leading-relaxed">
              Compare up to 4 cars simultaneously or contrast Petrol, Diesel, Hybrid, Electric, and displacement architectures.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#050505] border border-[#6366F1]/30 rounded-lg overflow-x-auto">
            {[
              { id: "cars", label: "Compare Cars" },
              { id: "petrol-diesel", label: "Petrol vs Diesel" },
              { id: "petrol-hybrid", label: "Petrol vs Hybrid" },
              { id: "hybrid-ev", label: "Hybrid vs Electric" },
              { id: "capacities", label: "Engine Capacities" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id as typeof mode)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === tab.id
                    ? "bg-[#6366F1] text-white shadow-[0_0_12px_rgba(99,102,241,0.45)]"
                    : "text-[#C4C4D4] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {mode === "cars" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#15102E] border border-[#6366F1]/30 rounded-xl p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[#C4C4D4]">Selected ({selectedCars.length}/4):</span>
                {selectedCars.map((car) => (
                  <button
                    key={car.id}
                    type="button"
                    onClick={() => onToggleCompare(car.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#1B1740] hover:bg-[#6366F1] text-white border border-[#6366F1]/40 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>{car.brand} {car.model}</span>
                    <X className="w-3.5 h-3.5 text-[#38BDF8]" />
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Choose a vehicle to add to comparison"
                  value={addCarId}
                  onChange={(e) => setAddCarId(e.target.value)}
                  className="px-3 py-2 text-xs bg-[#050505] border border-[#6366F1]/40 rounded-lg text-white"
                >
                  {CARS_CATALOG.map((c) => (
                    <option key={c.id} value={c.id} className="bg-[#15102E]">
                      {c.brand} {c.model}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={selectedCars.length >= 4 || compareIds.includes(addCarId)}
                  onClick={() => onToggleCompare(addCarId)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-white bg-[#6366F1] hover:bg-[#5558E6] hover:shadow-[0_0_16px_rgba(56,189,248,0.45)] disabled:opacity-50 rounded-lg transition-all cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Car</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSetCompareIds(["tata-nexon-ev", "hyundai-creta", "mahindra-xuv700"])}
                  className="px-3 py-2 text-xs font-medium text-white bg-[#050505] border border-[#6366F1]/40 hover:border-[#38BDF8] rounded-lg cursor-pointer whitespace-nowrap"
                >
                  Preset: SUV Showdown
                </button>
              </div>
            </div>

            {selectedCars.length < 2 ? (
              <div className="bg-indigo-card border border-[#6366F1]/30 rounded-xl p-8 text-center text-sm text-[#C4C4D4]">
                Select at least 2 cars above (or click Compare on any car in the Encyclopedia) to see a detailed comparison matrix.
              </div>
            ) : (
              <div className="bg-indigo-card border border-[#6366F1]/30 rounded-xl overflow-x-auto">
                <table className="w-full text-sm text-left min-w-[680px]">
                  <thead className="bg-[#15102E] border-b border-[#6366F1]/25">
                    <tr>
                      <th className="py-3.5 px-5 text-xs font-semibold text-[#38BDF8] w-48">Specification</th>
                      {selectedCars.map((car) => (
                        <th key={car.id} className="py-3.5 px-5">
                          <div className="text-xs text-[#C4C4D4] font-normal">{car.category} · {car.fuelCategory}</div>
                          <div className="font-display text-base font-bold text-white">
                            {car.brand} {car.model}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#6366F1]/15">
                    <tr>
                      <td className="py-3 px-5 text-[#C4C4D4] font-medium">Base Price ({currency})</td>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="py-3 px-5 font-mono tabular-nums font-semibold text-white">
                          {formatCurrencyAmount(car.costs.msrpUSD, currency, car.costs.exShowroomINR)}{" "}
                          <span className="text-xs font-sans font-normal text-[#38BDF8]">({car.costs.priceStatus})</span>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-5 text-[#C4C4D4] font-medium">Manufacturing Country</td>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="py-3 px-5 text-[#C4C4D4]">{car.manufacturingCountry}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-5 text-[#C4C4D4] font-medium">Engine / Motor</td>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="py-3 px-5 text-white">
                          <div className="font-medium">{car.engine.type}</div>
                          <div className="text-xs text-[#C4C4D4] font-mono tabular-nums">{car.engine.displacementLabel}</div>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-5 text-[#C4C4D4] font-medium">Horsepower</td>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="py-3 px-5 font-mono tabular-nums">
                          <span className={car.engine.horsepowerHP === bestHp ? "font-bold text-[#38BDF8]" : "text-white"}>
                            {car.engine.horsepowerHP} HP
                          </span>
                          {car.engine.horsepowerHP === bestHp && (
                            <span className="ml-2 text-xs font-sans font-medium text-[#38BDF8]">Highest</span>
                          )}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-5 text-[#C4C4D4] font-medium">Peak Torque</td>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="py-3 px-5 font-mono tabular-nums">
                          <span className={car.engine.torqueNm === bestTorque ? "font-bold text-[#38BDF8]" : "text-white"}>
                            {car.engine.torqueNm} Nm
                          </span>
                          {car.engine.torqueNm === bestTorque && (
                            <span className="ml-2 text-xs font-sans font-medium text-[#38BDF8]">Highest</span>
                          )}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-5 text-[#C4C4D4] font-medium">0 – 100 km/h</td>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="py-3 px-5 font-mono tabular-nums">
                          <span className={car.performance.zeroToHundredSec === fastestZeroToHundred ? "font-bold text-[#38BDF8]" : "text-white"}>
                            {car.performance.zeroToHundredSec} s
                          </span>
                          {car.performance.zeroToHundredSec === fastestZeroToHundred && (
                            <span className="ml-2 text-xs font-sans font-medium text-[#38BDF8]">Fastest</span>
                          )}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-5 text-[#C4C4D4] font-medium">Efficiency / Range</td>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="py-3 px-5 text-[#C4C4D4] text-xs">{car.performance.efficiencyLabel}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-5 text-[#C4C4D4] font-medium">Safety Rating</td>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="py-3 px-5 text-white text-xs">
                          <div className="font-medium">{car.safety.rating}</div>
                          <div className="text-[#C4C4D4]">{car.safety.agency}</div>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-5 text-[#C4C4D4] font-medium">Annual Maintenance (Est.)</td>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="py-3 px-5 font-mono tabular-nums text-amber-400 text-xs">
                          {formatRange(car.costs.annualMaintenanceUSD, car.costs.annualMaintenanceINR, currency)}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-5 text-[#C4C4D4] font-medium">Engine Replacement (Est.)</td>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="py-3 px-5 font-mono tabular-nums text-[#C4C4D4] text-xs">
                          {formatRange(car.costs.engineReplacementUSD, car.costs.engineReplacementINR, currency)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {(mode === "petrol-diesel" || mode === "petrol-hybrid" || mode === "hybrid-ev") && (
          <div className="bg-indigo-card border border-[#6366F1]/30 rounded-xl overflow-x-auto">
            <table className="w-full text-sm text-left min-w-[640px]">
              <thead className="bg-[#15102E] border-b border-[#6366F1]/25">
                <tr>
                  <th className="py-3.5 px-5 text-xs font-semibold text-[#38BDF8]">Parameter</th>
                  {(mode === "petrol-diesel" || mode === "petrol-hybrid") && (
                    <th className="py-3.5 px-5 font-display text-base font-bold text-white">Petrol (Gasoline)</th>
                  )}
                  {mode === "petrol-diesel" && (
                    <th className="py-3.5 px-5 font-display text-base font-bold text-white">Diesel</th>
                  )}
                  {(mode === "petrol-hybrid" || mode === "hybrid-ev") && (
                    <th className="py-3.5 px-5 font-display text-base font-bold text-white">Strong Hybrid (HEV)</th>
                  )}
                  {mode === "hybrid-ev" && (
                    <th className="py-3.5 px-5 font-display text-base font-bold text-white">Battery Electric (EV)</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#6366F1]/15">
                {POWERTRAIN_COMPARISON_MATRIX.map((row) => (
                  <tr key={row.metric} className="hover:bg-[#15102E]/60">
                    <td className="py-3.5 px-5 font-medium text-white">{row.metric}</td>
                    {(mode === "petrol-diesel" || mode === "petrol-hybrid") && (
                      <td className="py-3.5 px-5 text-[#C4C4D4]">{row.petrol}</td>
                    )}
                    {mode === "petrol-diesel" && (
                      <td className="py-3.5 px-5 text-[#C4C4D4]">{row.diesel}</td>
                    )}
                    {(mode === "petrol-hybrid" || mode === "hybrid-ev") && (
                      <td className="py-3.5 px-5 text-[#C4C4D4]">{row.hybrid}</td>
                    )}
                    {mode === "hybrid-ev" && (
                      <td className="py-3.5 px-5 text-[#C4C4D4]">{row.electric}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {mode === "capacities" && (
          <div className="bg-indigo-card border border-[#6366F1]/30 rounded-xl overflow-x-auto">
            <table className="w-full text-sm text-left min-w-[680px]">
              <thead className="bg-[#15102E] border-b border-[#6366F1]/25 text-xs text-[#38BDF8]">
                <tr>
                  <th className="py-3.5 px-5 font-semibold">Engine Capacity Tier</th>
                  <th className="py-3.5 px-5 font-semibold">Example Vehicles</th>
                  <th className="py-3.5 px-5 font-semibold">Power Range</th>
                  <th className="py-3.5 px-5 font-semibold">Torque Range</th>
                  <th className="py-3.5 px-5 font-semibold">Typical Efficiency</th>
                  <th className="py-3.5 px-5 font-semibold">Primary Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#6366F1]/15">
                {CAPACITY_BRACKETS.map((row) => (
                  <tr key={row.bracket} className="hover:bg-[#15102E]/60">
                    <td className="py-3.5 px-5 font-semibold text-white">{row.bracket}</td>
                    <td className="py-3.5 px-5 text-[#C4C4D4] text-xs">{row.typicalCars}</td>
                    <td className="py-3.5 px-5 font-mono tabular-nums text-[#38BDF8]">{row.powerRange}</td>
                    <td className="py-3.5 px-5 font-mono tabular-nums text-white">{row.torqueRange}</td>
                    <td className="py-3.5 px-5 font-mono tabular-nums text-[#C4C4D4]">{row.realEfficiency}</td>
                    <td className="py-3.5 px-5 text-[#C4C4D4] text-xs">{row.idealUse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
