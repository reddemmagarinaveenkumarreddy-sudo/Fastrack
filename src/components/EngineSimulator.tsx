import { useEffect, useState } from "react";
import { Play, Pause, SkipForward, RotateCcw } from "lucide-react";

const STROKES = [
  {
    index: 0,
    name: "1. Intake Stroke",
    crankAngle: "0° – 180°",
    pistonDirection: "Moving Downward",
    intakeValve: "OPEN",
    exhaustValve: "CLOSED",
    sparkState: "OFF",
    simpleText:
      "The piston slides down like pulling a syringe plunger, sucking fresh air and atomized fuel mist in through the open intake valve.",
    advancedText:
      "Negative pressure differential draws air-fuel charge (or pure air in GDI/Diesel) past the intake valve at ~0.8–0.95 bar (or >1.5 bar when boosted).",
    chamberColor: "rgba(56, 189, 248, 0.32)",
  },
  {
    index: 1,
    name: "2. Compression Stroke",
    crankAngle: "180° – 360°",
    pistonDirection: "Moving Upward",
    intakeValve: "CLOSED",
    exhaustValve: "CLOSED",
    sparkState: "ARMED",
    simpleText:
      "Both valves seal shut. The rising piston squeezes the trapped air-fuel mixture tightly into a small space at the top, heating it up.",
    advancedText:
      "Adiabatic compression raises gas temperature and pressure (typical 10:1 petrol ratio, 16:1–20:1 diesel ratio) for rapid flame-front propagation.",
    chamberColor: "rgba(99, 102, 241, 0.42)",
  },
  {
    index: 2,
    name: "3. Power (Combustion) Stroke",
    crankAngle: "360° – 540°",
    pistonDirection: "Driven Downward",
    intakeValve: "CLOSED",
    exhaustValve: "CLOSED",
    sparkState: "FIRING",
    simpleText:
      "The spark plug fires (or diesel auto-ignites). Rapidly expanding hot gases slam the piston downward, turning the crankshaft to drive your wheels.",
    advancedText:
      "Peak cylinder pressures hit 60–110+ bar shortly after Top Dead Center, applying torque to the crankshaft journal via the connecting rod.",
    chamberColor: "rgba(249, 115, 22, 0.48)",
  },
  {
    index: 3,
    name: "4. Exhaust Stroke",
    crankAngle: "540° – 720°",
    pistonDirection: "Moving Upward",
    intakeValve: "CLOSED",
    exhaustValve: "OPEN",
    sparkState: "OFF",
    simpleText:
      "The exhaust valve opens and the rising piston sweeps burnt smoke out toward the catalytic converter, turbocharger, and tailpipe.",
    advancedText:
      "Scavenging clears residual exhaust gases so the next 720° cycle begins cleanly; variable valve timing overlaps intake/exhaust briefly at TDC.",
    chamberColor: "rgba(196, 196, 212, 0.24)",
  },
];

export function EngineSimulator({ level }: { level: "simple" | "advanced" }) {
  const [strokeIdx, setStrokeIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [rpm, setRpm] = useState(1800);

  useEffect(() => {
    if (!playing) return;
    const intervalMs = Math.max(320, Math.round(1600 - (rpm / 7000) * 1250));
    const timer = window.setInterval(() => {
      setStrokeIdx((prev) => (prev + 1) % 4);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, rpm]);

  const stroke = STROKES[strokeIdx];
  const pistonY = strokeIdx === 0 || strokeIdx === 2 ? 190 : 120;
  const crankDeg = strokeIdx * 90;
  const intakeOpen = stroke.intakeValve === "OPEN";
  const exhaustOpen = stroke.exhaustValve === "OPEN";
  const sparkFiring = stroke.sparkState === "FIRING";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-indigo-card border border-[#6366F1]/30 rounded-xl p-6">
      {/* Left Interactive Canvas Zone */}
      <div className="lg:col-span-7 bg-[#050505] border border-[#6366F1]/25 rounded-lg p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div>
            <div className="text-xs font-medium text-[#38BDF8]">Interactive 4-Stroke Engine Simulator</div>
            <h4 className="font-display text-lg font-semibold text-white">{stroke.name}</h4>
          </div>
          <div className="font-mono text-xs tabular-nums text-[#C4C4D4] bg-[#15102E] border border-[#6366F1]/35 rounded-md px-2.5 py-1">
            {rpm.toLocaleString()} RPM · Crank {stroke.crankAngle}
          </div>
        </div>

        <div className="flex items-center justify-center py-2">
          <svg
            viewBox="0 0 420 340"
            className="w-full max-w-[420px] h-auto"
            role="img"
            aria-label={`Animated cross section showing ${stroke.name}`}
          >
            {/* Cylinder outer block */}
            <rect x="115" y="65" width="190" height="190" rx="6" fill="#15102E" stroke="#6366F1" strokeWidth="1.8" />
            {/* Combustion chamber interior */}
            <rect x="135" y="80" width="150" height="165" fill="#080716" stroke="#6366F1" strokeOpacity="0.45" strokeWidth="1.5" />

            {/* Chamber gas state */}
            <rect
              x="136"
              y="81"
              width="148"
              height={Math.max(12, pistonY - 81)}
              fill={stroke.chamberColor}
              style={{ transition: "height 260ms ease, fill 220ms ease" }}
            />

            {/* Intake Port */}
            <path d="M 65 72 L 155 72 L 155 92 L 65 92 Z" fill="#15102E" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.5" />
            <text x="70" y="65" fontSize="10" fill="#38BDF8" fontWeight="600">AIR + FUEL IN</text>

            {/* Exhaust Port */}
            <path d="M 265 72 L 355 72 L 355 92 L 265 92 Z" fill="#15102E" stroke="#6366F1" strokeOpacity="0.55" strokeWidth="1.5" />
            <text x="275" y="65" fontSize="10" fill="#C4C4D4" fontWeight="600">EXHAUST OUT</text>

            {/* Intake Valve */}
            <g style={{ transform: `translateY(${intakeOpen ? 14 : 0}px)`, transition: "transform 180ms ease" }}>
              <line x1="165" y1="36" x2="165" y2="82" stroke="#C4C4D4" strokeWidth="4" />
              <path d="M 148 82 L 182 82 L 176 87 L 154 87 Z" fill={intakeOpen ? "#38BDF8" : "#6366F1"} />
            </g>

            {/* Exhaust Valve */}
            <g style={{ transform: `translateY(${exhaustOpen ? 14 : 0}px)`, transition: "transform 180ms ease" }}>
              <line x1="255" y1="36" x2="255" y2="82" stroke="#C4C4D4" strokeWidth="4" />
              <path d="M 238 82 L 272 82 L 266 87 L 244 87 Z" fill={exhaustOpen ? "#F97316" : "#6366F1"} />
            </g>

            {/* Camshafts */}
            <circle cx="165" cy="28" r="11" fill="#1B1740" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="255" cy="28" r="11" fill="#1B1740" stroke="#6366F1" strokeWidth="1.5" />
            <text x="210" y="22" textAnchor="middle" fontSize="9" fill="#C4C4D4" fontWeight="600">CAMSHAFTS</text>

            {/* Spark Plug */}
            <rect x="204" y="42" width="12" height="38" rx="2" fill="#1B1740" stroke="#C4C4D4" strokeWidth="1.5" />
            <rect x="206" y="34" width="8" height="10" fill="#38BDF8" />
            <line x1="210" y1="80" x2="210" y2="87" stroke="#FFFFFF" strokeWidth="2" />
            {sparkFiring && (
              <g>
                <circle cx="210" cy="92" r="18" fill="#38BDF8" opacity="0.38" />
                <polygon points="210,83 203,95 211,94 207,106 218,92 210,93" fill="#FBBF24" />
              </g>
            )}

            {/* Piston Head */}
            <g style={{ transform: `translateY(${pistonY}px)`, transition: "transform 260ms cubic-bezier(0.16, 1, 0.3, 1)" }}>
              <rect x="139" y="0" width="142" height="44" rx="4" fill="#29235C" stroke="#38BDF8" strokeWidth="1.8" />
              <line x1="139" y1="9" x2="281" y2="9" stroke="#6366F1" strokeWidth="2" />
              <line x1="139" y1="16" x2="281" y2="16" stroke="#6366F1" strokeWidth="2" />
              <circle cx="210" cy="28" r="7" fill="#38BDF8" />
              <text x="210" y="39" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="700">PISTON</text>
            </g>

            {/* Connecting Rod */}
            <line
              x1="210"
              y1={pistonY + 28}
              x2={210 + Math.sin((crankDeg * Math.PI) / 180) * 18}
              y2="290"
              stroke="#818CF8"
              strokeWidth="10"
              strokeLinecap="round"
              style={{ transition: "all 260ms ease" }}
            />

            {/* Crankcase & Crankshaft */}
            <circle cx="210" cy="292" r="34" fill="#15102E" stroke="#6366F1" strokeWidth="2" />
            <circle
              cx={210 + Math.sin((crankDeg * Math.PI) / 180) * 18}
              cy={292 - Math.cos((crankDeg * Math.PI) / 180) * 18}
              r="8"
              fill="#38BDF8"
              style={{ transition: "all 260ms ease" }}
            />
            <circle cx="210" cy="292" r="6" fill="#FFFFFF" />
            <text x="210" y="336" textAnchor="middle" fontSize="10" fill="#C4C4D4" fontWeight="600">CRANKSHAFT</text>

            <text x="318" y="162" fontSize="11" fill="#FFFFFF" fontWeight="600">
              {stroke.pistonDirection}
            </text>
          </svg>
        </div>

        {/* Playback Controls */}
        <div className="pt-3 border-t border-[#6366F1]/25 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#6366F1] hover:bg-[#5558E6] hover:shadow-[0_0_14px_rgba(56,189,248,0.4)] text-white rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? "Pause" : "Play"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStrokeIdx((prev) => (prev + 1) % 4);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#050505] border border-[#6366F1]/40 hover:border-[#38BDF8] text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <SkipForward className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Step Stroke</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStrokeIdx(0);
                setRpm(1800);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#050505] border border-[#6366F1]/40 hover:border-[#38BDF8] text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#C4C4D4]" />
              <span>Reset</span>
            </button>
          </div>

          <label className="flex items-center gap-3 text-xs text-[#C4C4D4]">
            <span className="font-medium whitespace-nowrap text-white">Engine Speed: {rpm.toLocaleString()} RPM</span>
            <input
              type="range"
              min={800}
              max={7000}
              step={200}
              value={rpm}
              onChange={(e) => setRpm(Number(e.target.value))}
              className="w-28 accent-[#38BDF8] cursor-pointer"
            />
          </label>
        </div>
      </div>

      {/* Right Concept & Stroke Deck */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
            {STROKES.map((s) => (
              <button
                key={s.index}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStrokeIdx(s.index);
                }}
                className={`px-3 py-2 text-xs font-medium text-left rounded-lg border transition-all cursor-pointer ${
                  strokeIdx === s.index
                    ? "bg-[#6366F1] text-white border-[#6366F1] shadow-[0_0_14px_rgba(99,102,241,0.45)]"
                    : "bg-[#050505]/70 text-[#C4C4D4] border-[#6366F1]/25 hover:border-[#38BDF8] hover:text-white"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>

          <div className="border-t border-[#6366F1]/25 pt-4 space-y-2">
            <div className="text-xs font-semibold text-[#38BDF8]">
              {level === "simple" ? "Beginner Explanation" : "Engineering Cycle Details"}
            </div>
            <p className="text-sm text-[#C4C4D4] leading-relaxed">
              {level === "simple" ? stroke.simpleText : stroke.advancedText}
            </p>
          </div>
        </div>

        <dl className="divide-y divide-[#6366F1]/20 border border-[#6366F1]/25 rounded-lg px-4 text-sm bg-[#050505]/75">
          <div className="py-2.5 flex justify-between">
            <dt className="text-[#C4C4D4]">Intake Valve</dt>
            <dd className={`font-mono font-semibold ${intakeOpen ? "text-[#38BDF8]" : "text-white"}`}>
              {stroke.intakeValve}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-[#C4C4D4]">Exhaust Valve</dt>
            <dd className={`font-mono font-semibold ${exhaustOpen ? "text-amber-400" : "text-white"}`}>
              {stroke.exhaustValve}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-[#C4C4D4]">Ignition / Spark Plug</dt>
            <dd className={`font-mono font-semibold ${sparkFiring ? "text-[#38BDF8]" : "text-white"}`}>
              {stroke.sparkState}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-[#C4C4D4]">Piston Motion</dt>
            <dd className="font-medium text-white">{stroke.pistonDirection}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
