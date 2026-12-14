import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { NAV, SITE } from "@/lib/site";

export default async function Footer() {
  const t = await getTranslations("footer");
  const n = await getTranslations("nav");
  return (
    <footer className="bg-foot text-[#cfe6d9] mt-0">
      <div className="w py-16 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display font-extrabold text-2xl text-white">Sehat Sahara <span className="text-lime">AI</span></p>
          <p className="mt-3 max-w-[38ch]">{t("tag")}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/8 px-4 py-3 font-display font-bold text-white">
            <span aria-hidden="true" className="size-2 rounded-full bg-[#ff6b5b]" />{t("emergency")}
          </p>
        </div>
        <div>
          <h2 className="font-display font-bold text-white text-base mb-3">{t("explore")}</h2>
          <ul role="list" className="space-y-1">
            {NAV.map(x => <li key={x.href}><Link className="inline-flex min-h-11 items-center hover:text-white underline-offset-4 hover:underline" href={x.href}>{n(x.key)}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-display font-bold text-white text-base mb-3">{t("help")}</h2>
          <ul role="list" className="space-y-1">
            <li><Link className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4" href="/saathi">{n("try")}</Link></li>
            <li><Link className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4" href="/privacy">{t("privacy")}</Link></li>
            <li><Link className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4" href="/partner#contact">{t("contact")}</Link></li>
            {SITE.email && <li><a className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="w py-6 flex flex-col md:flex-row gap-3 md:items-center justify-between text-[14.5px] text-[#9fc2b0]">
          <p className="max-w-[80ch]">{t("disclaimer")}</p>
          <p className="whitespace-nowrap">© {new Date().getFullYear()} Sehat Sahara AI</p>
        </div>
      </div>
    </footer>
  );
}
