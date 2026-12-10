import { useMemo, useRef, useState } from "react";
import { Search, ArrowRight, Globe, Car, Cpu, Sparkles } from "lucide-react";
import { HeaderNav } from "./components/HeaderNav";
import { EncyclopediaSection } from "./components/EncyclopediaSection";
import { EngineKnowledgeSection } from "./components/EngineKnowledgeSection";
import { CostCalculatorSection } from "./components/CostCalculatorSection";
import { ComparisonSection } from "./components/ComparisonSection";
import { EducationSection } from "./components/EducationSection";
import { GalleryAndInsightsSection } from "./components/GalleryAndInsightsSection";
import { CarDetailModal } from "./components/CarDetailModal";
import { AiExpertPanel } from "./components/AiExpertPanel";
import { ALL_SUPPORTED_BRANDS, CARS_CATALOG } from "./data/carsCatalog";
import { ENGINE_TYPES } from "./data/enginesCatalog";
import type { CarModel, MarketCountry } from "./types/automotive";
import { MARKETS } from "./utils/currency";

const HERO_SAMPLE_QUERIES = [
  "Tell me about all BMW cars",
  "Explain how a V8 engine works",
  "Which engine is used in Lamborghini Revuelto?",
  "How much does a Toyota engine cost?",
  "Compare petrol and electric cars",
  "What is the difference between V6 and V8?",
  "How does a diesel engine work?",
  "How much does it cost to maintain a luxury car?",
];

export default function App() {
  const [country, setCountry] = useState<MarketCountry>("India");
  const currency = MARKETS[country].currency;

  const [heroSearch, setHeroSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  const [selectedCar, setSelectedCar] = useState<CarModel | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([
    "tata-nexon-ev",
    "toyota-camry-hybrid",
    "bmw-m340i",
  ]);

  const [aiOpen, setAiOpen] = useState(false);
  const [queuedAiQuestion, setQueuedAiQuestion] = useState<string | null>(null);

  function triggerAiQuestion(question: string) {
    const trimmed = question.trim();
    setSearchFocused(false);
    if (!trimmed) {
      setAiOpen(true);
      return;
    }
    setQueuedAiQuestion(trimmed);
    setAiOpen(true);
  }

  function handleToggleCompare(carId: string) {
    setCompareIds((prev) => {
      if (prev.includes(carId)) {
        return prev.filter((id) => id !== carId);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), carId];
      }
      return [...prev, carId];
    });
  }

  const autocompleteSuggestions = useMemo(() => {
    const q = heroSearch.trim().toLowerCase();
    if (!q) {
      return {
        cars: CARS_CATALOG.slice(0, 3),
        engines: ENGINE_TYPES.slice(0, 2),
        questions: HERO_SAMPLE_QUERIES.slice(0, 3),
      };
    }

    const cars = CARS_CATALOG.filter((c) =>
      `${c.brand} ${c.model} ${c.category} ${c.engine.type}`.toLowerCase().includes(q)
    ).slice(0, 4);

    const engines = ENGINE_TYPES.filter((e) =>
      `${e.name} ${e.category} ${e.tagline}`.toLowerCase().includes(q)
    ).slice(0, 3);

    const questions = HERO_SAMPLE_QUERIES.filter((item) =>
      item.toLowerCase().includes(q)
    ).slice(0, 3);

    return { cars, engines, questions };
  }, [heroSearch]);

  const hasDropdownItems =
    autocompleteSuggestions.cars.length > 0 ||
    autocompleteSuggestions.engines.length > 0 ||
    autocompleteSuggestions.questions.length > 0;

  return (
    <div id="top" className="min-h-screen bg-[#050505] text-white flex flex-col">
      <HeaderNav onOpenAi={() => setAiOpen(true)} />

      <main className="flex-1">
        {/* Futuristic Black & Indigo Hero Split Section */}
        <section className="bg-[#050505] bg-automotive-grid border-b border-[#6366F1]/25 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-[#6366F1]/18 blur-[130px] animate-indigo-glow"
          />

          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 py-12 lg:py-16 space-y-10 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Column */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                    EXPLORE CARS. UNDERSTAND ENGINES. KNOW THE COST.
                  </div>
                  <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-[1.12]">
                    Worldwide Automotive Encyclopedia &amp; Engineering Intelligence
                  </h1>
                  <p className="text-base text-[#C4C4D4] max-w-2xl leading-relaxed">
                    Explore verified specifications, variants, and NCAP safety ratings across global and Indian
                    manufacturers, simulate combustion and EV powertrains, calculate real-world ownership costs,
                    and query our grounded AI specialist.
                  </p>
                </div>

                {/* Dark Indigo Search Bar + Autocomplete Dropdown */}
                <div ref={searchContainerRef} className="space-y-3 relative">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      triggerAiQuestion(heroSearch);
                    }}
                    className="flex flex-col sm:flex-row gap-2.5"
                  >
                    <div
                      className={`relative flex-1 rounded-xl bg-[#15102E] border transition-all duration-200 ${
                        searchFocused
                          ? "border-[#38BDF8] shadow-[0_0_26px_rgba(99,102,241,0.45)]"
                          : "border-[#6366F1]/60"
                      }`}
                    >
                      <Search
                        className="w-4 h-4 text-[#38BDF8] absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={heroSearch}
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => {
                          window.setTimeout(() => setSearchFocused(false), 160);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") setSearchFocused(false);
                        }}
                        onChange={(e) => {
                          setHeroSearch(e.target.value);
                          setSearchFocused(true);
                        }}
                        placeholder="Ask anything: e.g. Which engine is used in Lamborghini Revuelto?"
                        className="w-full pl-10 pr-4 py-3.5 text-sm bg-transparent text-white placeholder:text-[#C4C4D4]/65 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#6366F1] hover:bg-[#5558E6] hover:shadow-[0_0_22px_rgba(56,189,248,0.5)] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Search with AI</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>

                  {/* Attractive Autocomplete Dropdown */}
                  {searchFocused && hasDropdownItems && (
                    <div className="absolute left-0 right-0 sm:right-40 top-14 z-30 bg-[#15102E]/98 backdrop-blur-xl border border-[#6366F1]/50 rounded-xl shadow-[0_16px_45px_rgba(5,5,5,0.9)] overflow-hidden divide-y divide-[#6366F1]/20">
                      {autocompleteSuggestions.cars.length > 0 && (
                        <div className="p-2">
                          <div className="px-2.5 py-1 text-[11px] font-semibold text-[#38BDF8]">
                            Vehicle Dossiers
                          </div>
                          {autocompleteSuggestions.cars.map((car) => (
                            <button
                              key={car.id}
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setSearchFocused(false);
                                setSelectedCar(car);
                              }}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#1B1740] flex items-center justify-between gap-3 text-xs text-white transition-colors cursor-pointer"
                            >
                              <span className="inline-flex items-center gap-2 font-medium">
                                <Car className="w-3.5 h-3.5 text-[#38BDF8]" />
                                {car.brand} {car.model}
                              </span>
                              <span className="font-mono text-[#C4C4D4] tabular-nums">
                                {car.engine.horsepowerHP} HP · {car.fuelCategory}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                      {autocompleteSuggestions.engines.length > 0 && (
                        <div className="p-2">
                          <div className="px-2.5 py-1 text-[11px] font-semibold text-[#38BDF8]">
                            Engine Architectures
                          </div>
                          {autocompleteSuggestions.engines.map((eng) => (
                            <button
                              key={eng.id}
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setSearchFocused(false);
                                triggerAiQuestion(`Explain how a ${eng.name} works, its advantages, and real car examples.`);
                              }}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#1B1740] flex items-center justify-between gap-3 text-xs text-white transition-colors cursor-pointer"
                            >
                              <span className="inline-flex items-center gap-2 font-medium">
                                <Cpu className="w-3.5 h-3.5 text-[#6366F1]" />
                                {eng.name}
                              </span>
                              <span className="text-[#C4C4D4] truncate max-w-[180px]">{eng.category}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {autocompleteSuggestions.questions.length > 0 && (
                        <div className="p-2">
                          <div className="px-2.5 py-1 text-[11px] font-semibold text-[#38BDF8]">
                            AI Research Queries
                          </div>
                          {autocompleteSuggestions.questions.map((q) => (
                            <button
                              key={q}
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                triggerAiQuestion(q);
                              }}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#1B1740] flex items-center gap-2 text-xs text-[#C4C4D4] hover:text-white transition-colors cursor-pointer"
                            >
                              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                              <span>{q}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Clickable Quick Prompt Chips */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#C4C4D4] mr-1">Try asking:</span>
                    {HERO_SAMPLE_QUERIES.slice(0, 5).map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => triggerAiQuestion(q)}
                        className="px-2.5 py-1.5 text-xs text-[#C4C4D4] hover:text-white bg-[#15102E]/90 hover:bg-[#1B1740] border border-[#6366F1]/30 hover:border-[#38BDF8]/70 rounded-lg transition-all cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Workspace Market & Currency Bar */}
                <div className="pt-4 border-t border-[#6366F1]/25 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#C4C4D4]">
                    <Globe className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>Active Pricing Market:</span>
                    <select
                      aria-label="Select pricing country and currency"
                      value={country}
                      onChange={(e) => setCountry(e.target.value as MarketCountry)}
                      className="px-2.5 py-1.5 text-xs font-semibold text-white bg-[#15102E] border border-[#6366F1]/45 rounded-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                    >
                      {(Object.keys(MARKETS) as MarketCountry[]).map((c) => (
                        <option key={c} value={c} className="bg-[#15102E] text-white">
                          {c} ({MARKETS[c].currency} {MARKETS[c].symbol.trim()})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="text-xs text-[#C4C4D4]/85">
                    Verified factory prices separated from regional tax &amp; maintenance estimates
                  </div>
                </div>
              </div>

              {/* Right Column Hero Visual */}
              <div className="lg:col-span-5">
                <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-[#6366F1]/40 bg-[#15102E] relative shadow-[0_0_40px_rgba(99,102,241,0.2)]">
                  <img
                    src="/src/assets/images/hero_automotive_engineering_1796918369868.jpg"
                    alt="Aerodynamic sports coupe inside a modern wind-tunnel engineering chamber"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#15102E]/35 to-transparent flex flex-col justify-end p-5">
                    <div className="text-xs text-[#38BDF8] font-medium">
                      Global Encyclopedia · {ALL_SUPPORTED_BRANDS.length}+ Manufacturers
                    </div>
                    <div className="font-display text-lg font-semibold text-white mt-0.5">
                      Aerodynamics, Powertrain Physics &amp; Real Ownership Economics
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Capability Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-[#6366F1]/25">
              <a
                href="#encyclopedia"
                className="p-4 bg-indigo-card hover:border-[#38BDF8]/65 hover:shadow-[0_0_24px_rgba(99,102,241,0.22)] border border-[#6366F1]/30 rounded-xl transition-all duration-200"
              >
                <div className="font-mono text-xs text-[#38BDF8] font-semibold tabular-nums">30+ Global Brands</div>
                <div className="font-display text-base font-semibold text-white mt-1">
                  Car Encyclopedia
                </div>
                <p className="text-xs text-[#C4C4D4] mt-1">
                  Variants, launch years, NCAP safety &amp; live worldwide model lookup.
                </p>
              </a>

              <a
                href="#engines"
                className="p-4 bg-indigo-card hover:border-[#38BDF8]/65 hover:shadow-[0_0_24px_rgba(99,102,241,0.22)] border border-[#6366F1]/30 rounded-xl transition-all duration-200"
              >
                <div className="font-mono text-xs text-[#38BDF8] font-semibold tabular-nums">10 Types · 13 Parts</div>
                <div className="font-display text-base font-semibold text-white mt-1">
                  Engine Knowledge Lab
                </div>
                <p className="text-xs text-[#C4C4D4] mt-1">
                  Interactive 4-stroke simulator, V8 &amp; EV cutaways, and part costs.
                </p>
              </a>

              <a
                href="#costs"
                className="p-4 bg-indigo-card hover:border-[#38BDF8]/65 hover:shadow-[0_0_24px_rgba(99,102,241,0.22)] border border-[#6366F1]/30 rounded-xl transition-all duration-200"
              >
                <div className="font-mono text-xs text-[#38BDF8] font-semibold tabular-nums">INR &amp; Multi-Currency</div>
                <div className="font-display text-base font-semibold text-white mt-1">
                  Complete Cost Matrix
                </div>
                <p className="text-xs text-[#C4C4D4] mt-1">
                  Ex-showroom, on-road tax, engine repairs, fuel/charging &amp; EMI.
                </p>
              </a>

              <a
                href="#compare"
                className="p-4 bg-indigo-card hover:border-[#38BDF8]/65 hover:shadow-[0_0_24px_rgba(99,102,241,0.22)] border border-[#6366F1]/30 rounded-xl transition-all duration-200"
              >
                <div className="font-mono text-xs text-[#38BDF8] font-semibold tabular-nums">Up to 4 Vehicles</div>
                <div className="font-display text-base font-semibold text-white mt-1">
                  Side-by-Side Compare
                </div>
                <p className="text-xs text-[#C4C4D4] mt-1">
                  Cars, Petrol vs Diesel vs Hybrid vs EV &amp; engine capacity tiers.
                </p>
              </a>
            </div>
          </div>
        </section>

        {/* Core Platform Sections */}
        <EncyclopediaSection
          country={country}
          currency={currency}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onSelectCar={setSelectedCar}
        />

        <EngineKnowledgeSection currency={currency} />

        <CostCalculatorSection
          country={country}
          currency={currency}
          onCountryChange={setCountry}
        />

        <ComparisonSection
          currency={currency}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onSetCompareIds={setCompareIds}
        />

        <EducationSection />

        <GalleryAndInsightsSection onAskAi={triggerAiQuestion} />
      </main>

      {/* Clean Futuristic Footer */}
      <footer className="bg-[#050505] border-t border-[#6366F1]/25 py-10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <div className="font-display text-base font-bold text-white">
              AI CAR EXPERT — Explore Cars. Understand Engines. Know the Cost.
            </div>
            <p className="text-xs text-[#C4C4D4] leading-relaxed">
              Specifications, safety ratings, and base prices are compiled from official manufacturer releases, ARAI, WLTP, EPA,
              Euro NCAP, Bharat NCAP, and Global NCAP. Regional taxes, insurance, fuel/charging expenses, and repair ranges are clearly
              marked as estimates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#C4C4D4]">
            <a href="#encyclopedia" className="hover:text-[#38BDF8] transition-colors">Encyclopedia</a>
            <a href="#engines" className="hover:text-[#38BDF8] transition-colors">Engines</a>
            <a href="#costs" className="hover:text-[#38BDF8] transition-colors">Costs</a>
            <a href="#compare" className="hover:text-[#38BDF8] transition-colors">Compare</a>
            <a href="#education" className="hover:text-[#38BDF8] transition-colors">Learn</a>
            <a href="#gallery" className="hover:text-[#38BDF8] transition-colors">Gallery &amp; FAQ</a>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <CarDetailModal
        car={selectedCar}
        currency={currency}
        isCompared={selectedCar ? compareIds.includes(selectedCar.id) : false}
        onToggleCompare={handleToggleCompare}
        onAskAboutCar={(prompt) => {
          setSelectedCar(null);
          triggerAiQuestion(prompt);
        }}
        onClose={() => setSelectedCar(null)}
      />

      <AiExpertPanel
        open={aiOpen}
        country={country}
        currency={currency}
        initialQuestion={queuedAiQuestion}
        onClearInitialQuestion={() => setQueuedAiQuestion(null)}
        onClose={() => setAiOpen(false)}
      />
    </div>
  );
}
