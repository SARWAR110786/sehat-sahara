"use client";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, localeLabels, type Locale } from "@/i18n/routing";

export default function LangSwitch({ onHero }: { onHero: boolean }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("nav");
  const router = useRouter();
  const path = usePathname();
  return (
    <label className={`relative inline-flex items-center min-h-11 rounded-xl ${onHero ? "hover:bg-white/12" : "hover:bg-alt"}`}>
      <span className="sr-only">{t("language")}</span>
      <select value={locale} onChange={e => router.replace(path, { locale: e.target.value as Locale })}
        className="appearance-none bg-transparent min-h-11 ps-3 pe-7 font-display font-semibold text-[14.5px] cursor-pointer rounded-xl [&>option]:text-ink [&>option]:bg-bg">
        {routing.locales.map(l => <option key={l} value={l} lang={l}>{localeLabels[l]}</option>)}
      </select>
      <svg aria-hidden="true" className="pointer-events-none absolute end-2" width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg>
    </label>
  );
}
