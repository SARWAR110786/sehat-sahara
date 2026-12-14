"use client";
import { useTranslations } from "next-intl";

export default function ThemeToggle({ onHero }: { onHero: boolean }) {
  const t = useTranslations("nav");
  const flip = () => {
    const el = document.documentElement;
    const now = el.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = now === "dark" ? "light" : "dark";
    el.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button type="button" onClick={flip} aria-label={t("theme")} title={t("theme")}
      className={`inline-flex items-center justify-center size-11 rounded-xl ${onHero ? "hover:bg-white/12" : "hover:bg-alt"}`}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="4.5" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" className="dark:hidden" />
        <path d="M12 7.5a4.5 4.5 0 0 0 0 9z" fill="currentColor" className="hidden dark:block" />
      </svg>
    </button>
  );
}
