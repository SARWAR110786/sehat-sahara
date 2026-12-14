import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";
import en from "../messages/en.json";

type Msgs = Record<string, unknown>;
const isObj = (v: unknown): v is Msgs => typeof v === "object" && v !== null && !Array.isArray(v);
/* English fills any key a translation has not covered yet */
function merge(base: Msgs, over: Msgs): Msgs {
  const out: Msgs = { ...base };
  for (const k of Object.keys(over)) out[k] = isObj(base[k]) && isObj(over[k]) ? merge(base[k] as Msgs, over[k] as Msgs) : over[k];
  return out;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const own = locale === "en" ? {} : (await import(`../messages/${locale}.json`)).default;
  return { locale, messages: merge(en as Msgs, own as Msgs) };
});
