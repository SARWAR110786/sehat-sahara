import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import LangNote from "@/components/ui/LangNote";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", description: "How Sehat Sahara AI and Saathi handle your information: what we collect, why, how long we keep it, and your choices.", alternates: { canonical: "/privacy" } };

const UPDATED = "15 December 2026";

const TOC = [
  ["short", "The short version"], ["who", "Who we are"], ["saathi", "When you use Saathi"], ["contact", "When you contact us"],
  ["auto", "Information collected automatically"], ["storage", "Cookies and local storage"], ["share", "Who we share with"],
  ["keep", "How long we keep it"], ["young", "Young people"], ["rights", "Your choices"], ["changes", "Changes to this policy"], ["reach", "How to reach us"],
];

export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  const h2 = "font-display font-extrabold text-[26px] mt-14 mb-4 scroll-mt-28";
  return (
    <>
      <header className="bg-alt border-b border-line">
        <div className="w py-14 md:py-20">
          <p className="eyebrow">Privacy</p>
          <h1 className="display mt-4">Privacy policy</h1>
          <p className="lede mt-4">Last updated {UPDATED}. Written in plain language because privacy matters most for the people we serve.</p>
        </div>
      </header>
      <LangNote />
      <div className="w py-14 grid gap-12 lg:grid-cols-[260px_1fr]">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 self-start">
          <p className="font-display font-bold mb-3">On this page</p>
          <ol className="space-y-1 text-[15.5px]" role="list">
            {TOC.map(([id, l]) => <li key={id}><a href={`#${id}`} className="inline-flex min-h-10 items-center text-mute hover:text-tint">{l}</a></li>)}
          </ol>
        </nav>
        <article className="max-w-[68ch] text-[17.5px] leading-[1.7] [&_p]:mt-3 [&_li]:mt-2 [&_ul]:list-disc [&_ul]:ps-6">
          <h2 id="short" className={`${h2} !mt-0`}>The short version</h2>
          <ul>
            <li>You can use Saathi without an account and without giving your name, phone number or email.</li>
            <li>The current Saathi demo answers from a fixed set of reviewed replies on our own server and does not save what you type.</li>
            <li>If you use the contact form, we use your details only to reply to you.</li>
            <li>We never sell personal or health information, and we do not use advertising trackers.</li>
          </ul>

          <h2 id="who" className={h2}>Who we are</h2>
          <p>Sehat Sahara AI is a youth-led community health initiative from Sindh, Pakistan. We run this website and Saathi, an educational health companion. In this policy, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean Sehat Sahara AI.</p>

          <h2 id="saathi" className={h2}>When you use Saathi</h2>
          <p>When you send a message, it travels over an encrypted connection to our server, which creates a reply and sends it back to your screen. In the current demo, the message is held in memory only for as long as it takes to answer and is then discarded. We do not link it to you, and we do not keep a transcript.</p>
          <p>Your conversation is visible on your own device until you close the page or press &ldquo;New chat&rdquo;. Anyone using the same device could see it before then.</p>
          <p>Please do not type your full name, address, phone number or national ID card number into Saathi. It does not need them.</p>
          <p>When we move from the demo to a full AI model, the model provider may process your messages to create replies. We will update this policy and say so on the Saathi page before that happens, including who the provider is and whether messages are kept.</p>

          <h2 id="contact" className={h2}>When you contact us</h2>
          <p>Our contact form asks for your name, email, optional organisation, the kind of partnership you are interested in, and your message. We send this to our team&apos;s email inbox so that we can reply. We do not add you to a mailing list unless you ask us to.</p>

          <h2 id="auto" className={h2}>Information collected automatically</h2>
          <p>Like most websites, our hosting provider records basic technical logs, such as IP address, browser type and the pages requested, to keep the service secure and working. We also use your IP address for a short time, in memory, to limit how many messages can be sent in a minute, which protects the service from abuse.</p>
          <p>If we add visitor statistics, we will use a privacy-friendly tool that does not use cookies or build profiles, and we will list it here.</p>

          <h2 id="storage" className={h2}>Cookies and local storage</h2>
          <ul>
            <li><b>Language preference.</b> A small cookie remembers the language you chose for the website.</li>
            <li><b>Theme preference.</b> If you switch between light and dark mode, your browser remembers the choice on your device.</li>
            <li><b>Offline pages.</b> Your browser may store copies of our pages so the site loads on a weak connection. These never include your chats or form entries.</li>
          </ul>
          <p>We do not use advertising or cross-site tracking cookies.</p>

          <h2 id="share" className={h2}>Who we share with</h2>
          <p>We share information only with the services that run this website for us, such as our web host and email provider, and only so they can provide that service. We may disclose information if Pakistani law requires it. We do not sell or rent personal information to anyone.</p>

          <h2 id="keep" className={h2}>How long we keep it</h2>
          <ul>
            <li>Saathi demo messages: not stored after the reply is sent.</li>
            <li>Contact form messages: kept in our inbox for as long as we are in conversation with you, then deleted within 24 months.</li>
            <li>Rate-limit records: held in memory for minutes and cleared automatically.</li>
          </ul>

          <h2 id="young" className={h2}>Young people</h2>
          <p>Saathi is designed to be safe for adolescents looking for health information, so it does not ask for personal details. We do not knowingly collect personal information from anyone under 18 through the contact form. If you think a young person has sent us their details, contact us and we will delete them.</p>

          <h2 id="rights" className={h2}>Your choices</h2>
          <p>You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Use the contact details below. We will reply within 30 days.</p>

          <h2 id="changes" className={h2}>Changes to this policy</h2>
          <p>We will update this page when our practices change, and change the date at the top. Important changes, such as connecting Saathi to a new AI provider, will also be shown on the Saathi page.</p>

          <h2 id="reach" className={h2}>How to reach us</h2>
          <p>{SITE.email ? <>Email <a className="font-bold text-tint underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> or use </> : <>Use </>}the <Link className="font-bold text-tint underline" href="/partner#contact">contact form</Link> and choose &ldquo;Something else&rdquo;.</p>
          <p className="mt-10 rounded-2xl bg-alt p-5 text-[15.5px]">Saathi provides health education only. It is not a substitute for medical consultation, diagnosis, testing, treatment or emergency care. In an emergency in Pakistan, call <a href="tel:1122" className="font-bold underline">1122</a>.</p>
        </article>
      </div>
    </>
  );
}
