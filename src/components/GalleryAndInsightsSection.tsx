import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";

interface GalleryAndInsightsSectionProps {
  onAskAi: (prompt: string) => void;
}

const GALLERY_ITEMS = [
  {
    title: "Aerodynamic Wind-Tunnel Hypercar",
    subtitle: "Active aero & carbon monocoque studies",
    image: "/src/assets/images/hero_automotive_engineering_1796918369868.jpg",
    prompt: "Explain how active aerodynamics and downforce work on modern hypercars.",
  },
  {
    title: "Mid-Engine Hybrid Supercar Architecture",
    subtitle: "High-revving V12 + Axial-Flux PHEV layout",
    image: "/src/assets/images/showcase_hybrid_supercar_1796918373397.jpg",
    prompt: "Which engine is used in Lamborghini Revuelto and how does its hybrid system work?",
  },
  {
    title: "European Twin-Scroll Performance Sedan",
    subtitle: "Inline-6 longitudinal chassis balance",
    image: "/src/assets/images/showcase_german_tourer_1796918372881.jpg",
    prompt: "Compare BMW M340i xDrive and Mercedes-Benz E-Class in performance and ownership costs.",
  },
  {
    title: "Next-Generation Compact Electric SUV",
    subtitle: "Liquid-cooled LFP battery & 5-star safety cage",
    image: "/src/assets/images/showcase_indian_suv_1796918372029.jpg",
    prompt: "Compare Tata Nexon.ev running costs against a petrol SUV over 5 years in India.",
  },
  {
    title: "Twin-Turbo V8 Engine Cutaway",
    subtitle: "DOHC valvetrain, pistons & radial turbochargers",
    image: "/src/assets/images/diagram_v8_engine_cutaway_1796918370792.jpg",
    prompt: "Explain how a V8 twin-turbo engine works from intake to exhaust.",
  },
  {
    title: "Dual-Motor EV Skateboard Chassis",
    subtitle: "SiC inverters, battery modules & thermal loop",
    image: "/src/assets/images/diagram_ev_powertrain_1796918371587.jpg",
    prompt: "How do electric vehicle battery thermal cooling systems and dual motors work?",
  },
];

const LATEST_BRIEFINGS = [
  {
    category: "Hybrid Engineering",
    date: "MY 2025–2026",
    source: "Automobili Lamborghini / Porsche AG",
    title: "Electrified Supercars: V12 HPEV & eTurbo Flat-6",
    summary:
      "Flagship performance icons pair high-revving combustion engines with axial-flux electric motors and electrically spooled turbochargers to eliminate lag while meeting global emissions norms.",
    prompt: "Summarize the latest hybrid supercar powertrains like Lamborghini Revuelto and Porsche 911 GTS T-Hybrid.",
  },
  {
    category: "Safety Standards",
    date: "2024–2026",
    source: "Bharat NCAP / Euro NCAP / Global NCAP",
    title: "6 Airbags & ADAS Become Mainstream Benchmarks",
    summary:
      "Crash-test protocols across India and Europe increasingly reward Autonomous Emergency Braking, far-side center airbags, and rigid high-voltage battery enclosures.",
    prompt: "Which cars in India have verified 5-star Bharat NCAP or Global NCAP safety ratings?",
  },
  {
    category: "Battery Chemistry",
    date: "2025–2026",
    source: "Global EV Engineering Standards",
    title: "LFP vs NMC Packs & 800V Ultra-Fast Charging",
    summary:
      "Mass-market EVs favor Cobalt-free LFP cells for cycle longevity and 100% daily charge tolerance, while 800-volt architectures slash 10–80% highway stops to under 20 minutes.",
    prompt: "Compare LFP vs NMC electric car batteries in lifespan, safety, and replacement cost.",
  },
];

const FAQ_ITEMS = [
  {
    q: "How does AI CAR EXPERT separate verified prices from estimates?",
    a: "Manufacturer ex-showroom prices (India) and base MSRPs (US, EU, UK, Japan) are labeled Verified with their official source and model year. Regional road taxes, insurance premiums, fuel or charging expenses, servicing, used resale retention, and engine repair ranges vary by state and usage, so they are always labeled Estimate.",
  },
  {
    q: "Can I look up car brands or models not shown in the main catalog cards?",
    a: "Yes. Use the Live Worldwide Model Lookup inside the Encyclopedia or the Hero AI Search bar to query any manufacturer and model worldwide. Our server verifies live specifications, variants, safety ratings, and regional pricing with web source citations.",
  },
  {
    q: "What is the biggest cost difference between Petrol, Diesel, Hybrid, and EV?",
    a: "EVs carry higher upfront battery cost but the lowest per-kilometre energy and routine maintenance costs. Strong Hybrids cut city fuel consumption by 35–45% without needing a charger. Diesels excel at heavy SUV highway torque, while naturally aspirated petrol cars remain simplest and cheapest to buy and repair.",
  },
  {
    q: "When is it worth replacing an engine versus rebuilding it?",
    a: "If cylinder walls, pistons, or valves suffer localized wear on an otherwise intact block, a precision rebuild often costs 40–60% less than a crate OEM engine. Catastrophic block cracks or hydrolocked connecting rods usually require a full OEM or low-mileage donor engine swap.",
  },
];

export function GalleryAndInsightsSection({ onAskAi }: GalleryAndInsightsSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section id="gallery" className="py-16 bg-indigo-section border-b border-[#6366F1]/20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 space-y-16">
        {/* Car & Engineering Gallery */}
        <div className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#38BDF8]">06. Automotive Visual Gallery</div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance">
              Studio Showcase &amp; Technical Cutaways
            </h2>
            <p className="text-[#C4C4D4] text-sm md:text-base">
              Select any studio study to ask AI Car Expert for deeper aerodynamic, powertrain, or ownership insights.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.title}
                className="group bg-indigo-card border border-[#6366F1]/25 hover:border-[#38BDF8]/60 hover:shadow-[0_0_28px_rgba(99,102,241,0.22)] rounded-xl overflow-hidden transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#050505] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-1">
                    <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-[#C4C4D4]">{item.subtitle}</p>
                  </div>
                </div>
                <div className="px-5 pb-4">
                  <button
                    type="button"
                    onClick={() => onAskAi(item.prompt)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Explore with AI Expert</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Latest Automotive Briefings & FAQ Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#6366F1]/20">
          {/* Latest Car Tech & News Briefings */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#38BDF8]">Industry Briefings</div>
              <h3 className="font-display text-2xl font-bold text-white">Latest Automotive Developments</h3>
            </div>

            <div className="space-y-4">
              {LATEST_BRIEFINGS.map((news) => (
                <article
                  key={news.title}
                  className="bg-indigo-card border border-[#6366F1]/25 hover:border-[#6366F1]/60 rounded-xl p-5 space-y-2.5 transition-colors"
                >
                  <div className="text-xs text-[#C4C4D4] flex flex-wrap items-center gap-x-2">
                    <span className="text-[#38BDF8] font-medium">{news.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{news.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{news.source}</span>
                  </div>
                  <h4 className="font-display text-base font-bold text-white">{news.title}</h4>
                  <p className="text-xs sm:text-sm text-[#C4C4D4] leading-relaxed">{news.summary}</p>
                  <button
                    type="button"
                    onClick={() => onAskAi(news.prompt)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6366F1] hover:text-[#38BDF8] transition-colors cursor-pointer pt-1"
                  >
                    <span>Get live AI update</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>

          {/* Interactive FAQ Section */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#38BDF8]">Knowledge Guide</div>
              <h3 className="font-display text-2xl font-bold text-white">Frequently Asked Questions</h3>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-indigo-card border border-[#6366F1]/25 rounded-xl overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-semibold text-white hover:text-[#38BDF8] transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#6366F1] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#38BDF8]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#C4C4D4] leading-relaxed border-t border-[#6366F1]/15">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
