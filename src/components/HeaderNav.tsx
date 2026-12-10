import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";

interface HeaderNavProps {
  onOpenAi: () => void;
}

const NAV_ITEMS = [
  { id: "encyclopedia", label: "Encyclopedia" },
  { id: "engines", label: "Engines" },
  { id: "costs", label: "Costs" },
  { id: "compare", label: "Compare" },
  { id: "education", label: "Learn" },
];

export function HeaderNav({ onOpenAi }: HeaderNavProps) {
  const [activeId, setActiveId] = useState<string>("encyclopedia");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/85 backdrop-blur-xl border-b border-[#6366F1]/25">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark with subtle indigo glow */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 drop-shadow-[0_0_12px_rgba(99,102,241,0.65)] hover:text-[#38BDF8] transition-colors focus-visible:outline-2 focus-visible:outline-[#38BDF8] rounded-sm"
        >
          AI CAR EXPERT
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? "text-white" : "text-[#C4C4D4] hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-0.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-[#6366F1] shadow-[0_0_10px_#6366F1] opacity-100"
                      : "bg-[#38BDF8] opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenAi}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#6366F1] hover:bg-[#5558E6] hover:shadow-[0_0_20px_rgba(56,189,248,0.45)] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ask AI Expert</span>
          </button>
        </div>
      </div>
    </header>
  );
}
