"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import SectionHeading from "./SectionHeading";

const stats = [
  { value: 1200, suffix: "+", label: "Cases Resolved" },
  { value: 20, suffix: "+", label: "Years of Practice" },
  { value: 350, suffix: "+", label: "Corporate Clients" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 18 });
  const rounded = useTransform(spring, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeading
              eyebrow="Our Practice"
              title={
                <>
                  We provide
                  <br />
                  <span className="text-[var(--gold)]">Decisive</span> Counsel
                </>
              }
            />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.55 }}
            className="max-w-sm text-sm text-neutral-600"
          >
            From complex litigation to everyday contracts, our attorneys protect
            what matters most — with discretion and precision.
          </motion.p>
        </div>

        <div className="bg-[var(--navy)] p-6 md:p-10 grid sm:grid-cols-3 gap-6 relative overflow-hidden">
          <motion.div
            animate={{ x: [0, 18, 0], y: [0, -10, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-10 -bottom-10 font-serif-display text-[10rem] leading-none text-white/5 select-none pointer-events-none"
          >
            Counsel
          </motion.div>

          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative bg-white text-[var(--navy)] p-8 border-b-2 border-[var(--gold)] overflow-hidden transition-shadow hover:shadow-[0_18px_40px_rgba(31,94,255,0.14)]"
            >
              {/* Hover sweep overlay */}
              <span className="pointer-events-none absolute inset-0 translate-y-full bg-[var(--gold)]/6 transition-transform duration-500 group-hover:translate-y-0" />
              <div className="relative font-serif-display text-4xl text-[var(--gold)]">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="relative mt-3 text-xs uppercase tracking-widest text-neutral-500">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}