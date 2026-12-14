/* Page header for inner pages: left-aligned, with an optional media slot on the right */
export default function PageHead({ eyebrow, title, lede, children }: { eyebrow: string; title: string; lede?: string; children?: React.ReactNode }) {
  return (
    <header className="relative bg-alt border-b border-line overflow-hidden">
      <div className={`w py-14 md:py-20 grid gap-10 ${children ? "md:grid-cols-[1.15fr_.85fr] md:items-end" : ""}`}>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display mt-4 max-w-[16ch]">{title}</h1>
          {lede && <p className="lede mt-5">{lede}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}
