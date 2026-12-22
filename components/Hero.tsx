"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    address: "200 State Street, Suite 1200, Boston, MA",
    headlineTop: "Trusted Counsel",
    headlineBottom: "in Boston",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2000&q=80",
  },
  {
    address: "Litigation · Arbitration · Appeals",
    headlineTop: "Decisive Advocacy",
    headlineBottom: "in the Courtroom",
    image:
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2000&q=80",
  },
  {
    address: "Corporate · M&A · Commercial Contracts",
    headlineTop: "Practical Counsel",
    headlineBottom: "for Business",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=2000&q=80",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];

  const prev = () => setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="relative bg-white text-white min-h-[82vh] flex overflow-hidden">
      {/* Left vertical white rail (Apartb signature) */}
      <aside className="hidden lg:flex w-20 bg-white flex-col items-center justify-between py-10 z-20">
        <span
          className="text-[10px] tracking-[0.38em] uppercase text-neutral-500"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Attorneys &amp; Counselors at Law
        </span>

        <div className="flex flex-col items-center gap-5 text-neutral-400">
          <span className="w-6 h-6 rounded-full border border-neutral-300 grid place-items-center text-[10px] hover:border-[var(--gold)] hover:text-[var(--gold)] transition">
            f
          </span>
          <span className="w-6 h-6 rounded-full border border-neutral-300 grid place-items-center text-[10px] hover:border-[var(--gold)] hover:text-[var(--gold)] transition">
            x
          </span>
          <span className="w-6 h-6 rounded-full border border-neutral-300 grid place-items-center text-[10px] hover:border-[var(--gold)] hover:text-[var(--gold)] transition">
            in
          </span>
        </div>
      </aside>

      {/* Main hero image area */}
      <div className="relative flex-1 min-h-[82vh] overflow-hidden">
        {/* Animated background crossfade */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.image}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-[var(--navy)]/72 z-[1]" />
        <div className="absolute inset-0 law-grain opacity-30 z-[1]" />

        {/* Centered hero content */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-36 pb-32 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-sm md:text-base font-semibold text-white/90"
              >
                {slide.address}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.65 }}
                className="font-serif-display text-5xl md:text-7xl lg:text-8xl leading-[1.04] mt-6"
              >
                <motion.span
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.25,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block font-bold tracking-tight text-6xl md:text-8xl lg:text-[6.5rem] leading-none"
                >
                  {slide.headlineTop}
                </motion.span>
                <br />
                <motion.span
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.36, duration: 0.6 }}
                  className="inline-block"
                >
                  {slide.headlineBottom}
                </motion.span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.55 }}
                className="mt-10"
              >
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-[var(--gold)] text-white font-semibold px-9 py-4 hover:bg-[var(--gold-light)] transition"
                >
                  Look more <span aria-hidden>→</span>
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom-right white carousel bar */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="absolute bottom-0 right-0 z-30 hidden md:flex items-center gap-5 bg-white text-[var(--navy)] px-8 py-5"
        >
          <button
            onClick={prev}
            className="text-xs font-semibold uppercase tracking-wider text-neutral-700 hover:text-[var(--gold)] transition"
          >
            Prev
          </button>
          <span className="w-14 h-px bg-neutral-300" />
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="font-serif-display text-3xl leading-none text-[var(--gold)]"
          >
            {String(index + 1).padStart(2, "0")}
          </motion.span>
          <span className="text-xs text-neutral-400">/ 03</span>
          <button
            onClick={next}
            className="text-xs font-semibold uppercase tracking-wider text-neutral-700 hover:text-[var(--gold)] transition"
          >
            Next
          </button>
        </motion.div>
      </div>
    </section>
  );
}