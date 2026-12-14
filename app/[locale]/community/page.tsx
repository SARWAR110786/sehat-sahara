import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Reveal from "@/components/ui/Reveal";
import Status from "@/components/ui/Status";
import CtaBand from "@/components/ui/CtaBand";
import LangNote from "@/components/ui/LangNote";
import FieldVideo from "@/components/ui/FieldVideo";
import ClipStrip from "@/components/sections/ClipStrip";

export const metadata: Metadata = { title: "Community", description: "Field footage from Sindh, our planned community health camps, why we include men and boys, and the themes we hear.", alternates: { canonical: "/community" } };

const CAMP = [
  "General health awareness and consultations with qualified professionals",
  "HIV and TB awareness, with voluntary testing and referral through authorised providers",
  "Women's health and hygiene education",
  "Preventive screening by qualified providers",
  "Nutrition and adolescent health sessions",
  "Climate and health education",
  "Confidential counselling and referral support",
];

const THEMES = [
  { h: "The question nobody asks", p: "How silence and stigma keep people from reliable information about HIV, AIDS and TB." },
  { h: "When the doctor is far away", p: "Women weighing distance, housework, money and permission before they can reach care." },
  { h: "Health after the floods", p: "What happens to hygiene, sanitation and treatment when homes and livelihoods are lost." },
  { h: "Being heard", p: "How a trusted conversation can change what someone decides to do next." },
];

export default async function Community({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  return (
    <>
      {/* LEAD WITH FIELD FOOTAGE: full-bleed video header */}
      <header className="relative isolate min-h-[min(78vh,720px)] flex items-end text-white overflow-hidden bg-[#04261a]">
        <div className="absolute inset-0 -z-10"><FieldVideo id="0784" label="A family walking from the hospital gate" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#04261a] via-[#04261a]/55 to-[#04261a]/10" />
        <div className="w pb-14 md:pb-20 pt-40">
          <p className="eyebrow !text-lime">Community</p>
          <h1 className="display mt-4 max-w-[17ch] text-white">Care has to reach people where they are.</h1>
          <p className="lede mt-5 !text-[#d6f1e1]">Footage from hospitals and waiting rooms in Sindh, and our plan to bring health information and qualified care closer to villages.</p>
        </div>
      </header>
      <LangNote />

      <section className="section" aria-labelledby="field-title">
        <div className="w">
          <h2 id="field-title" className="title max-w-[22ch]">A day at the hospital</h2>
          <p className="mt-4 text-mute text-[18px] max-w-[56ch]">The long walk in, the wait in the heat, the paperwork. Every step is a reason someone might give up before they are seen.</p>
        </div>
        <ClipStrip />
      </section>

      {/* CAMPS: planned, split layout */}
      <section className="section bg-alt border-y border-line" aria-labelledby="camps-title">
        <div className="w grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <div className="flex items-center gap-3 flex-wrap"><p className="eyebrow">Saathi community health camps</p><Status kind="planned" /></div>
            <h2 id="camps-title" className="title mt-4">From a chat to a real conversation in the village.</h2>
            <p className="mt-5 text-mute text-[18px] max-w-[50ch]">We plan to run camps in underserved villages with qualified providers and recognised health institutions. No camp has taken place yet, and we will only announce one once a provider has confirmed.</p>
          </div>
          <ol className="rounded-3xl bg-card border border-line divide-y divide-line" role="list">
            {CAMP.map((c, i) => (
              <li key={c} className="flex gap-5 p-5 md:px-7">
                <span className="font-display font-extrabold text-tint w-6 shrink-0">{i + 1}</span>
                <span>{c}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHY INCLUDE MEN: quote-led */}
      <section className="section" aria-labelledby="men-title">
        <div className="w grid gap-12 md:grid-cols-[1.1fr_.9fr] md:items-center">
          <Reveal>
            <h2 id="men-title" className="font-display font-extrabold text-[clamp(32px,4.4vw,56px)] leading-[1.05] tracking-tight">Women&apos;s health can&apos;t be solved by working with women alone.</h2>
          </Reveal>
          <Reveal delay={.08} className="space-y-4 text-[18px] text-mute">
            <p>In many homes, husbands, fathers and brothers have a say in health decisions. Men also face stigma and misinformation, especially around TB and HIV.</p>
            <p>So we want men and boys involved as partners in healthier homes and informed choices, without ever weakening women&apos;s privacy or their right to decide.</p>
          </Reveal>
        </div>
      </section>

      {/* THEMES WE HEAR: no invented stories */}
      <section className="section bg-[#0b3d22] text-white" aria-labelledby="themes-title">
        <div className="w">
          <h2 id="themes-title" className="title text-white">Themes we hear</h2>
          <p className="mt-4 text-[#d6f1e1] text-[18px] max-w-[60ch]">We will share personal stories only with informed consent and with names and details changed. Until then, these are the themes that come up again and again.</p>
          <ul className="mt-12 grid gap-px bg-white/15 rounded-3xl overflow-hidden sm:grid-cols-2" role="list">
            {THEMES.map(t => (
              <li key={t.h} className="bg-[#0b3d22] p-8">
                <h3 className="font-display font-bold text-[22px] text-lime">{t.h}</h3>
                <p className="mt-2 text-[#d6f1e1]">{t.p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
