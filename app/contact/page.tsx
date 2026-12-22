"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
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
              Get in Touch
            </p>
            <h1 className="font-serif-display text-4xl md:text-6xl text-[var(--navy)]">
              Book a <span className="italic">Consultation</span>
            </h1>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 mt-14">
            <motion.form
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-5 bg-white p-8 border border-neutral-200"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-[var(--gold)]"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-[var(--gold)]"
                  placeholder="jane@company.com"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-2">
                  Practice Area
                </label>
                <select className="w-full border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-[var(--gold)]">
                  <option>Corporate Law</option>
                  <option>Civil Litigation</option>
                  <option>Property Law</option>
                  <option>Family Law</option>
                  <option>Estate Planning</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-500 mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-[var(--gold)]"
                  placeholder="Briefly describe your matter..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="bg-[var(--gold)] text-white font-semibold px-8 py-4 hover:bg-[var(--gold-light)] transition"
              >
                Send Request →
              </motion.button>
            </motion.form>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-serif-display text-2xl text-[var(--navy)]">
                  Head Office
                </h2>
                <p className="text-sm text-neutral-600 mt-2">
                  200 State Street, Suite 1200
                  <br />
                  Boston, MA 02109
                </p>
              </div>
              <div>
                <h2 className="font-serif-display text-2xl text-[var(--navy)]">
                  Direct Line
                </h2>
                <p className="text-sm text-neutral-600 mt-2">
                  (617) 555-0188
                  <br />
                  hello@whitmorehale.law
                </p>
              </div>
              <div>
                <h2 className="font-serif-display text-2xl text-[var(--navy)]">
                  Hours
                </h2>
                <p className="text-sm text-neutral-600 mt-2">
                  Mon–Fri, 9:00 AM – 6:00 PM
                  <br />
                  24/7 urgent counsel line
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}