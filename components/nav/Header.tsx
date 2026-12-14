"use client";
import { useEffect, useId, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";
import LangSwitch from "./LangSwitch";

export default function Header() {
  const t = useTranslations("nav");
  const path = usePathname();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const onHero = path === "/" && !scrolled && !open;

  useEffect(() => { setOpen(false); }, [path, locale]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const wide = () => { if (window.innerWidth >= 1024) setOpen(false); };
    document.addEventListener("keydown", key); window.addEventListener("resize", wide);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); window.removeEventListener("resize", wide); document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className={`sticky top-0 z-50 h-20 transition-colors duration-300 ${onHero ? "bg-transparent text-white" : "bg-bg/92 text-ink backdrop-blur-md border-b border-line"}`}>
      <nav aria-label={t("primary")} className="w h-full flex items-center gap-3">
        <Link href="/" className="font-display font-extrabold text-[21px] tracking-tight whitespace-nowrap min-h-11 flex items-center" aria-label="Sehat Sahara AI, home">
          Sehat Sahara <span className={onHero ? "text-lime" : "text-tint"}>&nbsp;AI</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1 mx-auto" role="list">
          {NAV.map(n => (
            <li key={n.href}>
              <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
                className={`relative inline-flex items-center min-h-11 px-3.5 rounded-xl font-display font-semibold text-[15.5px] transition-colors ${onHero ? "hover:bg-white/12" : "hover:bg-alt"} aria-[current=page]:after:absolute aria-[current=page]:after:left-3.5 aria-[current=page]:after:right-3.5 aria-[current=page]:after:bottom-1.5 aria-[current=page]:after:h-0.5 aria-[current=page]:after:rounded-full ${onHero ? "aria-[current=page]:after:bg-lime" : "aria-[current=page]:after:bg-g"}`}>
                {t(n.key)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ms-auto lg:ms-0 flex items-center gap-1.5">
          <LangSwitch onHero={onHero} />
          <ThemeToggle onHero={onHero} />
          <Link href="/saathi" className={`hidden sm:inline-flex btn !min-h-11 !px-5 !text-[15px] ${onHero ? "wt" : "p"}`}>{t("try")}</Link>
          <button ref={btn} type="button" className={`lg:hidden inline-flex items-center justify-center size-11 rounded-xl ${onHero ? "hover:bg-white/12" : "hover:bg-alt"}`}
            aria-expanded={open} aria-controls={panelId} aria-label={open ? t("closeMenu") : t("openMenu")} onClick={() => setOpen(o => !o)}>
            <span aria-hidden="true" className="relative block w-5 h-3.5">
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      <div id={panelId} hidden={!open} className="lg:hidden fixed inset-x-0 top-20 bottom-0 bg-bg text-ink border-t border-line overflow-y-auto">
        <ul className="w py-4 flex flex-col" role="list">
          {NAV.map(n => (
            <li key={n.href} className="border-b border-line">
              <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
                className="flex items-center min-h-14 font-display font-bold text-xl aria-[current=page]:text-tint">
                {t(n.key)}
              </Link>
            </li>
          ))}
          <li className="pt-6"><Link href="/saathi" className="btn p w-full">{t("try")}</Link></li>
        </ul>
      </div>
    </header>
  );
}
