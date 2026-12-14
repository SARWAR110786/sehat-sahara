import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function CtaBand() {
  const t = await getTranslations("cta");
  const s = await getTranslations("saathi");
  return (
    <section className="bg-g text-white relative overflow-hidden" aria-labelledby="cta-title">
      <div aria-hidden="true" className="absolute inset-0 opacity-[.12] [background-image:radial-gradient(#fff_1px,transparent_1.2px)] [background-size:24px_24px] [mask-image:linear-gradient(90deg,transparent,#000)]" />
      <div className="w relative py-16 md:py-20 grid gap-8 md:grid-cols-[1.3fr_auto] md:items-center">
        <div>
          <h2 id="cta-title" className="title text-white">{t("title")}</h2>
          <p className="mt-3 text-[18px] text-[#d6f1e1]">{t("body")}</p>
          <p className="mt-4 text-[14.5px] text-[#bfe3cf] max-w-[60ch]">{s("disclaimer")}</p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <Link href="/saathi" className="btn wt !px-8">{t("button")}</Link>
          <a href="tel:1122" className="font-display font-bold text-white underline underline-offset-4 min-h-11 inline-flex items-center">{s("emergency")}</a>
        </div>
      </div>
    </section>
  );
}
