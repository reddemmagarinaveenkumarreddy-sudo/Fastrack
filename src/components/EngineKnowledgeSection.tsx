import { useState } from "react";
import { ENGINE_COMPONENTS, ENGINE_TYPES } from "../data/enginesCatalog";
import { EngineSimulator } from "./EngineSimulator";
import type { CurrencyCode, EngineTypeGuide } from "../types/automotive";

function ArchitectureSchematic({ kind }: { kind: EngineTypeGuide["diagramType"] }) {
  if (kind === "v-engine") {
    return (
      <svg viewBox="0 0 280 160" className="w-full h-40 bg-[#050505] rounded-lg border border-[#6366F1]/30" role="img" aria-label="V-Engine geometry diagram">
        <line x1="140" y1="120" x2="80" y2="42" stroke="#6366F1" strokeWidth="18" strokeLinecap="round" opacity="0.28" />
        <line x1="140" y1="120" x2="200" y2="42" stroke="#6366F1" strokeWidth="18" strokeLinecap="round" opacity="0.28" />
        <rect x="74" y="34" width="24" height="58" rx="3" transform="rotate(-35 86 63)" fill="#29235C" stroke="#38BDF8" strokeWidth="1.5" />
        <rect x="182" y="34" width="24" height="58" rx="3" transform="rotate(35 194 63)" fill="#29235C" stroke="#38BDF8" strokeWidth="1.5" />
        <line x1="94" y1="74" x2="140" y2="120" stroke="#C4C4D4" strokeWidth="5" />
        <line x1="186" y1="74" x2="140" y2="120" stroke="#C4C4D4" strokeWidth="5" />
        <circle cx="140" cy="120" r="14" fill="#6366F1" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="140" y="150" textAnchor="middle" fontSize="9.5" fill="#C4C4D4" fontWeight="600">60° / 90° V-BANK · SHARED CRANKSHAFT</text>
      </svg>
    );
  }
  if (kind === "boxer") {
    return (
      <svg viewBox="0 0 280 160" className="w-full h-40 bg-[#050505] rounded-lg border border-[#6366F1]/30" role="img" aria-label="Boxer flat engine diagram">
        <rect x="36" y="64" width="52" height="28" rx="3" fill="#29235C" stroke="#38BDF8" strokeWidth="1.5" />
        <rect x="192" y="64" width="52" height="28" rx="3" fill="#29235C" stroke="#38BDF8" strokeWidth="1.5" />
        <line x1="88" y1="78" x2="140" y2="78" stroke="#C4C4D4" strokeWidth="6" />
        <line x1="192" y1="78" x2="140" y2="78" stroke="#C4C4D4" strokeWidth="6" />
        <circle cx="140" cy="78" r="14" fill="#6366F1" />
        <text x="58" y="50" fontSize="10" fill="#38BDF8" fontWeight="600">← PISTON</text>
        <text x="180" y="50" fontSize="10" fill="#38BDF8" fontWeight="600">PISTON →</text>
        <text x="140" y="142" textAnchor="middle" fontSize="9.5" fill="#C4C4D4" fontWeight="600">180° HORIZONTALLY OPPOSED · LOW CG</text>
      </svg>
    );
  }
  if (kind === "rotary") {
    return (
      <svg viewBox="0 0 280 160" className="w-full h-40 bg-[#050505] rounded-lg border border-[#6366F1]/30" role="img" aria-label="Wankel rotary engine diagram">
        <ellipse cx="140" cy="76" rx="68" ry="48" fill="#15102E" stroke="#6366F1" strokeWidth="2" />
        <path d="M 140 34 Q 190 76 174 106 Q 140 118 106 106 Q 90 76 140 34 Z" fill="#6366F1" fillOpacity="0.45" stroke="#38BDF8" strokeWidth="2" />
        <circle cx="140" cy="78" r="12" fill="#FFFFFF" />
        <text x="140" y="146" textAnchor="middle" fontSize="9.5" fill="#C4C4D4" fontWeight="600">TRIANGULAR ROTOR · EPITROCHOID HOUSING</text>
      </svg>
    );
  }
  if (kind === "turbo") {
    return (
      <svg viewBox="0 0 280 160" className="w-full h-40 bg-[#050505] rounded-lg border border-[#6366F1]/30" role="img" aria-label="Turbocharger forced induction flow diagram">
        <circle cx="85" cy="75" r="28" fill="#451A03" stroke="#F97316" strokeWidth="2" />
        <text x="85" y="79" textAnchor="middle" fontSize="9" fill="#FED7AA" fontWeight="700">TURBINE</text>
        <circle cx="195" cy="75" r="28" fill="#15102E" stroke="#38BDF8" strokeWidth="2" />
        <text x="195" y="79" textAnchor="middle" fontSize="9" fill="#38BDF8" fontWeight="700">COMPRESSOR</text>
        <line x1="113" y1="75" x2="167" y2="75" stroke="#C4C4D4" strokeWidth="6" />
        <text x="85" y="122" textAnchor="middle" fontSize="9" fill="#FB923C">Hot Exhaust In</text>
        <text x="195" y="122" textAnchor="middle" fontSize="9" fill="#38BDF8">Cool Dense Boost →</text>
        <text x="140" y="148" textAnchor="middle" fontSize="9.5" fill="#C4C4D4" fontWeight="600">EXHAUST DRIVES INTAKE BOOST</text>
      </svg>
    );
  }
  if (kind === "hybrid" || kind === "electric") {
    return (
      <svg viewBox="0 0 280 160" className="w-full h-40 bg-[#050505] rounded-lg border border-[#6366F1]/30" role="img" aria-label="Electrified powertrain schematic">
        <rect x="45" y="55" width="70" height="44" rx="4" fill="#15102E" stroke="#6366F1" strokeWidth="1.5" />
        <text x="80" y="81" textAnchor="middle" fontSize="10" fill="#FFFFFF" fontWeight="700">BATTERY</text>
        <rect x="135" y="60" width="46" height="34" rx="4" fill="#1B1740" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="158" y="80" textAnchor="middle" fontSize="9" fill="#38BDF8" fontWeight="700">INVERTER</text>
        <circle cx="222" cy="77" r="24" fill="#15102E" stroke="#38BDF8" strokeWidth="2" />
        <text x="222" y="80" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="700">MOTOR</text>
        <line x1="115" y1="77" x2="135" y2="77" stroke="#6366F1" strokeWidth="3" />
        <line x1="181" y1="77" x2="198" y2="77" stroke="#38BDF8" strokeWidth="3" />
        <text x="140" y="142" textAnchor="middle" fontSize="9.5" fill="#C4C4D4" fontWeight="600">
          {kind === "hybrid" ? "ICE + ELECTRIC MOTOR POWER-SPLIT" : "DC BATTERY → AC INVERTER → E-MOTOR"}
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 160" className="w-full h-40 bg-[#050505] rounded-lg border border-[#6366F1]/30" role="img" aria-label="Inline cylinder arrangement diagram">
      {[75, 118, 161, 204].map((x, idx) => (
        <g key={x}>
          <rect x={x - 14} y="38" width="28" height="62" rx="3" fill="#15102E" stroke="#6366F1" strokeWidth="1.5" />
          <rect x={x - 11} y={idx % 2 === 0 ? 50 : 72} width="22" height="18" rx="2" fill="#38BDF8" opacity="0.85" />
        </g>
      ))}
      <line x1="55" y1="114" x2="225" y2="114" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <text x="140" y="144" textAnchor="middle" fontSize="9.5" fill="#C4C4D4" fontWeight="600">STRAIGHT SINGLE-BANK INLINE CYLINDERS</text>
    </svg>
  );
}

export function EngineKnowledgeSection({ currency }: { currency: CurrencyCode }) {
  const [level, setLevel] = useState<"simple" | "advanced">("simple");
  const [stageTab, setStageTab] = useState<"simulator" | "v8" | "ev">("simulator");
  const [selectedEngineId, setSelectedEngineId] = useState<string>(ENGINE_TYPES[0].id);
  const [selectedComponentId, setSelectedComponentId] = useState<string>(ENGINE_COMPONENTS[0].id);

  const selectedEngine = ENGINE_TYPES.find((e) => e.id === selectedEngineId) ?? ENGINE_TYPES[0];
  const selectedComponent = ENGINE_COMPONENTS.find((c) => c.id === selectedComponentId) ?? ENGINE_COMPONENTS[0];

  return (
    <section id="engines" className="py-16 border-b border-[#6366F1]/20 bg-indigo-section relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 space-y-12 relative z-10">
        {/* Header + Beginner/Advanced Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#38BDF8]">02. Complete Engine Knowledge System</div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance">
              Every Engine Type &amp; Mechanical Component Explained
            </h2>
            <p className="text-[#C4C4D4] text-sm md:text-base leading-relaxed">
              Switch between plain-English beginner guides and engineering-level specs across 10 powertrain architectures and 13 essential engine components.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#050505] border border-[#6366F1]/30 rounded-lg self-start md:self-auto">
            <button
              type="button"
              onClick={() => setLevel("simple")}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
                level === "simple"
                  ? "bg-[#6366F1] text-white shadow-[0_0_12px_rgba(99,102,241,0.45)]"
                  : "text-[#C4C4D4] hover:text-white"
              }`}
            >
              Beginner View
            </button>
            <button
              type="button"
              onClick={() => setLevel("advanced")}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
                level === "advanced"
                  ? "bg-[#6366F1] text-white shadow-[0_0_12px_rgba(99,102,241,0.45)]"
                  : "text-[#C4C4D4] hover:text-white"
              }`}
            >
              Engineering View
            </button>
          </div>
        </div>

        {/* Visual Stage Switcher */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setStageTab("simulator")}
              className={`px-4 py-2 text-xs font-medium rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                stageTab === "simulator"
                  ? "bg-[#6366F1] text-white border-[#6366F1] shadow-[0_0_14px_rgba(99,102,241,0.4)]"
                  : "bg-[#050505] text-[#C4C4D4] border-[#6366F1]/30 hover:border-[#38BDF8] hover:text-white"
              }`}
            >
              Interactive 4-Stroke Simulator
            </button>
            <button
              type="button"
              onClick={() => setStageTab("v8")}
              className={`px-4 py-2 text-xs font-medium rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                stageTab === "v8"
                  ? "bg-[#6366F1] text-white border-[#6366F1] shadow-[0_0_14px_rgba(99,102,241,0.4)]"
                  : "bg-[#050505] text-[#C4C4D4] border-[#6366F1]/30 hover:border-[#38BDF8] hover:text-white"
              }`}
            >
              Twin-Turbo V8 Cutaway Diagram
            </button>
            <button
              type="button"
              onClick={() => setStageTab("ev")}
              className={`px-4 py-2 text-xs font-medium rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                stageTab === "ev"
                  ? "bg-[#6366F1] text-white border-[#6366F1] shadow-[0_0_14px_rgba(99,102,241,0.4)]"
                  : "bg-[#050505] text-[#C4C4D4] border-[#6366F1]/30 hover:border-[#38BDF8] hover:text-white"
              }`}
            >
              Dual-Motor EV Skateboard Diagram
            </button>
          </div>

          {stageTab === "simulator" && <EngineSimulator level={level} />}

          {stageTab === "v8" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-indigo-card border border-[#6366F1]/30 rounded-xl p-6 items-center">
              <div className="lg:col-span-7 rounded-lg overflow-hidden border border-[#6366F1]/30 bg-[#050505]">
                <img
                  src="/src/assets/images/diagram_v8_engine_cutaway_1796918370792.jpg"
                  alt="Isometric technical cutaway of a twin-turbo V8 automotive engine"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <h3 className="font-display text-xl font-bold text-white">
                  Twin-Turbo V8 Mechanical Anatomy
                </h3>
                <p className="text-sm text-[#C4C4D4] leading-relaxed">
                  {level === "simple"
                    ? "Two banks of 4 pistons sit in a V-shape above one shared crankshaft. Exhaust gases spin turbochargers on the sides to pack extra oxygen into every cylinder."
                    : "DOHC 32-valve cylinder heads sit atop angled aluminum banks. Timing chains drive four camshafts while twin radial turbochargers compress intake charge for high specific output."}
                </p>
                <ul className="space-y-2 text-xs text-[#C4C4D4] border-t border-[#6366F1]/25 pt-3">
                  <li><span className="font-semibold text-white">Top Assembly:</span> Dual Overhead Camshafts (DOHC), timing chains, and poppet valves</li>
                  <li><span className="font-semibold text-white">Core Block:</span> Pistons, connecting rods, and central 90° crankshaft</li>
                  <li><span className="font-semibold text-white">Side Induction:</span> Exhaust-driven turbocharger turbine &amp; compressor housings</li>
                </ul>
              </div>
            </div>
          )}

          {stageTab === "ev" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-indigo-card border border-[#6366F1]/30 rounded-xl p-6 items-center">
              <div className="lg:col-span-7 rounded-lg overflow-hidden border border-[#6366F1]/30 bg-[#050505]">
                <img
                  src="/src/assets/images/diagram_ev_powertrain_1796918371587.jpg"
                  alt="Isometric engineering view of a dual-motor electric vehicle skateboard chassis"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <h3 className="font-display text-xl font-bold text-white">
                  Dual-Motor Electric Skateboard Architecture
                </h3>
                <p className="text-sm text-[#C4C4D4] leading-relaxed">
                  {level === "simple"
                    ? "Heavy battery modules sit flat beneath the floor for low center of gravity. Front and rear electric motors spin the wheels directly with no multi-speed gearbox or exhaust."
                    : "Liquid-cooled lithium-ion modules feed DC voltage via high-voltage orange busbars to front/rear SiC inverters, driving compact copper-wound PMSM traction units through single-speed reduction gears."}
                </p>
                <ul className="space-y-2 text-xs text-[#C4C4D4] border-t border-[#6366F1]/25 pt-3">
                  <li><span className="font-semibold text-white">Underfloor Pack:</span> Modular battery cells with structural crash protection</li>
                  <li><span className="font-semibold text-white">Drive Units:</span> Copper-stator electric motors + SiC inverter controllers</li>
                  <li><span className="font-semibold text-white">Thermal Loop:</span> Liquid coolant lines regulating cell &amp; inverter temperatures</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* 10 Engine Types Explorer */}
        <div className="space-y-4">
          <h3 className="font-display text-2xl font-bold text-white">
            10 Engine &amp; Powertrain Architectures
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-1.5">
              {ENGINE_TYPES.map((engine) => (
                <button
                  key={engine.id}
                  type="button"
                  onClick={() => setSelectedEngineId(engine.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    selectedEngine.id === engine.id
                      ? "bg-[#1B1740] border-[#38BDF8] text-white shadow-[0_0_18px_rgba(99,102,241,0.3)]"
                      : "bg-[#050505]/75 border-[#6366F1]/20 text-[#C4C4D4] hover:border-[#6366F1]/60 hover:text-white"
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold">{engine.name}</div>
                    <div className="text-xs text-[#C4C4D4]/75">{engine.category}</div>
                  </div>
                  <span className="text-xs font-mono text-[#38BDF8] shrink-0">
                    {selectedEngine.id === engine.id ? "Active" : "View"}
                  </span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-indigo-card border border-[#6366F1]/30 rounded-xl p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-7 space-y-2">
                  <div className="text-xs text-[#38BDF8] font-semibold">{selectedEngine.category}</div>
                  <h4 className="font-display text-2xl font-bold text-white">{selectedEngine.name}</h4>
                  <p className="text-sm text-[#C4C4D4]">{selectedEngine.tagline}</p>
                  <p className="text-sm text-white/90 leading-relaxed pt-2">
                    {level === "simple" ? selectedEngine.howItWorksSimple : selectedEngine.howItWorksAdvanced}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <ArchitectureSchematic kind={selectedEngine.diagramType} />
                </div>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#6366F1]/25 text-xs">
                <div>
                  <dt className="text-[#C4C4D4]/80">Cylinders / Setup</dt>
                  <dd className="font-medium text-white mt-0.5">{selectedEngine.cylinders}</dd>
                </div>
                <div>
                  <dt className="text-[#C4C4D4]/80">Displacement</dt>
                  <dd className="font-mono tabular-nums font-medium text-white mt-0.5">{selectedEngine.displacementRange}</dd>
                </div>
                <div>
                  <dt className="text-[#C4C4D4]/80">Horsepower Range</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#38BDF8] mt-0.5">{selectedEngine.horsepowerRange}</dd>
                </div>
                <div>
                  <dt className="text-[#C4C4D4]/80">Torque Output</dt>
                  <dd className="font-mono tabular-nums font-medium text-white mt-0.5">{selectedEngine.torqueRange}</dd>
                </div>
                <div>
                  <dt className="text-[#C4C4D4]/80">Operating RPM</dt>
                  <dd className="font-mono tabular-nums font-medium text-white mt-0.5">{selectedEngine.rpmRange}</dd>
                </div>
                <div>
                  <dt className="text-[#C4C4D4]/80">Fuel / Energy Usage</dt>
                  <dd className="font-medium text-white mt-0.5">{selectedEngine.fuelConsumption}</dd>
                </div>
              </dl>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#6366F1]/25 text-sm">
                <div>
                  <div className="font-semibold text-[#38BDF8] mb-2">Advantages</div>
                  <ul className="space-y-1.5 text-[#C4C4D4] text-xs">
                    {selectedEngine.advantages.map((adv) => (
                      <li key={adv}>+ {adv}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-amber-400 mb-2">Disadvantages</div>
                  <ul className="space-y-1.5 text-[#C4C4D4] text-xs">
                    {selectedEngine.disadvantages.map((dis) => (
                      <li key={dis}>− {dis}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-[#6366F1]/20 text-xs text-[#C4C4D4] flex flex-wrap justify-between gap-2">
                <span>
                  <strong className="text-white">Common Applications:</strong> {selectedEngine.commonApplications.join(" · ")}
                </span>
                <span className="font-mono text-[#38BDF8]">Benchmark: {selectedEngine.benchmarkExample}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 13 Essential Engine Components */}
        <div className="space-y-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              13 Essential Engine &amp; Drivetrain Components
            </h3>
            <p className="text-sm text-[#C4C4D4]">
              Select any part to inspect how it works, failure symptoms, and estimated replacement cost.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ENGINE_COMPONENTS.map((comp) => (
              <button
                key={comp.id}
                type="button"
                onClick={() => setSelectedComponentId(comp.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  selectedComponent.id === comp.id
                    ? "bg-[#6366F1] text-white border-[#6366F1] shadow-[0_0_14px_rgba(99,102,241,0.4)]"
                    : "bg-[#050505] text-[#C4C4D4] border-[#6366F1]/30 hover:border-[#38BDF8] hover:text-white"
                }`}
              >
                {comp.name}
              </button>
            ))}
          </div>

          <div className="bg-indigo-card border border-[#6366F1]/30 rounded-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-3">
              <div className="text-xs text-[#C4C4D4]">
                {selectedComponent.subsystem} · <span className="text-amber-400 font-medium">{selectedComponent.costStatus} Cost Guide</span>
              </div>
              <h4 className="font-display text-xl font-bold text-white">{selectedComponent.name}</h4>
              <p className="text-sm font-medium text-[#38BDF8]">{selectedComponent.roleSummary}</p>
              <p className="text-sm text-[#C4C4D4] leading-relaxed">{selectedComponent.howItWorks}</p>
              <div className="pt-2 text-xs text-[#C4C4D4]">
                <strong className="text-white">Maintenance Advice:</strong> {selectedComponent.maintenanceNote}
              </div>
            </div>

            <div className="bg-[#050505]/80 border border-[#6366F1]/25 rounded-lg p-4 space-y-4">
              <div>
                <div className="text-xs text-[#C4C4D4]">Estimated Replacement Range</div>
                <div className="font-mono text-base font-bold text-white tabular-nums mt-1">
                  {currency === "INR" ? selectedComponent.replacementCostINR : selectedComponent.replacementCostUSD}
                </div>
                <div className="text-xs text-[#C4C4D4]/75 mt-0.5">
                  {currency === "INR"
                    ? `Global reference: ${selectedComponent.replacementCostUSD}`
                    : `India reference: ${selectedComponent.replacementCostINR}`}
                </div>
              </div>

              <div className="border-t border-[#6366F1]/20 pt-3">
                <div className="text-xs font-semibold text-white mb-1.5">Common Failure Warning Signs</div>
                <ul className="space-y-1 text-xs text-[#C4C4D4]">
                  {selectedComponent.failureSymptoms.map((sym) => (
                    <li key={sym}>· {sym}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
