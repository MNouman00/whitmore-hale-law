"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote:
      "Whitmore & Hale guided our company through a complex acquisition with clarity and calm. Their counsel saved us both time and capital.",
    name: "Blanche Fields",
    role: "Managing Partner, Fields Group",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "Decisive, prepared, and deeply pragmatic. We felt represented at every stage of the dispute and always knew where our case stood.",
    name: "Martina Ross",
    role: "General Counsel, Northline",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "Their real estate team resolved zoning and title issues that had stalled our development for months. Exceptional counsel.",
    name: "Frankie Kao",
    role: "Director, Beacon Properties",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
];

export default function Testimonial() {
  const [idx, setIdx] = useState(0);
  const t = testimonials[idx];

  return (
    <section className="bg-white py-24 md:py-28 border-b border-neutral-200 relative overflow-hidden">
      {/* More visible ghost background text */}
      <motion.div
        animate={{ x: [0, 16, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-x-0 top-6 text-center font-serif-display text-7xl md:text-9xl font-bold text-neutral-200/80 select-none pointer-events-none"
      >
        Testimonials
      </motion.div>

      {/* Subtle blue top accent line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[var(--gold)]/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center pt-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Solid blue quote mark */}
            <div className="font-serif-display text-7xl text-[var(--gold)] leading-none">
              &ldquo;
            </div>

            {/* Stronger, darker quote text */}
            <blockquote className="font-serif-display text-2xl md:text-4xl font-medium text-[var(--navy)] leading-snug md:leading-[1.3] mt-4">
              &ldquo;{t.quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="mt-10 flex items-center justify-center gap-4">
              <motion.div
                whileHover={{ scale: 1.08, rotate: 3 }}
                className="w-16 h-16 rounded-full bg-cover bg-center border-2 border-[var(--gold)] shadow-md"
                style={{ backgroundImage: `url('${t.avatar}')` }}
              />
              <div className="text-left">
                <p className="font-semibold text-base md:text-lg text-[var(--navy)]">
                  {t.name}
                </p>
                <p className="text-sm text-neutral-600">{t.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-2 rounded-full transition-all ${
                idx === i
                  ? "w-8 bg-[var(--gold)]"
                  : "w-2 bg-neutral-300 hover:bg-neutral-500"
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}