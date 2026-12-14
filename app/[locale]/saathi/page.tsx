import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Chat from "@/components/saathi/Chat";

export const metadata: Metadata = { title: "Talk to Saathi", description: "Ask Saathi privately about TB, HIV, periods, stress or heat. Educational information, not a diagnosis. Emergency: 1122.", alternates: { canonical: "/saathi" } };

export default async function SaathiPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  const t = await getTranslations("saathi");
  return (
    <section className="bg-alt border-b border-line">
      <div className="w py-10 md:py-14 grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow">Saathi</p>
          <h1 className="display mt-3 !text-[clamp(34px,4.2vw,54px)]">{t("title")}</h1>
          <p className="lede mt-4">{t("intro")}</p>
          <ul role="list" className="mt-8 space-y-3 text-[16px]">
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2 size-2 rounded-full bg-g shrink-0" />No name or sign up needed</li>
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2 size-2 rounded-full bg-g shrink-0" />The demo does not save your chat</li>
            <li className="flex gap-3"><span aria-hidden="true" className="mt-2 size-2 rounded-full bg-g shrink-0" />Educational information; clinical review in progress</li>
          </ul>
          <div className="mt-8 rounded-2xl bg-[light-dark(#fdecea,#3a1916)] p-5">
            <p className="font-display font-bold">Saathi is not a doctor.</p>
            <p className="mt-1 text-[15.5px]">It cannot diagnose, prescribe or replace a test. If someone is in danger, call <a href="tel:1122" className="font-bold underline">1122</a> now.</p>
          </div>
          <p className="mt-6 text-[15px] text-mute">Read how we handle data in our <Link href="/privacy" className="underline text-tint font-bold">privacy policy</Link>.</p>
        </div>
        <Chat />
      </div>
    </section>
  );
}
