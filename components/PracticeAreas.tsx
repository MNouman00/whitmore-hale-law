"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const areas = [
  {
    slug: "corporate",
    title: "Corporate Law",
    category: "Corporate",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
    desc: "Formation, M&A, governance and shareholder disputes.",
  },
  {
    slug: "litigation",
    title: "Civil Litigation",
    category: "Litigation",
    image:
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=900&q=80",
    desc: "Trial advocacy for contract, tort and commercial claims.",
  },
  {
    slug: "property",
    title: "Property Law",
    category: "Property",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
    desc: "Acquisitions, leases, zoning and title disputes.",
  },
  {
    slug: "family",
    title: "Family Law",
    category: "Family",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=80",
    desc: "Sensitive, strategic representation in family matters.",
  },
  {
    slug: "estate",
    title: "Estate Planning",
    category: "Estate",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80",
    desc: "Wills, trusts and multigenerational wealth transfer.",
  },
];

const filters = ["All", "Corporate", "Litigation", "Property", "Family", "Estate"];

export default function PracticeAreas() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? areas : areas.filter((a) => a.category === active);

  return (
    <section id="practice" className="bg-white py-24 border-b border-neutral-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs tracking-[0.25em] uppercase text-[var(--gold)] mb-3">
              Practice Areas
            </p>
            <h2 className="font-serif-display text-3xl md:text-5xl text-[var(--navy)]">
              Some of our <span className="italic">Specialisms</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="flex flex-wrap gap-2"
          >
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`relative px-4 py-2 text-sm border transition ${
                  active === f
                    ? "bg-[var(--navy)] text-white border-[var(--navy)]"
                    : "border-neutral-300 text-neutral-600 hover:border-[var(--gold)] hover:text-[var(--gold)]"
                }`}
              >
                {active === f && (
                  <motion.span
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-[var(--navy)] -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            ))}
          </motion.div>
        </div>

        {/* Animated grid */}
        <motion.div layout className="grid md:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((a, i) => (
              <motion.div
                key={a.slug}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}
              >
                <Link
                  href={`/projects/${a.slug}`}
                  className="group relative block overflow-hidden bg-white h-full"
                >
                  <div
                    className={`${
                      i === 0 ? "h-[28rem]" : "h-72"
                    } w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105`}
                    style={{ backgroundImage: `url('${a.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/90 via-[var(--navy)]/20 to-transparent transition-opacity duration-500 group-hover:opacity-95" />
                  <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white">
                    <p className="text-xs uppercase tracking-widest text-[var(--gold-light)]">
                      {a.category}
                    </p>
                    <h3 className="font-serif-display text-2xl md:text-3xl mt-1">
                      {a.title}
                    </h3>
                    <p className="text-sm text-white/75 mt-2 max-w-sm">
                      {a.desc}
                    </p>
                    <span className="inline-block mt-4 text-sm text-[var(--gold-light)] group-hover:underline">
                      Learn more →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}