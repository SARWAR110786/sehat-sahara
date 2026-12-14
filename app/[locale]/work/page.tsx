import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import PageHead from "@/components/ui/PageHead";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import LangNote from "@/components/ui/LangNote";
import { STATS, TB_STUDY } from "@/lib/site";

export const metadata: Metadata = { title: "Our work", description: "Why health conversations are hard in rural Sindh, the evidence behind it, and the four areas Sehat Sahara AI works on.", alternates: { canonical: "/work" } };

const AREAS = [
  { h: "Digital health inclusion", p: "Reliable health information through Saathi on the web now, and later on WhatsApp, written in simple Sindhi, Urdu and Roman Urdu for rural women and young people.", img: "/media/clip-0767.jpg", alt: "Registration desk at a hospital in Sindh" },
  { h: "HIV, AIDS and TB awareness", p: "Clear facts that replace myths, encouragement to test early, and language that never shames people living with HIV or TB.", img: "/media/clip-0773.jpg", alt: "A health worker reviewing a chest X-ray" },
  { h: "Women's and adolescent health", p: "Open, private conversations about periods, puberty, hygiene, reproductive health, nutrition and wellbeing.", img: "/media/clip-0775.jpg", alt: "Women waiting to be called at a clinic" },
  { h: "Climate, community and health", p: "How floods, extreme heat, unsafe water and displacement affect families' health, and what helps.", img: "/media/clip-0785.jpg", alt: "Families waiting in the heat outside a hospital" },
];

const FEATURES = [
  ["Sindhi first", "Simple language and examples people recognise, in Sindhi, Urdu and Roman Urdu."],
  ["No shame", "No labels, no moral judgement, whatever the question."],
  ["AI for access", "Technology that lowers the barrier to information, never replacing care."],
  ["Women-centred", "Female facilitators and women-friendly spaces for sensitive topics."],
  ["Community trust", "Working alongside health workers, community leaders and local institutions."],
  ["Human connection", "Digital answers linked to real referrals and real people."],
];

/* Fill with real people once they agree to be listed. Empty arrays show an honest note. */
const TEAM: { name: string; role: string; photo?: string }[] = [];
const ADVISORS: { name: string; role: string }[] = [];

export default async function Work({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  return (
    <>
      <PageHead eyebrow="Our work" title="Health is not always an easy conversation in Sindh." lede="Access to care is shaped by more than hospitals. Family decisions, gender norms, money, distance and the fear of being judged all decide whether someone asks for help." />
      <LangNote />

      {/* REALITY: long-form prose, narrow column */}
      <section className="section" aria-labelledby="reality-title">
        <div className="w grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <h2 id="reality-title" className="title lg:sticky lg:top-28 self-start">The reality behind our work</h2>
          <div className="space-y-5 text-[18.5px] leading-[1.7] max-w-[62ch]">
            <p>A woman may know she needs a doctor but wait because she cannot travel without permission or a companion. A teenager may have questions about her body and no one she can ask. A man with a long cough may avoid a TB test because of what it could mean for his work. A person living with HIV may fear rejection more than the illness.</p>
            <p>These are not only gaps in information. They are barriers of trust, dignity and acceptance, and they decide who gets care and when.</p>
            <p className="font-display font-bold text-[22px] text-tint">We want asking about your health to feel safe.</p>
          </div>
        </div>
      </section>

      {/* NUMBERS: each figure links to its source */}
      <section className="section bg-[#0b3d22] text-white" aria-labelledby="numbers-title">
        <div className="w">
          <h2 id="numbers-title" className="title text-white max-w-[20ch]">The numbers behind the challenge</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3" role="list">
            {STATS.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * .08} className="border-t border-white/20 pt-6">
                <p className="font-display font-extrabold text-[clamp(52px,6vw,76px)] leading-none text-lime">{s.n}</p>
                <p className="mt-4 font-display font-bold text-[19px]">{s.label}</p>
                <p className="mt-2 text-[15.5px] text-[#bfe3cf]">{s.note}</p>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-[15px] font-bold underline underline-offset-4 text-white">Source: {s.src}<span className="sr-only"> (opens in a new tab)</span></a>
              </Reveal>
            ))}
          </ul>
          <p className="mt-12 max-w-[70ch] text-[17px] text-[#d6f1e1]">
            On TB, a study of rural women in Tando Allahyar, Sindh, found that household decision-making, disapproval of travelling alone, long journeys, money and too few women health providers all kept women from care.{" "}
            <a href={TB_STUDY.href} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4 text-white">Read the study ({TB_STUDY.src})<span className="sr-only">, opens in a new tab</span></a>
          </p>
        </div>
      </section>

      {/* FOUR AREAS: alternating image and text */}
      <section className="section" aria-labelledby="areas-title">
        <div className="w">
          <p className="eyebrow">What we do</p>
          <h2 id="areas-title" className="title mt-4 max-w-[20ch]">Four areas, one goal</h2>
          <div className="mt-14 space-y-16 md:space-y-24">
            {AREAS.map((a, i) => (
              <Reveal key={a.h} className={`grid gap-8 md:gap-14 md:grid-cols-2 md:items-center`}>
                <div className={`relative aspect-[4/3] overflow-hidden rounded-[24px] ${i % 2 ? "md:order-2" : ""}`}>
                  <Image src={a.img} alt={a.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </div>
                <div>
                  <p className="font-display font-extrabold text-tint text-lg">0{i + 1}</p>
                  <h3 className="mt-2 font-display font-extrabold text-[clamp(26px,3vw,36px)] leading-tight">{a.h}</h3>
                  <p className="mt-4 text-[18px] text-mute max-w-[46ch]">{a.p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH: compact definition list on tinted band */}
      <section className="section bg-alt border-y border-line" aria-labelledby="approach-title">
        <div className="w grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Our approach</p>
            <h2 id="approach-title" className="title mt-4">A place to speak without being judged.</h2>
            <p className="mt-5 text-mute text-[18px] max-w-[48ch]">Health decisions here are tied to family, faith and community. We respect all of that. Our job is to make accurate health knowledge easy to reach, in a way that protects people's privacy and dignity.</p>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {FEATURES.map(([h, p]) => (
              <div key={h} className="border-s-2 border-g ps-5">
                <dt className="font-display font-bold text-[19px]">{h}</dt>
                <dd className="mt-1 text-mute">{p}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* TEAM: slots fill when real people are supplied */}
      <section className="section" aria-labelledby="team-title">
        <div className="w">
          <h2 id="team-title" className="title">The people behind Saathi</h2>
          {TEAM.length === 0 && ADVISORS.length === 0 ? (
            <p className="mt-5 text-mute text-[18px] max-w-[60ch]">We are a youth-led team from Sindh. Team and clinical advisor profiles will appear here once each person has agreed to be named.</p>
          ) : (
            <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
              <ul role="list" className="grid gap-6 sm:grid-cols-2">
                {TEAM.map(p => (
                  <li key={p.name} className="flex items-center gap-4">
                    {p.photo && <Image src={p.photo} alt="" width={72} height={72} className="rounded-full object-cover size-[72px]" />}
                    <div><p className="font-display font-bold">{p.name}</p><p className="text-mute text-[15px]">{p.role}</p></div>
                  </li>
                ))}
              </ul>
              {ADVISORS.length > 0 && (
                <div className="rounded-3xl bg-alt p-7">
                  <h3 className="font-display font-bold text-lg">Advisors</h3>
                  <ul role="list" className="mt-4 space-y-3">{ADVISORS.map(a => <li key={a.name}><b>{a.name}</b><br /><span className="text-mute text-[15px]">{a.role}</span></li>)}</ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
