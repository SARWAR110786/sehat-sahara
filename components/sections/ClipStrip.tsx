"use client";
import { useRef } from "react";
import FieldVideo from "@/components/ui/FieldVideo";

const CLIPS: [string, string][] = [
  ["0782", "A grandmother brought in by wheelchair"], ["0784", "The long walk from the gate"], ["0788", "Waiting in the shade"],
  ["0785", "Families wait in the heat"], ["0766", "A crowded waiting hall"], ["0769", "Registration slip in hand"],
  ["0767", "Front desk registration"], ["0776", "A woman doctor sees women patients"], ["0775", "Waiting to be called"],
  ["0772", "Digital X-ray for TB screening"], ["0773", "Reviewing the scan"], ["0778", "Completing a referral"],
];

export default function ClipStrip() {
  const strip = useRef<HTMLUListElement>(null);
  const step = (d: number) => {
    const el = strip.current; if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: d * rtl * el.clientWidth * .8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <div className="mt-10">
      <ul ref={strip} role="list" tabIndex={0} aria-label="Field footage from Sindh, scroll sideways"
        onKeyDown={e => { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } }}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-[max(18px,calc((100vw-1240px)/2+40px))] px-[max(18px,calc((100vw-1240px)/2+40px))] pb-4 [scrollbar-width:thin]">
        {CLIPS.map(([id, c]) => (
          <li key={id} className="snap-start shrink-0 w-[68vw] sm:w-[300px]">
            <figure>
              <div className="aspect-[9/16] overflow-hidden rounded-[22px] bg-alt"><FieldVideo id={id} label={c} /></div>
              <figcaption className="mt-3 text-[15px] text-mute">{c}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="w mt-4 flex gap-2">
        <button type="button" onClick={() => step(-1)} aria-label="Previous clips" className="size-12 rounded-full border border-line bg-card inline-flex items-center justify-center hover:bg-alt"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className="rtl:rotate-180"><path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        <button type="button" onClick={() => step(1)} aria-label="Next clips" className="size-12 rounded-full border border-line bg-card inline-flex items-center justify-center hover:bg-alt"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className="rtl:rotate-180"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      </div>
    </div>
  );
}
