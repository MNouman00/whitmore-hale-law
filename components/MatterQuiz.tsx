"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const steps = [
  {
    q: "What area does your matter involve?",
    options: [
      { label: "Business / Contracts / M&A", slug: "corporate", title: "Corporate Law" },
      { label: "Dispute / Lawsuit / Claim", slug: "litigation", title: "Civil Litigation" },
      { label: "Property / Lease / Zoning", slug: "property", title: "Property Law" },
      { label: "Family / Divorce / Custody", slug: "family", title: "Family Law" },
      { label: "Wills / Trusts / Estate", slug: "estate", title: "Estate Planning" },
    ],
  },
  {
    q: "What is your urgency?",
    options: [
      { label: "Urgent — court or deadline within 7 days", urgent: true },
      { label: "Planning ahead — next 1–3 months", urgent: false },
      { label: "Just exploring options", urgent: false },
    ],
  },
];

export default function MatterQuiz() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<{ slug: string; title: string } | null>(null);
  const [urgent, setUrgent] = useState(false);

  const reset = () => {
    setStep(0);
    setResult(null);
    setUrgent(false);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 border border-[var(--navy)] text-[var(--navy)] font-semibold px-6 py-3 hover:bg-[var(--navy)] hover:text-white transition"
      >
        Find the right practice →
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 grid place-items-center px-4"
            onClick={() => {
              setOpen(false);
              reset();
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-lg w-full p-8 relative"
            >
              <button
                onClick={() => {
                  setOpen(false);
                  reset();
                }}
                className="absolute top-4 right-5 text-neutral-400 hover:text-[var(--navy)] text-xl"
                aria-label="Close"
              >
                ✕
              </button>

              {!result ? (
                <>
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--gold)] mb-2">
                    Step {step + 1} of 2
                  </p>
                  <h3 className="font-serif-display text-2xl text-[var(--navy)] mb-6">
                    {steps[step].q}
                  </h3>
                  <div className="space-y-3">
                    {steps[step].options.map((o) => (
                      <button
                        key={o.label}
                        onClick={() => {
                          if (step === 0 && "slug" in o && "title" in o) {
                            setResult({ slug: o.slug, title: o.title });
                          }
                          if (step === 1 && "urgent" in o) setUrgent(!!o.urgent);
                          if (step < steps.length - 1) setStep(step + 1);
                        }}
                        className="w-full text-left border border-neutral-200 px-5 py-4 text-sm hover:border-[var(--gold)] hover:bg-[var(--gold)]/5 transition"
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center">
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--gold)] mb-3">
                    Recommended Practice
                  </p>
                  <h3 className="font-serif-display text-3xl text-[var(--navy)]">
                    {result.title}
                  </h3>
                  <p className="text-sm text-neutral-600 mt-3">
                    {urgent
                      ? "Urgent matter — call our 24/7 counsel line now: (617) 555-0188."
                      : "Book a confidential consultation and our team will guide you from here."}
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                      href={`/projects/${result.slug}`}
                      className="bg-[var(--gold)] text-white font-semibold px-6 py-3"
                      onClick={() => {
                        setOpen(false);
                        reset();
                      }}
                    >
                      View {result.title} →
                    </Link>
                    <Link
                      href="/contact"
                      className="border border-[var(--navy)] text-[var(--navy)] font-semibold px-6 py-3"
                      onClick={() => {
                        setOpen(false);
                        reset();
                      }}
                    >
                      Book Consultation
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}