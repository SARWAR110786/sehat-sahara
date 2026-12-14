import { getLocale, getTranslations } from "next-intl/server";

/* Honest note on pages whose long-form content is still English-only */
export default async function LangNote() {
  const locale = await getLocale();
  if (locale === "en") return null;
  const t = await getTranslations("lang");
  return <p className="w mt-6"><span className="inline-block rounded-xl bg-alt border border-line px-4 py-3 text-[15px] text-mute">{t("note")}</span></p>;
}
