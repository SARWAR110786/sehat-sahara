import { NextResponse } from "next/server";
import { z } from "zod";
import { demoReply } from "@/lib/saathi-demo";
import { rateLimit, clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Body = z.object({
  message: z.string().trim().min(1).max(800),
  locale: z.enum(["en", "ur-Latn", "sd"]).optional(),
  history: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(2000) })).max(12).optional(),
});

const enc = new TextEncoder();
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

/** Streams text word by word so the UI feels like a live model. */
function streamText(text: string, urgent = false) {
  return new ReadableStream<Uint8Array>({
    async start(c) {
      const words = text.split(/(\s+)/);
      for (const w of words) { c.enqueue(enc.encode(w)); if (w.trim()) await sleep(28); }
      c.close();
    },
  });
}

/** Optional: forward to an n8n webhook when N8N_WEBHOOK_URL is set (server-side only). */
async function fromN8n(body: z.infer<typeof Body>): Promise<string | null> {
  const url = process.env.N8N_WEBHOOK_URL;
  if (!url) return null;
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 20_000);
  try {
    const r = await fetch(url, {
      method: "POST", signal: ctrl.signal,
      headers: { "content-type": "application/json", ...(process.env.N8N_WEBHOOK_SECRET ? { "x-saathi-secret": process.env.N8N_WEBHOOK_SECRET } : {}) },
      body: JSON.stringify({ message: body.message, locale: body.locale ?? "ur-Latn", history: body.history ?? [] }),
    });
    if (!r.ok) return null;
    const ct = r.headers.get("content-type") ?? "";
    if (ct.includes("json")) { const j = await r.json(); return String(j.reply ?? j.output ?? j.text ?? "").trim() || null; }
    return (await r.text()).trim() || null;
  } catch { return null; } finally { clearTimeout(t); }
}

export async function POST(req: Request) {
  const rl = rateLimit(`saathi:${clientIp(req.headers)}`, 20, 60_000);
  if (!rl.ok) return NextResponse.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });

  let body: z.infer<typeof Body>;
  try { body = Body.parse(await req.json()); }
  catch { return NextResponse.json({ error: "bad_request" }, { status: 400 }); }

  // Safety first: emergency wording is always answered locally, never delayed by a remote call.
  const local = demoReply(body.message);
  let text = local.text, source = "demo";
  if (!local.urgent) { const remote = await fromN8n(body); if (remote) { text = remote; source = "n8n"; } }

  return new Response(streamText(text, local.urgent), {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-saathi-source": source, "x-saathi-urgent": local.urgent ? "1" : "0" },
  });
}

export function GET() { return NextResponse.json({ error: "method_not_allowed" }, { status: 405 }); }
