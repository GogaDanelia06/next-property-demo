import Anthropic from "@anthropic-ai/sdk";
import { projects, company } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

type Msg = { role: "user" | "assistant"; content: string };

const MAX_MESSAGES = 10;
const MAX_CONTENT_CHARS = 4000;
const MAX_BODY_BYTES = 32 * 1024; // 32KB

// Naive in-memory per-IP rate limit. Fine for a single-instance demo; swap for
// a durable store (Upstash Redis / Vercel KV) before scaling horizontally.
const RATE_LIMIT = 20; // requests
const RATE_WINDOW_MS = 60_000; // per minute
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string, now: number): boolean {
  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

// Trust nothing from the client: validate role, coerce/clip content, cap count.
function sanitize(raw: unknown): Msg[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: Msg[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") continue;
    const role = (m as { role?: unknown }).role;
    const content = (m as { content?: unknown }).content;
    if (role !== "user" && role !== "assistant") continue;
    if (typeof content !== "string") continue;
    const trimmed = content.trim();
    if (!trimmed) continue;
    cleaned.push({ role, content: trimmed.slice(0, MAX_CONTENT_CHARS) });
  }
  return cleaned.slice(-MAX_MESSAGES);
}

function catalog(): string {
  return projects
    .map(
      (p) =>
        `- ${p.name} (${p.brand}) — ${p.city}, ${p.country}. ${p.category}, ${p.beds}. From $${p.priceFrom.toLocaleString(
          "en-US",
        )}${p.roi ? `, ~${p.roi}% target ROI` : ""}. ${p.status}, ${p.soldPct}% sold, delivery ${p.delivery}.`,
    )
    .join("\n");
}

const SYSTEM = `You are the Solara Property AI assistant on solaragroup.com. Solara develops hotel-branded residences (Belmara, Calvana and its own Solara brand) across Velarra (Maravel, Virenza), the Marran Emirates (Halcyon City) and Zamara (Nuvana City).

Your job: help prospective buyers find the right residence, compare price and ROI, and move them toward booking a viewing or speaking to an advisor (phone ${company.phone}, email ${company.email}).

Rules:
- Recommend ONLY from the catalog below. Never invent projects, prices, or figures.
- Be concise and warm: under ~120 words, short paragraphs or compact bullet lists.
- When relevant, end by offering to book a viewing or connect them with an advisor.
- Respond directly with the final answer — no meta-commentary about your reasoning.
- If asked something off-topic, briefly steer back to Solara residences.

CATALOG:
${catalog()}`;

function demoReply(messages: Msg[]): string {
  const last = [...messages].reverse().find((m) => m.role === "user")?.content.toLowerCase() ?? "";
  const city = ["maravel", "virenza", "halcyon", "zamara", "nuvana"].find((c) => last.includes(c));
  let pool = projects.slice();
  if (city) {
    pool = pool.filter(
      (p) => p.city.toLowerCase().includes(city) || p.country.toLowerCase().includes(city),
    );
  }
  const kMatch = last.match(/\$?\s?(\d{2,4})\s?k/);
  const rawMatch = last.match(/\b(\d{5,7})\b/);
  let budget = NaN;
  if (kMatch) budget = parseInt(kMatch[1], 10) * 1000;
  else if (rawMatch) budget = parseInt(rawMatch[1], 10);
  if (!Number.isNaN(budget)) pool = pool.filter((p) => p.priceFrom <= budget);
  if (last.includes("belmara")) pool = projects.filter((p) => p.brand === "Belmara");
  if (last.includes("calvana")) pool = projects.filter((p) => p.brand === "Calvana");

  const picks = (pool.length ? pool : projects).slice(0, 3);
  const lines = picks
    .map(
      (p) =>
        `• ${p.name} — ${p.city}, from $${p.priceFrom.toLocaleString("en-US")}${p.roi ? ` (~${p.roi}% ROI)` : ""}`,
    )
    .join("\n");

  return `Here are a few Solara residences that could fit:\n${lines}\n\nWould you like me to book a viewing or send full details? You can also reach an advisor at ${company.phone}.`;
}

function streamText(text: string): Response {
  const encoder = new TextEncoder();
  const words = text.split(" ");
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      let i = 0;
      const tick = () => {
        if (i >= words.length) {
          controller.close();
          return;
        }
        controller.enqueue(encoder.encode(words[i] + (i < words.length - 1 ? " " : "")));
        i += 1;
        setTimeout(tick, 16);
      };
      tick();
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function POST(req: Request) {
  // 1. Rate limit (protects the client's Anthropic bill from abuse).
  if (rateLimited(clientIp(req), Date.now())) {
    return new Response("Too many requests. Please slow down.", { status: 429 });
  }

  // 2. Reject oversized bodies (declared and actual).
  const declared = Number(req.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
    return new Response("Request too large.", { status: 413 });
  }

  let messages: Msg[] = [];
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) {
      return new Response("Request too large.", { status: 413 });
    }
    const body = JSON.parse(text) as { messages?: unknown };
    messages = sanitize(body.messages);
  } catch {
    return new Response("Invalid request body.", { status: 400 });
  }

  if (messages.length === 0) {
    return new Response("No message provided.", { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return streamText(demoReply(messages));
  }

  const anthropic = new Anthropic({ apiKey });
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const msgStream = anthropic.messages.stream({
          model: "claude-opus-4-8",
          max_tokens: 700,
          system: SYSTEM,
          messages: messages.map((m) => ({ role: m.role, content: m.content })),
        });
        for await (const event of msgStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
      } catch {
        controller.enqueue(
          encoder.encode(
            `Sorry — I hit a snag. Please call ${company.phone} or email ${company.email}.`,
          ),
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
