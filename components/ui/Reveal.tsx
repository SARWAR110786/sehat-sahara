"use client";
import { motion, useReducedMotion } from "framer-motion";

/* Restrained entrance: a short fade and 16px rise, once. Off for reduced motion. */
export default function Reveal({ children, delay = 0, className, as = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  if (reduce) return <M className={className}>{children}</M>;
  return (
    <M className={className} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: .55, ease: [0.2, 0.7, 0.2, 1], delay }}>
      {children}
    </M>
  );
}
