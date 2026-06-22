"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "2-bed in Maravel under $150k",
  "Which projects are Belmara-branded?",
  "What ROI can I expect?",
  "Help me book a viewing",
];

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const history = [...messages, { role: "user", content } as Msg];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.body) throw new Error("no stream");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((m) => {
          const copy = m.slice();
          copy[copy.length - 1] = { role: "assistant", content: acc };
          return copy;
        });
      }
    } catch {
      setMessages((m) => {
        const copy = m.slice();
        copy[copy.length - 1] = {
          role: "assistant",
          content:
            "Sorry — I couldn't reach the assistant just now. Please call +44 20 7946 0188 or email info@solaragroup.com.",
        };
        return copy;
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-gold px-5 py-3.5 text-sm font-semibold text-ink shadow-2xl shadow-ink/30 transition-transform hover:scale-105"
        aria-label={open ? "Close assistant" : "Open property assistant"}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/40" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-ink" />
        </span>
        {open ? "Close" : "Ask Solara AI"}
      </button>

      {open ? (
        <div className="fixed bottom-24 right-5 z-50 flex h-[34rem] w-[min(24rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-cream shadow-2xl shadow-ink/30">
          <div className="flex items-center gap-3 border-b border-ink/10 bg-ink px-5 py-4 text-cream">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-ink">
              S
            </div>
            <div>
              <p className="text-sm font-semibold">Solara Property Assistant</p>
              <p className="text-[0.7rem] text-cream/55">AI · replies in seconds</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
            {messages.length === 0 ? (
              <div className="space-y-4">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm text-ink shadow-sm">
                  Hi 👋 I can help you find the right Solara residence, compare ROI, or book
                  a viewing. What are you looking for?
                </div>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-ink/15 bg-white px-3 py-1.5 text-xs text-ink/75 transition-colors hover:border-gold hover:text-gold-dark"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {messages.map((m, i) => (
              <div
                key={i}
                className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm shadow-sm",
                    m.role === "user"
                      ? "rounded-tr-sm bg-ink text-cream"
                      : "rounded-tl-sm bg-white text-ink",
                  )}
                >
                  {m.content || (
                    <span className="inline-flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/40 [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/40 [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/40" />
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-ink/10 bg-white px-3 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a property…"
              className="flex-1 rounded-full bg-sand/60 px-4 py-2.5 text-sm text-ink outline-none placeholder:text-ink/40 focus:bg-sand"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-colors hover:bg-gold-light disabled:opacity-40"
              aria-label="Send"
            >
              ↑
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
