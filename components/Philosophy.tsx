"use client";

import { motion } from "framer-motion";
import LegalMotionGraphic from "./LegalMotionGraphic";

const pillars = [
  {
    num: "01",
    title: "Absolute Discretion",
    text: "Every engagement is handled with strict confidentiality, from initial intake through final resolution.",
  },
  {
    num: "02",
    title: "Courtroom Readiness",
    text: "We prepare every matter as if it will be tried—giving our clients leverage at the negotiating table.",
  },
  {
    num: "03",
    title: "Commercial Pragmatism",
    text: "Legal strategy must serve business reality. We focus on outcomes, not billable motion.",
  },
];

export default function Philosophy() {
  return (
    <section className="bg-white py-28 border-b border-neutral-100 overflow-hidden relative">
      {/* Slow-moving dark-blue geometric background object */}
   {/* Slow-moving geometric background object */}
<motion.div
  animate={{ rotate: 360 }}
  transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
  className="pointer-events-none absolute -left-24 -top-24 w-80 h-80 border-2 border-dashed border-[#1f5eff]/20 rounded-full"
/>

<motion.div
  animate={{ y: [0, 18, 0] }}
  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
  className="pointer-events-none absolute right-10 bottom-10 w-44 h-44 bg-[#1f5eff]/10 rounded-full blur-2xl"
/>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <p className="text-xs tracking-[0.28em] uppercase text-[var(--gold)] font-semibold">
              Our Philosophy
            </p>
            <div className="w-12 h-[2px] bg-[var(--gold)] mt-5" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-serif-display text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.2] text-[var(--navy)]">
              Great advocacy is not noise. It is{" "}
              <span className="italic text-[var(--gold)]">measured judgment</span>,
              prepared early and delivered with precision when it matters most.
            </p>
            <p className="mt-8 text-neutral-600 text-base md:text-lg max-w-2xl leading-relaxed">
              Whitmore &amp; Hale was founded on a simple premise: clients do not
              need more legal paperwork—they need clear counsel they can trust
              under pressure.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="lg:col-span-3"
          >
            <LegalMotionGraphic />
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mt-20 pt-12 border-t border-neutral-200">
          {pillars.map((item, i) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="group cursor-default p-6 border border-transparent hover:border-[var(--navy)]/15 hover:bg-[var(--navy)]/[0.02] transition-colors"
            >
              <div className="font-serif-display text-4xl text-[var(--gold)] leading-none transition-transform duration-300 group-hover:scale-110 origin-left">
                {item.num}
              </div>
              <h3 className="font-serif-display text-2xl text-[var(--navy)] mt-4">
                {item.title}
              </h3>
              <p className="text-sm md:text-base text-neutral-600 mt-3 leading-relaxed">
                {item.text}
              </p>
              <span className="block h-[2px] w-0 bg-[var(--gold)] mt-5 transition-all duration-500 group-hover:w-16" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}