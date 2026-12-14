import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import PageHead from "@/components/ui/PageHead";
import Reveal from "@/components/ui/Reveal";
import Status from "@/components/ui/Status";
import LangNote from "@/components/ui/LangNote";
import ContactForm from "@/components/sections/ContactForm";
import { SITE } from "@/lib/site";
import { Link } from "@/i18n/navigation";

export const metadata: Metadata = { title: "Partner with us", description: "Fund or partner with Sehat Sahara AI: Saathi, Sindhi-language health content, and community health camps. Contact our team.", alternates: { canonical: "/partner" } };

const AREAS = [
  { n: "01", h: "Build Saathi responsibly", p: "A reviewed health model, safety testing, WhatsApp and voice access, and Sindhi content checked by native speakers and clinicians.", tag: "pilot" as const },
  { n: "02", h: "Women's and adolescent health education", p: "Learning sessions led by women facilitators on periods, puberty, nutrition and wellbeing, plus HIV and TB stigma reduction.", tag: "planned" as const },
  { n: "03", h: "Camps, referrals and evidence", p: "Community health camps with qualified providers, referral partnerships, and monitoring and evaluation so results can be checked.", tag: "planned" as const },
];

const WHY = [
  ["Local ownership", "The work starts from the realities of rural Sindh and is led by young people from there."],
  ["AI for inclusion", "Technology lowers the barrier to information. It does not replace healthcare."],
  ["Stigma-aware", "We work on the social barriers that standard campaigns often miss."],
  ["Built to adapt", "Digital access, local-language learning and camps can be adapted for other regions."],
];

const FAQ: { q: string; a: string; s: "live" | "planned" | "pilot" | "demo" }[] = [
  { q: "Is Saathi available today?", a: "Yes, as a web chat with demo answers on a small set of topics. The full model with clinically reviewed answers is in development.", s: "demo" },
  { q: "Is Saathi on WhatsApp?", a: "Not yet. WhatsApp access is planned after the web version is reviewed.", s: "planned" },
  { q: "Have you run health camps?", a: "No. Camps are planned with qualified providers. We will not announce one until a provider has confirmed.", s: "planned" },
  { q: "Who reviews the health content?", a: "Clinical review of Saathi's answers is in progress. We will name our reviewer here once they have agreed to be listed.", s: "pilot" },
  { q: "Can I volunteer?", a: "Yes. Use the form below and choose Volunteering. We especially need Sindhi speakers, health workers and researchers.", s: "live" },
];

export default async function Partner({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  return (
    <>
      <PageHead eyebrow="Partner with us" title="Invest in a different approach to community health." lede="We are looking for funders, health providers, researchers and volunteers who believe that care starts with knowledge, dignity and trust." />
      <LangNote />

      {/* THREE INVESTMENT AREAS: stacked rows with big numerals */}
      <section className="section" aria-labelledby="inv-title">
        <div className="w">
          <h2 id="inv-title" className="title">Three areas to invest in</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {AREAS.map((a, i) => (
              <Reveal key={a.n} delay={i * .08} className="relative rounded-[28px] border border-line bg-card p-8 flex flex-col min-h-[320px]">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-display font-extrabold text-[64px] leading-none text-tint/25" aria-hidden="true">{a.n}</span>
                  <Status kind={a.tag} />
                </div>
                <h3 className="mt-auto pt-10 font-display font-extrabold text-[24px] leading-tight">{a.h}</h3>
                <p className="mt-3 text-mute">{a.p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY: two-column split on tint */}
      <section className="section bg-alt border-y border-line" aria-labelledby="why-title">
        <div className="w grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <h2 id="why-title" className="title">Why our approach matters to funders</h2>
          <dl className="grid gap-8 sm:grid-cols-2">
            {WHY.map(([h, p]) => <div key={h}><dt className="font-display font-bold text-[19px]">{h}</dt><dd className="mt-1 text-mute">{p}</dd></div>)}
          </dl>
        </div>
      </section>

      {/* FAQ: native details with status tags */}
      <section className="section" aria-labelledby="faq-title">
        <div className="w grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 id="faq-title" className="title">Questions partners ask</h2>
            <p className="mt-4 text-mute text-[18px]">Each answer shows whether something is live today or still planned.</p>
          </div>
          <div className="border-t border-line">
            {FAQ.map(f => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex items-center justify-between gap-4 min-h-16 py-4 cursor-pointer list-none font-display font-bold text-[19px] [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span aria-hidden="true" className="shrink-0 size-9 rounded-full border border-line inline-flex items-center justify-center transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                </summary>
                <div className="pb-6 -mt-1"><Status kind={f.s} /><p className="mt-3 text-mute max-w-[60ch]">{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section bg-alt border-t border-line" aria-labelledby="contact-title">
        <div className="w grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 id="contact-title" className="title">Talk to our team</h2>
            <p className="mt-4 text-mute text-[18px] max-w-[40ch]">Tell us a little about you and how you&apos;d like to work together. We reply by email.</p>
            {SITE.email && <p className="mt-6">Or write to <a className="font-bold text-tint underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
            {SITE.whatsapp && <p className="mt-2">WhatsApp: <a className="font-bold text-tint underline underline-offset-4" href={`https://wa.me/${SITE.whatsapp}`}>+{SITE.whatsapp}</a></p>}
            <p className="mt-8 rounded-2xl border border-line bg-card p-5 text-[15.5px]"><b>Need health help?</b> This form is for partnerships. For health questions, <Link href="/saathi" className="font-bold text-tint underline">ask Saathi</Link>. In an emergency call <a href="tel:1122" className="font-bold underline">1122</a>.</p>
          </div>
          <div className="relative rounded-[28px] bg-card border border-line p-6 md:p-9"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
