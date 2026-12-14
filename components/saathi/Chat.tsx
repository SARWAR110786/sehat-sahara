"use client";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { SUGGESTIONS } from "@/lib/saathi-demo";

type Msg = { role: "user" | "assistant"; content: string; urgent?: boolean };

export default function Chat() {
  const t = useTranslations("saathi");
  const locale = useLocale();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { if (msgs.length) list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" }); }, [msgs]);

  async function ask(q: string) {
    const message = q.trim(); if (!message || busy) return;
    setErr(""); setBusy(true); setText("");
    const history = msgs.slice(-10).map(({ role, content }) => ({ role, content }));
    setMsgs(m => [...m, { role: "user", content: message }, { role: "assistant", content: "" }]);
    try {
      const r = await fetch("/api/saathi", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ message, locale, history }) });
      if (r.status === 429) throw new Error("limited");
      if (!r.ok || !r.body) throw new Error("fail");
      const urgent = r.headers.get("x-saathi-urgent") === "1";
      const reader = r.body.getReader(); const dec = new TextDecoder(); let acc = "";
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        acc += dec.decode(value, { stream: true });
        setMsgs(m => { const c = [...m]; c[c.length - 1] = { role: "assistant", content: acc, urgent }; return c; });
      }
    } catch (e) {
      setMsgs(m => m.slice(0, -1));
      setErr(e instanceof Error && e.message === "limited" ? t("limited") : t("error"));
    } finally { setBusy(false); input.current?.focus(); }
  }

  return (
    <div className="flex flex-col h-[min(76vh,760px)] min-h-[520px] rounded-[28px] border border-line bg-card shadow-soft overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-line">
        <span aria-hidden="true" className="relative size-10 rounded-full bg-g grid place-items-center">
          <span className="flex gap-1.5"><i className="block size-1.5 rounded-full bg-white" /><i className="block size-1.5 rounded-full bg-white" /></span>
          <span className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full bg-lime ring-2 ring-card" />
        </span>
        <div className="me-auto"><p className="font-display font-bold leading-tight">Saathi</p><p className="text-[13.5px] text-mute">{t("demoNote")}</p></div>
        {msgs.length > 0 && <button type="button" onClick={() => { setMsgs([]); setErr(""); }} className="min-h-11 px-3 rounded-xl font-display font-semibold text-[14.5px] hover:bg-alt">{t("clear")}</button>}
      </div>

      <div ref={list} className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-4" role="log" aria-live="polite" aria-relevant="additions" aria-busy={busy}>
        <div className="max-w-[85%] rounded-2xl rounded-ss-md bg-alt px-4 py-3">{t("welcome")}</div>
        {msgs.length === 0 && (
          <div className="pt-2">
            <p className="text-[14.5px] text-mute mb-3">{t("suggest")}</p>
            <ul role="list" className="grid gap-2 sm:grid-cols-2">
              {SUGGESTIONS.map(s => (
                <li key={s.label}><button type="button" onClick={() => ask(s.q)} className="w-full text-start min-h-14 rounded-2xl border border-line px-4 py-3 hover:border-g hover:bg-alt transition-colors">
                  <span className="block font-display font-bold text-[14px] text-tint">{s.label}</span><span className="block text-[15.5px]">{s.q}</span>
                </button></li>
              ))}
            </ul>
          </div>
        )}
        {msgs.map((m, i) => m.role === "user" ? (
          <div key={i} className="ms-auto max-w-[85%] w-fit rounded-2xl rounded-se-md bg-g text-white px-4 py-3">{m.content}</div>
        ) : (
          <div key={i} className={`max-w-[85%] rounded-2xl rounded-ss-md px-4 py-3 ${m.urgent ? "bg-[light-dark(#fdecea,#3a1916)] border border-[light-dark(#f2b8b5,#7a2e27)]" : "bg-alt"}`}>
            {m.content || <span className="inline-flex gap-1 py-2" aria-label={t("thinking")}><i className="size-2 rounded-full bg-mute animate-pulse" /><i className="size-2 rounded-full bg-mute animate-pulse [animation-delay:.15s]" /><i className="size-2 rounded-full bg-mute animate-pulse [animation-delay:.3s]" /></span>}
            {m.urgent && m.content && <a href="tel:1122" className="mt-3 btn !min-h-11 !bg-[#c0392b] !text-white">Call 1122</a>}
          </div>
        ))}
        {err && <p role="alert" className="rounded-xl bg-[light-dark(#fdecea,#3a1916)] px-4 py-3 text-[15px]">{err}</p>}
      </div>

      <form className="border-t border-line p-3 sm:p-4" onSubmit={e => { e.preventDefault(); ask(text); }}>
        <div className="flex items-end gap-2 rounded-2xl border border-line bg-bg ps-4 pe-2 py-2 focus-within:border-g">
          <label htmlFor="saathi-input" className="sr-only">{t("placeholder")}</label>
          <textarea id="saathi-input" ref={input} rows={1} value={text} maxLength={800} placeholder={t("placeholder")}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(text); } }}
            className="flex-1 resize-none bg-transparent py-2 text-[17px] outline-none max-h-32" />
          <button type="submit" disabled={busy || !text.trim()} aria-label={t("send")} className="size-11 shrink-0 rounded-full bg-g text-white grid place-items-center disabled:opacity-40">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className="rtl:-scale-x-100"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <p className="mt-2 px-1 text-[13.5px] text-mute">{t("disclaimer")} <a href="tel:1122" className="font-bold text-ink underline">{t("emergency")}</a></p>
      </form>
    </div>
  );
}
