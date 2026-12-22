"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cases = [
  {
    slug: "corporate",
    title: "Corporate Acquisition",
    result: "$40M",
    practice: "Corporate Law",
    summary: "Advised a SaaS client on a cross-border acquisition preserving key talent and contracts.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "litigation",
    title: "Commercial Litigation",
    result: "Dismissed",
    practice: "Civil Litigation",
    summary: "Defended a manufacturer against breach-of-contract claims through dispositive motion strategy.",
    image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "property",
    title: "Property Acquisition",
    result: "Zoned & Closed",
    practice: "Property Law",
    summary: "Resolved title issues and secured zoning approvals for a multi-parcel commercial site.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.25em] uppercase text-[var(--gold)] mb-3">
              Our Work
            </p>
            <h1 className="font-serif-display text-4xl md:text-6xl text-[var(--navy)]">
              Case <span className="italic">Studies</span>
            </h1>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {cases.map((c, i) => (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <Link
                  href={`/projects/${c.slug}`}
                  className="group block bg-white border border-neutral-100 overflow-hidden hover:shadow-[0_18px_40px_rgba(11,19,43,0.08)] transition"
                >
                  <div
                    className="h-56 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${c.image}')` }}
                  />
                  <div className="p-7 border-t-2 border-[var(--gold)]">
                    <div className="text-xs uppercase tracking-widest text-[var(--gold)]">
                      Result: {c.result}
                    </div>
                    <h2 className="font-serif-display text-2xl text-[var(--navy)] mt-3">
                      {c.title}
                    </h2>
                    <p className="text-sm text-neutral-600 mt-3">{c.summary}</p>
                    <span className="inline-block mt-5 text-sm font-semibold text-[var(--gold)] group-hover:underline">
                      Read case →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}