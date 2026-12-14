"use client";
import { useEffect, useRef } from "react";

/* Loads and plays a muted field clip only while it is on screen. */
export default function FieldVideo({ id, label, className = "" }: { id: string; label: string; className?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current; if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!el.src) el.src = `/media/clip-${id}.mp4`; if (!reduce) el.play().catch(() => {}); }
      else el.pause();
    }, { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, [id]);
  return (
    <video ref={v} className={`w-full h-full object-cover ${className}`} poster={`/media/clip-${id}.jpg`}
      muted loop playsInline preload="none" aria-label={label} />
  );
}
