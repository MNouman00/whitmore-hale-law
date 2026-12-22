"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="bg-[var(--gold)] relative overflow-hidden">
      {/* Animated diagonal shine */}
      <motion.div
        animate={{ x: ["-120%", "220%"] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-y-0 w-1/3 bg-white/15 skew-x-[-20deg]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.h2
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif-display text-2xl md:text-4xl text-white font-semibold"
        >
          Get ready to protect what matters today?
        </motion.h2>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 320, damping: 20 }}
        >
          <Link
            href="#contact"
            className="bg-white text-[var(--navy)] font-semibold px-8 py-4 hover:bg-neutral-100 transition block"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}