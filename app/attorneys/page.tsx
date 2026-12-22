"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const attorneys = [
  {
    name: "Blanche Fields",
    role: "Managing Partner — Corporate & M&A",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    bio: "20+ years advising founders and boards through complex acquisitions and governance.",
  },
  {
    name: "Martina Ross",
    role: "Senior Litigator — Commercial Disputes",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    bio: "Trial-tested advocate focused on contract, tort, and high-stakes commercial claims.",
  },
  {
    name: "Frankie Kao",
    role: "Property Counsel — Real Estate & Zoning",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    bio: "Guides developers and owners through acquisitions, leases, zoning, and title matters.",
  },
];

export default function AttorneysPage() {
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
              Our People
            </p>
            <h1 className="font-serif-display text-4xl md:text-6xl text-[var(--navy)]">
              Our <span className="italic">Attorneys</span>
            </h1>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10 mt-14">
            {attorneys.map((a, i) => (
              <motion.div
                key={a.name}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="group"
              >
                <div className="overflow-hidden">
                  <div
                    className="h-96 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${a.image}')` }}
                  />
                </div>
                <h2 className="font-serif-display text-2xl text-[var(--navy)] mt-5">
                  {a.name}
                </h2>
                <p className="text-xs uppercase tracking-widest text-[var(--gold)] mt-1">
                  {a.role}
                </p>
                <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
                  {a.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}