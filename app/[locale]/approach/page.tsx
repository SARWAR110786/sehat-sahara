import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import PageHead from "@/components/ui/PageHead";
import Reveal from "@/components/ui/Reveal";
import Status from "@/components/ui/Status";
import CtaBand from "@/components/ui/CtaBand";
import LangNote from "@/components/ui/LangNote";

export const metadata: Metadata = { title: "Vision and impact", description: "What the Sehat Sahara app should change for people, our Now, Next and Later roadmap, and how we will measure impact honestly.", alternates: { canonical: "/approach" } };

const OUTCOMES = [
  { h: "Someone asks the question they were afraid to ask", p: "In their own language, without giving their name." },
  { h: "A person with a long cough gets tested sooner", p: "Because they know the signs and that testing is often free." },
  { h: "A girl understands her body before puberty", p: "From accurate, gentle information instead of rumours." },
  { h: "People who can't read still get the answer", p: "Through audio and voice, planned for the app." },
  { h: "A family knows which nearby service is real", p: "From a directory we have checked ourselves." },
];

const ROADMAP = [
  { when: "Now", kind: "live" as const, items: ["Saathi web chat with demo answers", "Community consultations and service mapping", "Safety and privacy framework", "Clinical review of Saathi's wording"] },
  { when: "Next", kind: "planned" as const, items: ["Full Saathi model with reviewed answers", "WhatsApp access", "Sindhi content reviewed by native speakers", "First verified service directory"] },
  { when: "Later", kind: "planned" as const, items: ["Sehat Sahara mobile app with audio lessons", "Community health camps with qualified providers", "Optional referral navigation", "Published evaluation of what worked"] },
];

const MEASURES = [
  ["Digital access", "People using Saathi and local-language information"],
  ["Health literacy", "Change in knowledge about HIV, TB and prevention"],
  ["Women's participation", "Women and girls taking part in learning sessions"],
  ["Stigma", "Change in attitudes and willingness to seek help"],
  ["Access to care", "Referrals and connections to qualified providers"],
  ["Community", "Youth advocates, male allies and local partners"],
];

export default async function Approach({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  return (
    <>
      <PageHead eyebrow="Vision and impact" title="From a web chat to a health companion people trust." lede="We are early. This page sets out what we want the Sehat Sahara app to change, the order we plan to build it in, and how we will measure it without overstating anything." />
      <LangNote />

      {/* OUTCOMES: large numbered list */}
      <section className="section" aria-labelledby="out-title">
        <div className="w">
          <h2 id="out-title" className="title max-w-[22ch]">Five things the app should make possible</h2>
          <ol className="mt-12 border-t border-line" role="list">
            {OUTCOMES.map((o, i) => (
              <Reveal as="li" key={o.h} delay={i * .05} className="grid gap-2 md:grid-cols-[80px_1fr_1fr] md:gap-8 py-7 border-b border-line md:items-baseline">
                <span className="font-display font-extrabold text-tint text-2xl">{i + 1}</span>
                <h3 className="font-display font-bold text-[clamp(20px,2.2vw,26px)] leading-snug">{o.h}</h3>
                <p className="text-mute">{o.p}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* NOW / NEXT / LATER: three columns */}
      <section className="section bg-alt border-y border-line" aria-labelledby="road-title">
        <div className="w">
          <p className="eyebrow">Roadmap</p>
          <h2 id="road-title" className="title mt-4">Now, next, later</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {ROADMAP.map((r, i) => (
              <Reveal key={r.when} delay={i * .08} className={`rounded-3xl p-7 md:p-8 ${i === 0 ? "bg-g text-white" : "bg-card border border-line"}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display font-extrabold text-[30px]">{r.when}</h3>
                  {i === 0 ? <span className="tag bg-white/15 text-white">In progress</span> : <Status kind={r.kind} />}
                </div>
                <ul className="mt-6 space-y-3" role="list">
                  {r.items.map(x => <li key={x} className={`ps-4 border-s-2 ${i === 0 ? "border-lime" : "border-line"}`}>{x}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MEASURES: table */}
      <section className="section" aria-labelledby="impact-title">
        <div className="w grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 id="impact-title" className="title">How we will measure impact</h2>
            <p className="mt-5 text-mute text-[18px] max-w-[44ch]">Website visits and chat counts are not impact. We will publish verified reach and outcome figures as our programmes run, and we will never present a target as a result.</p>
          </div>
          <div className="overflow-x-auto rounded-3xl border border-line">
            <table className="w-full text-start">
              <caption className="sr-only">Impact areas and what we will measure</caption>
              <thead className="bg-alt"><tr><th scope="col" className="text-start p-5 font-display">Area</th><th scope="col" className="text-start p-5 font-display">What we will measure</th></tr></thead>
              <tbody>{MEASURES.map(([a, b]) => <tr key={a} className="border-t border-line"><th scope="row" className="text-start p-5 font-display font-bold align-top">{a}</th><td className="p-5 text-mute">{b}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PRIVACY PROMISES: plain-language commitments */}
      <section className="section pt-0" aria-labelledby="priv-title">
        <div className="w">
          <div className="rounded-[28px] bg-[#0b3d22] text-white p-8 md:p-12 grid gap-10 md:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 id="priv-title" className="title text-white">How we handle your data</h2>
              <Link href="/privacy" className="mt-6 inline-flex min-h-11 items-center font-display font-bold underline underline-offset-4">Read the full privacy policy</Link>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2" role="list">
              <li><b className="font-display text-lime">No account needed.</b><br /><span className="text-[#d6f1e1]">You can use Saathi without giving your name, phone number or email.</span></li>
              <li><b className="font-display text-lime">Chats are not stored.</b><br /><span className="text-[#d6f1e1]">The current demo does not save what you type after it replies.</span></li>
              <li><b className="font-display text-lime">We never sell health data.</b><br /><span className="text-[#d6f1e1]">Not to advertisers, not to anyone.</span></li>
              <li><b className="font-display text-lime">You always know it is AI.</b><br /><span className="text-[#d6f1e1]">Saathi says clearly that it is not a person and not a doctor.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
