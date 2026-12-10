import { useState } from "react";
import { EDUCATION_TOPICS } from "../data/educationCatalog";
import type { EducationTopic } from "../types/automotive";

function EducationDiagram({ kind }: { kind: EducationTopic["diagramKind"] }) {
  if (kind === "gearbox-ratios") {
    return (
      <svg viewBox="0 0 360 150" className="w-full h-40 bg-[#050505] border border-[#6366F1]/30 rounded-lg" role="img" aria-label="Gearbox torque vs speed ratio diagram">
        <circle cx="85" cy="75" r="22" fill="#15102E" stroke="#38BDF8" strokeWidth="2" />
        <text x="85" y="79" textAnchor="middle" fontSize="9" fill="#38BDF8" fontWeight="700">ENGINE</text>
        <circle cx="155" cy="75" r="36" fill="#1B1740" stroke="#6366F1" strokeWidth="2" />
        <text x="155" y="79" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="700">1st GEAR (TORQUE)</text>
        <circle cx="255" cy="75" r="18" fill="#15102E" stroke="#38BDF8" strokeWidth="2" />
        <text x="255" y="79" textAnchor="middle" fontSize="9" fill="#38BDF8" fontWeight="700">6th</text>
        <line x1="107" y1="75" x2="119" y2="75" stroke="#38BDF8" strokeWidth="3" />
        <line x1="191" y1="75" x2="237" y2="75" stroke="#6366F1" strokeWidth="3" />
        <text x="180" y="138" textAnchor="middle" fontSize="9.5" fill="#C4C4D4" fontWeight="600">
          LOW GEAR = HIGH PULLING FORCE · HIGH GEAR = LOW HIGHWAY RPM
        </text>
      </svg>
    );
  }
  if (kind === "braking-abs") {
    return (
      <svg viewBox="0 0 360 150" className="w-full h-40 bg-[#050505] border border-[#6366F1]/30 rounded-lg" role="img" aria-label="Disc brake and ABS hydraulic diagram">
        <rect x="35" y="55" width="70" height="40" rx="4" fill="#15102E" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="70" y="79" textAnchor="middle" fontSize="9" fill="#38BDF8" fontWeight="700">ABS PUMP</text>
        <line x1="105" y1="75" x2="175" y2="75" stroke="#F97316" strokeWidth="3" />
        <circle cx="235" cy="75" r="42" fill="#1B1740" stroke="#6366F1" strokeWidth="2" />
        <circle cx="235" cy="75" r="16" fill="#050505" stroke="#38BDF8" strokeWidth="1.5" />
        <rect x="175" y="55" width="26" height="40" rx="3" fill="#EA580C" />
        <text x="188" y="45" textAnchor="middle" fontSize="9" fill="#FB923C" fontWeight="700">CALIPER</text>
        <text x="180" y="138" textAnchor="middle" fontSize="9.5" fill="#C4C4D4" fontWeight="600">
          HYDRAULIC CLAMPING + 15x/SEC ABS PULSE PREVENTS SKIDDING
        </text>
      </svg>
    );
  }
  if (kind === "ev-architecture" || kind === "hybrid-split") {
    return (
      <svg viewBox="0 0 360 150" className="w-full h-40 bg-[#050505] border border-[#6366F1]/30 rounded-lg" role="img" aria-label="Electric and hybrid energy flow">
        <rect x="30" y="45" width="84" height="50" rx="5" fill="#15102E" stroke="#6366F1" strokeWidth="1.5" />
        <text x="72" y="74" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="700">
          {kind === "ev-architecture" ? "HV BATTERY" : "PETROL + BATTERY"}
        </text>
        <rect x="142" y="50" width="76" height="40" rx="5" fill="#1B1740" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="180" y="74" textAnchor="middle" fontSize="9" fill="#38BDF8" fontWeight="700">
          {kind === "ev-architecture" ? "SiC INVERTER" : "POWER SPLIT"}
        </text>
        <circle cx="290" cy="70" r="28" fill="#15102E" stroke="#38BDF8" strokeWidth="2" />
        <text x="290" y="74" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="700">WHEELS</text>
        <line x1="114" y1="70" x2="142" y2="70" stroke="#6366F1" strokeWidth="2.5" />
        <line x1="218" y1="70" x2="262" y2="70" stroke="#38BDF8" strokeWidth="2.5" />
        <text x="180" y="136" textAnchor="middle" fontSize="9.5" fill="#C4C4D4" fontWeight="600">
          REGENERATIVE BRAKING RECOVERS KINETIC ENERGY BACK TO BATTERY
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 150" className="w-full h-40 bg-[#050505] border border-[#6366F1]/30 rounded-lg" role="img" aria-label="Vehicle drivetrain and chassis energy flow">
      <rect x="24" y="50" width="70" height="44" rx="4" fill="#15102E" stroke="#38BDF8" strokeWidth="1.5" />
      <text x="59" y="76" textAnchor="middle" fontSize="9" fill="#38BDF8" fontWeight="700">ENERGY</text>
      <rect x="114" y="50" width="74" height="44" rx="4" fill="#1B1740" stroke="#6366F1" strokeWidth="1.5" />
      <text x="151" y="76" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="700">POWERPLANT</text>
      <rect x="208" y="50" width="66" height="44" rx="4" fill="#1B1740" stroke="#6366F1" strokeWidth="1.5" />
      <text x="241" y="76" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="700">GEARBOX</text>
      <circle cx="316" cy="72" r="22" fill="#15102E" stroke="#38BDF8" strokeWidth="2" />
      <text x="316" y="76" textAnchor="middle" fontSize="9" fill="#38BDF8" fontWeight="700">TYRES</text>
      <line x1="94" y1="72" x2="114" y2="72" stroke="#38BDF8" strokeWidth="2.5" />
      <line x1="188" y1="72" x2="208" y2="72" stroke="#6366F1" strokeWidth="2.5" />
      <line x1="274" y1="72" x2="294" y2="72" stroke="#38BDF8" strokeWidth="2.5" />
      <text x="180" y="136" textAnchor="middle" fontSize="9.5" fill="#C4C4D4" fontWeight="600">
        ENERGY STORAGE → TORQUE GENERATION → RATIO CONTROL → ROAD GRIP
      </text>
    </svg>
  );
}

export function EducationSection() {
  const [activeTopicId, setActiveTopicId] = useState<string>(EDUCATION_TOPICS[0].id);
  const topic = EDUCATION_TOPICS.find((t) => t.id === activeTopicId) ?? EDUCATION_TOPICS[0];

  return (
    <section id="education" className="py-16 border-b border-[#6366F1]/20 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 space-y-8">
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-semibold text-[#38BDF8]">05. Car Engineering Education Lab</div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance">
            How Cars, Gearboxes, Brakes, Suspension &amp; EVs Work
          </h2>
          <p className="text-[#C4C4D4] text-sm md:text-base leading-relaxed">
            Clear, plain-English guides with schematic diagrams and real car examples covering every major vehicle system and maintenance rule.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-1.5">
            {EDUCATION_TOPICS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTopicId(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-all cursor-pointer ${
                  topic.id === item.id
                    ? "bg-[#6366F1] text-white border-[#6366F1] shadow-[0_0_16px_rgba(99,102,241,0.4)]"
                    : "bg-[#15102E]/70 text-[#C4C4D4] border-[#6366F1]/20 hover:border-[#38BDF8] hover:text-white"
                }`}
              >
                <div className="text-xs opacity-80">0{idx + 1}. {item.readingTime}</div>
                <div className="text-sm font-semibold mt-0.5">{item.title}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-indigo-card border border-[#6366F1]/30 rounded-xl p-6 space-y-6">
            <div className="space-y-2 border-b border-[#6366F1]/20 pb-4">
              <div className="text-xs font-semibold text-[#38BDF8]">{topic.readingTime} · Simple English Guide</div>
              <h3 className="font-display text-2xl font-bold text-white">{topic.title}</h3>
              <p className="text-sm text-[#C4C4D4]">{topic.subtitle}</p>
            </div>

            <EducationDiagram kind={topic.diagramKind} />

            <p className="text-base text-white/95 leading-relaxed">{topic.simpleSummary}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topic.keyPrinciples.map((kp) => (
                <div key={kp.title} className="bg-[#050505]/75 border border-[#6366F1]/25 rounded-lg p-4 space-y-1">
                  <div className="text-sm font-semibold text-white">{kp.title}</div>
                  <p className="text-xs text-[#C4C4D4] leading-relaxed">{kp.detail}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#6366F1]/20 text-xs">
              <div className="space-y-1.5">
                <div className="font-semibold text-white text-sm">Real Car Examples</div>
                <ul className="space-y-1 text-[#C4C4D4]">
                  {topic.realWorldExamples.map((ex) => (
                    <li key={ex}>· {ex}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-1.5">
                <div className="font-semibold text-[#38BDF8] text-sm">Practical Maintenance Tip</div>
                <ul className="space-y-1 text-[#C4C4D4]">
                  {topic.maintenanceTips.map((tip) => (
                    <li key={tip}>· {tip}</li>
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
