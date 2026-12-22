"use client";

import { motion } from "framer-motion";

const items = [
  "Massachusetts Bar Association",
  "AV Preeminent Rated",
  "Super Lawyers 2020–2026",
  "Federal District Court",
  "Martindale-Hubbell",
  "Best Law Firms 2026",
  "Boston Bar Association",
  "20+ Years of Practice",
];

export default function TrustStrip() {
  return (
    <section className="bg-white border-y border-neutral-100 py-6 overflow-hidden">
      <div className="relative flex overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap"
        >
          {[...items, ...items].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-8 text-xs md:text-sm uppercase tracking-[0.2em] text-neutral-500"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}