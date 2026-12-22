"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "How are your legal fees structured?",
    a: "We offer hourly, flat-fee, and contingency arrangements depending on the matter. After an initial consultation, you receive a written fee agreement before any work begins—no hidden costs.",
  },
  {
    q: "Do you offer virtual or after-hours consultations?",
    a: "Yes. We conduct secure video and phone consultations for clients across Massachusetts, and our 24/7 counsel line is available for urgent matters.",
  },
  {
    q: "How quickly will I hear back after contacting you?",
    a: "New client inquiries receive a response within one business day. Urgent litigation matters are triaged the same day.",
  },
  {
    q: "Will my information stay confidential?",
    a: "Absolutely. Every consultation and engagement is confidential. Please avoid sending sensitive documents through the website until we confirm a secure channel.",
  },
  {
    q: "Can you represent my business outside Boston?",
    a: "Yes. We represent clients throughout Massachusetts and coordinate with admitted counsel for multi-state and federal matters.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-24 border-b border-neutral-100">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-[var(--gold)] mb-3">
            Common Questions
          </p>
          <h2 className="font-serif-display text-3xl md:text-5xl text-[var(--navy)]">
            Frequently Asked <span className="italic">Questions</span>
          </h2>
        </motion.div>

        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                >
                  <span className="font-serif-display text-lg md:text-xl text-[var(--navy)] group-hover:text-[var(--gold)] transition">
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-2xl text-[var(--gold)] leading-none shrink-0"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-sm md:text-base text-neutral-600 leading-relaxed max-w-2xl">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}