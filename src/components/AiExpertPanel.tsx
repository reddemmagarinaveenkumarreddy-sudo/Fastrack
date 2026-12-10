import { useEffect, useRef, useState } from "react";
import { X, Send, Loader2, ExternalLink, Bot } from "lucide-react";
import type { CurrencyCode, GroundingSource, MarketCountry } from "../types/automotive";

export interface ChatEntry {
  id: string;
  role: "user" | "model";
  text: string;
  sources?: GroundingSource[];
  retrievedAt?: string;
  country?: string;
  currency?: string;
}

interface AiExpertPanelProps {
  open: boolean;
  country: MarketCountry;
  currency: CurrencyCode;
  initialQuestion?: string | null;
  onClearInitialQuestion: () => void;
  onClose: () => void;
}

const SAMPLE_QUESTIONS = [
  "Tell me about all BMW cars",
  "Explain how a V8 engine works",
  "What is a turbocharger?",
  "How much does a Toyota engine cost?",
  "What is the difference between V6 and V8?",
  "How does a diesel engine work?",
  "Compare petrol and electric cars",
  "How much does it cost to maintain a luxury car?",
  "Which engine is used in Lamborghini Revuelto?",
];

export function AiExpertPanel({
  open,
  country,
  currency,
  initialQuestion,
  onClearInitialQuestion,
  onClose,
}: AiExpertPanelProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatEntry[]>([
    {
      id: "welcome",
      role: "model",
      text: "Ask me about any car brand, engine architecture, repair or replacement cost, fuel vs EV comparison, or automotive engineering principle. Verified specs and regional prices are sourced via live web grounding without fabricating figures.",
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  async function submitQuestion(rawQuestion: string) {
    const q = rawQuestion.trim();
    if (!q || loading) return;

    const userMsg: ChatEntry = {
      id: `u-${Date.now()}`,
      role: "user",
      text: q,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const resp = await fetch("/api/ai/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          country,
          currency,
          history: nextHistory.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || "Unable to complete automotive search.");
        return;
      }

      const modelMsg: ChatEntry = {
        id: `m-${Date.now()}`,
        role: "model",
        text: data.answer,
        sources: data.sources,
        retrievedAt: data.retrievedAt,
        country: data.country,
        currency: data.currency,
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch {
      setError("Network connection interrupted while contacting AI Car Expert.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (open && initialQuestion) {
      const q = initialQuestion;
      onClearInitialQuestion();
      submitQuestion(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialQuestion]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050505]/75 backdrop-blur-md flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="AI Car Expert Assistant"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#050505] w-full max-w-2xl h-full flex flex-col border-l border-[#6366F1]/40 shadow-[-12px_0_50px_rgba(99,102,241,0.28)]">
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-[#15102E] border-b border-[#6366F1]/30 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#6366F1]/20 border border-[#6366F1]/50 flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5 text-[#6366F1]" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">AI Car Expert Assistant</h2>
              <p className="text-xs text-[#C4C4D4]">
                Market context: {country} ({currency}) · Grounded automotive lookup
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Car Expert"
            className="p-2 text-[#C4C4D4] hover:text-white hover:bg-[#1B1740] rounded-lg cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Suggested Prompts Strip */}
        <div className="px-6 py-3 bg-[#0B091A] border-b border-[#6366F1]/20 shrink-0">
          <div className="text-xs font-medium text-[#C4C4D4] mb-2">Suggested questions</div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {SAMPLE_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={loading}
                onClick={() => submitQuestion(q)}
                className="px-3 py-1.5 text-xs bg-[#15102E] border border-[#6366F1]/30 hover:border-[#38BDF8] hover:text-[#38BDF8] text-[#C4C4D4] rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation Background: Deep Black #050505 */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-[#050505]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col transition-opacity duration-200 ${
                msg.role === "user" ? "items-end" : "items-start"
              }`}
            >
              {msg.role === "model" && (
                <div className="flex items-center gap-1.5 text-xs text-[#6366F1] font-medium mb-1.5">
                  <Bot className="w-3.5 h-3.5 text-[#6366F1]" aria-hidden="true" />
                  <span>AI Car Expert</span>
                </div>
              )}

              <div
                className={`max-w-[92%] rounded-xl px-4 py-3 text-sm leading-relaxed text-white ${
                  msg.role === "user"
                    ? "bg-[#26205A] border border-[#6366F1]/60 shadow-[0_0_16px_rgba(99,102,241,0.2)]"
                    : "bg-[#15102E] border border-[#6366F1]/30"
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {msg.role === "model" && msg.retrievedAt && (
                  <div className="mt-3 pt-2.5 border-t border-[#6366F1]/25 text-xs text-[#C4C4D4] space-y-1.5">
                    <div>
                      Market: {msg.country} ({msg.currency}) · Verified retrieval date: {msg.retrievedAt}
                    </div>
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        <span className="font-medium text-white">Sources:</span>
                        {msg.sources.map((src) => (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline"
                          >
                            <span className="truncate max-w-[180px]">{src.title}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2.5 text-sm text-[#38BDF8] bg-[#15102E] border border-[#38BDF8]/40 rounded-xl px-4 py-3 w-fit shadow-[0_0_18px_rgba(56,189,248,0.2)]">
              <Loader2 className="w-4 h-4 animate-spin text-[#38BDF8]" />
              <span>Verifying automotive specifications &amp; market costs...</span>
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-950/60 border border-red-500/40 rounded-lg text-sm text-red-200">
              {error}
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitQuestion(input);
          }}
          className="p-4 border-t border-[#6366F1]/30 bg-[#15102E] flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about any car, engine, repair cost, or comparison..."
            className="flex-1 px-4 py-2.5 text-sm bg-[#050505] border border-[#6366F1]/45 rounded-lg text-white placeholder:text-[#C4C4D4]/60 focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40 focus:border-[#38BDF8]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#6366F1] hover:bg-[#5558E6] hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] disabled:opacity-50 rounded-lg transition-all cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
            <span>Ask</span>
          </button>
        </form>
      </div>
    </div>
  );
}
