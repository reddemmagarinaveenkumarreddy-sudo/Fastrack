import { useMemo, useState } from "react";
import { Search, ArrowLeftRight, Globe, Loader2, ExternalLink, Car } from "lucide-react";
import { ALL_SUPPORTED_BRANDS, CARS_CATALOG } from "../data/carsCatalog";
import type { CarModel, CurrencyCode, GroundingSource, MarketCountry } from "../types/automotive";
import { formatCurrencyAmount } from "../utils/currency";

interface LiveLookupCar {
  brand?: string;
  model?: string;
  manufacturingCountry?: string;
  launchYear?: string;
  modelYear?: string;
  segment?: string;
  generations?: string[];
  variants?: Array<{
    name: string;
    powertrain: string;
    exShowroomOrMsrp: string;
    priceStatus: string;
  }>;
  engine?: {
    type?: string;
    displacement?: string;
    cylinders?: string;
    horsepower?: string;
    torque?: string;
    rpmPeak?: string;
    transmission?: string;
  };
  performance?: {
    zeroToHundred?: string;
    topSpeed?: string;
    efficiencyOrRange?: string;
    efficiencyStandard?: string;
  };
  features?: string[];
  safety?: {
    rating?: string;
    agency?: string;
    highlights?: string[];
  };
  pricing?: {
    country?: string;
    currency?: string;
    exShowroomOrMsrp?: string;
    exShowroomStatus?: string;
    estimatedOnRoad?: string;
    usedEstimate3Yr?: string;
    annualMaintenanceEstimate?: string;
    engineReplacementEstimate?: string;
  };
  sourceName?: string;
  lastUpdated?: string;
}

interface EncyclopediaSectionProps {
  country: MarketCountry;
  currency: CurrencyCode;
  compareIds: string[];
  onToggleCompare: (carId: string) => void;
  onSelectCar: (car: CarModel) => void;
}

export function EncyclopediaSection({
  country,
  currency,
  compareIds,
  onToggleCompare,
  onSelectCar,
}: EncyclopediaSectionProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const [selectedFuel, setSelectedFuel] = useState<string>("All");
  const [filterText, setFilterText] = useState("");

  // Live worldwide lookup state
  const [lookupQuery, setLookupQuery] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<{
    car: LiveLookupCar;
    sources: GroundingSource[];
    retrievedAt: string;
  } | null>(null);

  const availableBrandsInCatalog = useMemo(() => {
    const set = new Set(CARS_CATALOG.map((c) => c.brand));
    return ["All", ...Array.from(set)];
  }, []);

  const filteredCars = useMemo(() => {
    return CARS_CATALOG.filter((car) => {
      if (selectedBrand !== "All" && car.brand !== selectedBrand) return false;
      if (selectedFuel !== "All" && car.fuelCategory !== selectedFuel) return false;
      if (filterText.trim()) {
        const q = filterText.toLowerCase();
        const hay = `${car.brand} ${car.model} ${car.category} ${car.engine.type} ${car.manufacturingCountry}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedBrand, selectedFuel, filterText]);

  async function handleLiveLookup(queryToRun?: string) {
    const q = (queryToRun ?? lookupQuery).trim();
    if (!q) return;
    setLookupQuery(q);
    setLookupLoading(true);
    setLookupError(null);
    try {
      const resp = await fetch("/api/ai/car-lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, country, currency }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setLookupError(data.error || "Unable to retrieve specifications.");
        return;
      }
      setLookupResult(data);
    } catch {
      setLookupError("Network error while looking up vehicle specifications.");
    } finally {
      setLookupLoading(false);
    }
  }

  return (
    <section
      id="encyclopedia"
      className="py-16 border-b border-[#6366F1]/20 bg-[#050505] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-[#6366F1]/12 blur-[120px]"
      />
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 space-y-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#38BDF8]">01. Worldwide Automobile Encyclopedia</div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance">
              Global &amp; Indian Car Brands, Variants, Specs &amp; Safety
            </h2>
            <p className="text-[#C4C4D4] text-sm md:text-base leading-relaxed">
              Verified manufacturer data across BMW, Mercedes-Benz, Audi, Toyota, Honda, Tata, Mahindra, Ferrari,
              Lamborghini, Porsche, Tesla, Ford, Hyundai, Kia, Volvo, Nissan, Volkswagen, Bugatti, and Rolls-Royce.
            </p>
          </div>

          {/* Filter & Fuel Segmented Control */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#38BDF8] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Filter catalog (e.g. V12, Tata, Hybrid)..."
                className="pl-9 pr-4 py-2 text-sm bg-[#15102E] border border-[#6366F1]/40 rounded-lg w-full sm:w-64 text-white placeholder:text-[#C4C4D4]/60 focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40 focus:border-[#38BDF8] transition-all"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#15102E] border border-[#6366F1]/25 rounded-lg overflow-x-auto">
              {["All", "Petrol", "Diesel", "Hybrid", "Electric"].map((fuel) => (
                <button
                  key={fuel}
                  type="button"
                  onClick={() => setSelectedFuel(fuel)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedFuel === fuel
                      ? "bg-[#6366F1] text-white shadow-[0_0_12px_rgba(99,102,241,0.45)]"
                      : "text-[#C4C4D4] hover:text-white"
                  }`}
                >
                  {fuel}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Brand Filter Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#6366F1]/15">
          {availableBrandsInCatalog.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setSelectedBrand(brand)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                selectedBrand === brand
                  ? "bg-[#6366F1] text-white border-[#6366F1] shadow-[0_0_14px_rgba(99,102,241,0.4)]"
                  : "bg-[#050505] text-[#C4C4D4] border-[#6366F1]/30 hover:border-[#38BDF8] hover:text-white"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* Live AI Lookup for Any Model Worldwide */}
        <div className="bg-gradient-to-br from-[#15102E] to-[#1B1740] border border-[#6366F1]/35 rounded-xl p-5 space-y-4 shadow-[0_0_30px_rgba(21,16,46,0.65)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Live Worldwide Model Lookup ({ALL_SUPPORTED_BRANDS.length}+ Manufacturers)</span>
              </h3>
              <p className="text-xs text-[#C4C4D4] mt-0.5">
                Look up any production car worldwide—verified specs, variants, NCAP ratings, and {country} ({currency}) pricing with web sources.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLiveLookup();
              }}
              className="flex items-center gap-2 w-full md:w-auto"
            >
              <input
                type="text"
                value={lookupQuery}
                onChange={(e) => setLookupQuery(e.target.value)}
                placeholder="e.g. BMW M5 G90, Tata Safari, Porsche Taycan..."
                className="px-3.5 py-2 text-sm bg-[#050505]/80 border border-[#6366F1]/45 rounded-lg flex-1 md:w-72 text-white placeholder:text-[#C4C4D4]/55 focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40 focus:border-[#38BDF8]"
              />
              <button
                type="submit"
                disabled={lookupLoading || !lookupQuery.trim()}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#6366F1] hover:bg-[#5558E6] hover:shadow-[0_0_18px_rgba(56,189,248,0.45)] disabled:opacity-50 rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {lookupLoading && <Loader2 className="w-4 h-4 animate-spin text-[#38BDF8]" />}
                <span>Fetch Specs</span>
              </button>
            </form>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#C4C4D4]">
            <span>Quick lookup:</span>
            {["Tata Safari", "BMW M5 G90", "Bugatti Tourbillon", "Land Rover Defender 110", "BYD Seal"].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => handleLiveLookup(sample)}
                className="text-[#38BDF8] hover:text-white hover:underline font-medium cursor-pointer transition-colors"
              >
                {sample}
              </button>
            ))}
          </div>

          {lookupError && (
            <div className="p-3 bg-red-950/60 border border-red-500/40 rounded-lg text-sm text-red-200">
              {lookupError}
            </div>
          )}

          {lookupResult && (
            <div className="bg-[#050505]/85 border border-[#6366F1]/35 rounded-lg p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#6366F1]/20 pb-3">
                <div>
                  <div className="text-xs text-[#C4C4D4]">
                    {lookupResult.car.segment || "Vehicle"} · {lookupResult.car.manufacturingCountry || "Global"} · Launch{" "}
                    {lookupResult.car.launchYear || "N/A"} · MY {lookupResult.car.modelYear || "Current"}
                  </div>
                  <h4 className="font-display text-xl font-bold text-white">
                    {lookupResult.car.brand} {lookupResult.car.model}
                  </h4>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#C4C4D4]">
                    Base Price ({lookupResult.car.pricing?.currency || currency}) ·{" "}
                    <span
                      className={
                        lookupResult.car.pricing?.exShowroomStatus === "Verified"
                          ? "text-[#38BDF8] font-medium"
                          : "text-amber-400 font-medium"
                      }
                    >
                      {lookupResult.car.pricing?.exShowroomStatus || "Estimate"}
                    </span>
                  </div>
                  <div className="font-mono text-lg font-bold text-white tabular-nums">
                    {lookupResult.car.pricing?.exShowroomOrMsrp || "Not verified"}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-xs font-medium text-[#38BDF8] mb-1">Engine &amp; Drivetrain</div>
                  <div className="text-white font-medium">{lookupResult.car.engine?.type}</div>
                  <div className="text-xs text-[#C4C4D4] mt-1 font-mono tabular-nums">
                    {lookupResult.car.engine?.displacement} · {lookupResult.car.engine?.horsepower} · {lookupResult.car.engine?.torque}
                  </div>
                  <div className="text-xs text-[#C4C4D4]/80 mt-0.5">{lookupResult.car.engine?.transmission}</div>
                </div>

                <div>
                  <div className="text-xs font-medium text-[#38BDF8] mb-1">Performance &amp; Safety</div>
                  <div className="text-white font-mono tabular-nums">
                    0–100: {lookupResult.car.performance?.zeroToHundred} · Top: {lookupResult.car.performance?.topSpeed}
                  </div>
                  <div className="text-xs text-[#C4C4D4] mt-1">{lookupResult.car.performance?.efficiencyOrRange}</div>
                  <div className="text-xs text-white/90 mt-1 font-medium">
                    Safety: {lookupResult.car.safety?.rating} ({lookupResult.car.safety?.agency})
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-[#38BDF8] mb-1">Estimated Lifecycle Costs</div>
                  <div className="text-xs text-[#C4C4D4] space-y-1">
                    <div>On-Road (Est.): <span className="font-mono tabular-nums text-white">{lookupResult.car.pricing?.estimatedOnRoad}</span></div>
                    <div>Annual Service (Est.): <span className="font-mono tabular-nums text-white">{lookupResult.car.pricing?.annualMaintenanceEstimate}</span></div>
                    <div>Engine Replacement (Est.): <span className="font-mono tabular-nums text-white">{lookupResult.car.pricing?.engineReplacementEstimate}</span></div>
                  </div>
                </div>
              </div>

              {lookupResult.car.variants && lookupResult.car.variants.length > 0 && (
                <div className="text-xs text-[#C4C4D4] border-t border-[#6366F1]/20 pt-3">
                  <span className="font-semibold text-white">Key Variants: </span>
                  {lookupResult.car.variants.map((v) => `${v.name} (${v.exShowroomOrMsrp} · ${v.priceStatus})`).join(" | ")}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C4C4D4] border-t border-[#6366F1]/20 pt-3">
                <div>
                  Source: {lookupResult.car.sourceName || "Web-grounded OEM & NCAP data"} · Retrieved {lookupResult.retrievedAt}
                </div>
                {lookupResult.sources.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3">
                    {lookupResult.sources.slice(0, 3).map((src) => (
                      <a
                        key={src.url}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline"
                      >
                        <span className="truncate max-w-[160px]">{src.title}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Catalog Grid */}
        {filteredCars.length === 0 ? (
          <div className="bg-indigo-card border border-[#6366F1]/25 rounded-xl p-10 text-center space-y-3">
            <p className="text-[#C4C4D4] text-sm">
              No pre-loaded models matched "{filterText}". Use the Live Worldwide Lookup above to fetch specs for any car globally.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedBrand("All");
                setSelectedFuel("All");
                setFilterText("");
              }}
              className="px-4 py-2 text-xs font-medium text-white bg-[#050505] border border-[#6366F1]/50 rounded-lg hover:border-[#38BDF8] cursor-pointer"
            >
              Reset Catalog Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map((car) => {
              const isCompared = compareIds.includes(car.id);
              return (
                <article
                  key={car.id}
                  className="bg-indigo-card border border-[#6366F1]/25 hover:border-[#38BDF8]/55 hover:shadow-[0_0_28px_rgba(99,102,241,0.22)] rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200"
                >
                  <div>
                    {car.heroImage ? (
                      <div className="aspect-[16/10] bg-[#050505] overflow-hidden relative">
                        <img
                          src={car.heroImage}
                          alt={`${car.brand} ${car.model}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1740]/60 via-transparent to-transparent" />
                      </div>
                    ) : (
                      <div className="px-5 pt-5 pb-3 border-b border-[#6366F1]/20 bg-[#15102E]/70 flex items-center justify-between">
                        <span className="font-mono text-xs text-[#38BDF8] tabular-nums">
                          {car.engine.code}
                        </span>
                        <Car className="w-4 h-4 text-[#6366F1]" aria-hidden="true" />
                      </div>
                    )}

                    <div className="p-5 space-y-3">
                      <div className="text-xs text-[#C4C4D4] flex flex-wrap items-center gap-x-2">
                        <span>{car.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#38BDF8]">{car.fuelCategory}</span>
                        <span aria-hidden="true">·</span>
                        <span>MY {car.modelYear}</span>
                      </div>

                      <div>
                        <h3 className="font-display text-xl font-bold text-white">
                          {car.brand} {car.model}
                        </h3>
                        <p className="text-xs text-[#C4C4D4]/80 mt-0.5">
                          Built in {car.manufacturingCountry} · Launched {car.launchYear}
                        </p>
                      </div>

                      <p className="text-sm text-[#C4C4D4] line-clamp-2 leading-relaxed">
                        {car.summary}
                      </p>

                      {/* Key Tabular Specs */}
                      <dl className="grid grid-cols-3 gap-3 pt-3 border-t border-[#6366F1]/20 text-xs">
                        <div>
                          <dt className="text-[#C4C4D4]/80">Power</dt>
                          <dd className="font-mono font-semibold text-white tabular-nums mt-0.5">
                            {car.engine.horsepowerHP} HP
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#C4C4D4]/80">Torque</dt>
                          <dd className="font-mono font-semibold text-white tabular-nums mt-0.5">
                            {car.engine.torqueNm} Nm
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#C4C4D4]/80">0–100 km/h</dt>
                          <dd className="font-mono font-semibold text-[#38BDF8] tabular-nums mt-0.5">
                            {car.performance.zeroToHundredSec} s
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 py-4 bg-[#15102E]/90 border-t border-[#6366F1]/20 space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <div className="text-xs text-[#C4C4D4]">
                          Base ({currency}) ·{" "}
                          <span className={car.costs.priceStatus === "Verified" ? "text-[#38BDF8] font-medium" : "text-amber-400 font-medium"}>
                            {car.costs.priceStatus}
                          </span>
                        </div>
                        <div className="font-mono text-base font-bold text-white tabular-nums">
                          {formatCurrencyAmount(car.costs.msrpUSD, currency, car.costs.exShowroomINR)}
                        </div>
                      </div>
                      <div className="text-right text-xs text-[#C4C4D4]">
                        <div>{car.safety.agency}</div>
                        <div className="font-medium text-white truncate max-w-[140px]">
                          {car.safety.rating.split("(")[0].trim()}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectCar(car)}
                        className="flex-1 px-3 py-2 text-xs font-semibold text-white bg-[#6366F1] hover:bg-[#5558E6] hover:shadow-[0_0_16px_rgba(56,189,248,0.4)] rounded-lg transition-all cursor-pointer whitespace-nowrap"
                      >
                        Full Dossier
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(car.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                          isCompared
                            ? "bg-[#38BDF8]/15 text-[#38BDF8] border-[#38BDF8]"
                            : "bg-[#050505] text-white border-[#6366F1]/40 hover:border-[#38BDF8]"
                        }`}
                      >
                        <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isCompared ? "Added" : "Compare"}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
