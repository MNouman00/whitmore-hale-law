"use client";

import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export default function FloatingCTA() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    setShow(v > 420);
  });

  return (
    <>
      {/* Desktop floating button */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.35 }}
        className="hidden md:block fixed bottom-7 right-7 z-40"
      >
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-[var(--gold)] text-white font-semibold px-6 py-4 shadow-[0_14px_30px_rgba(31,94,255,0.35)] hover:bg-[var(--gold-light)] transition"
        >
          Free Consultation <span aria-hidden>→</span>
        </Link>
      </motion.div>

      {/* Mobile sticky bottom action bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-neutral-200 grid grid-cols-2">
        <a
          href="tel:+16175550188"
          className="py-4 text-center text-sm font-semibold text-[var(--navy)] border-r border-neutral-200"
        >
          Call Now
        </a>
        <Link
          href="/contact"
          className="py-4 text-center text-sm font-semibold bg-[var(--gold)] text-white"
        >
          Consultation
        </Link>
      </div>
    </>
  );
}