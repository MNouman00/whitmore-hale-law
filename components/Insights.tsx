"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const posts = [
  {
    date: "March 18, 2026",
    category: "Corporate",
    title: "New M&A Disclosure Rules: What Founders Should Know",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80",
  },
  {
    date: "March 02, 2026",
    category: "Litigation",
    title: "The Digital Age of Evidence: Preparing for Trial",
    image: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=900&q=80",
  },
  {
    date: "February 21, 2026",
    category: "Property",
    title: "Lease Disputes in Boston: A Practical Primer",
    image: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Insights() {
  return (
    <section className="bg-white py-24 border-b border-neutral-100">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            align="center"
            title={
              <>
                Latest <span className="font-bold">News &amp; Career</span>
              </>
            }
            subtitle="For each project we establish relationships with partners who we know will help us."
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {posts.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group"
            >
              <div className="relative overflow-hidden">
                <div
                  className="h-60 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${p.image}')` }}
                />
                <span className="absolute bottom-0 right-0 bg-[var(--navy)] text-white text-xs font-semibold px-4 py-1.5 transition-colors group-hover:bg-[var(--gold)]">
                  {p.category}
                </span>
              </div>
              <div className="mt-5 text-xs text-neutral-400">{p.date}</div>
              <h3 className="font-serif-display text-xl text-[var(--navy)] mt-1 leading-snug">
                {p.title}
              </h3>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-[var(--gold)]"
              >
                View more
                <span className="inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}