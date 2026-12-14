import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing, rtlLocales, type Locale } from "@/i18n/routing";
import { hanken, atkinson, naskh, nastaliq } from "../fonts";
import { SITE } from "@/lib/site";
import Header from "@/components/nav/Header";
import Footer from "@/components/nav/Footer";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#0b6b43" }, { media: "(prefers-color-scheme: dark)", color: "#0b1510" }],
  width: "device-width", initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(SITE.url),
    title: { default: "Sehat Sahara AI · Saathi health companion for rural Sindh", template: "%s · Sehat Sahara AI" },
    description: SITE.description,
    applicationName: SITE.name,
    manifest: "/manifest.webmanifest",
    alternates: { canonical: "/", languages: { en: "/", "ur-Latn": "/roman", sd: "/sd" } },
    openGraph: { type: "website", siteName: SITE.name, url: SITE.url, title: "Sehat Sahara AI", description: SITE.description, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Sehat Sahara AI" }] },
    twitter: { card: "summary_large_image", title: "Sehat Sahara AI", description: SITE.description, images: ["/og.jpg"] },
    icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  };
}

/* Applies the saved theme before paint so there is no flash */
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations("nav");
  const dir = rtlLocales.includes(locale as Locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning className={`${hanken.variable} ${atkinson.variable} ${naskh.variable} ${nastaliq.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip" href="#main">{t("skip")}</a>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
        </NextIntlClientProvider>
        <script dangerouslySetInnerHTML={{ __html: `if('serviceWorker' in navigator&&location.hostname!=='localhost'){addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}` }} />
      </body>
    </html>
  );
}
