import { Link } from "@/i18n/navigation";
export default function NotFound() {
  return (
    <section className="w py-28 max-w-[640px]">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4">We couldn&apos;t find that page.</h1>
      <p className="lede mt-4">It may have moved. You can go back home or ask Saathi a question.</p>
      <div className="btns mt-8"><Link href="/" className="btn p">Go home</Link><Link href="/saathi" className="btn o">Talk to Saathi</Link></div>
    </section>
  );
}
