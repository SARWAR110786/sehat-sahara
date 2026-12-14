import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ur-Latn", "sd"],
  defaultLocale: "en",
  localePrefix: { mode: "as-needed", prefixes: { "ur-Latn": "/roman", sd: "/sd" } },
});

export type Locale = (typeof routing.locales)[number];
export const rtlLocales: Locale[] = ["sd"];
export const localeLabels: Record<Locale, string> = { en: "English", "ur-Latn": "Roman Urdu", sd: "سنڌي" };
