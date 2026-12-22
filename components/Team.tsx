"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const team = [
  {
    name: "Blanche Fields",
    role: "Managing Partner",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Martina Ross",
    role: "Senior Litigator",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Frankie Kao",
    role: "Property Counsel",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Team() {
  return (
    <section id="team" className="bg-white py-24 border-b border-neutral-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-4 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              title={
                <>
                  Our
                  <br />
                  <span className="italic">Fantastic</span>
                  <br />
                  <span className="font-bold">Attorneys</span>
                </>
              }
            />
            <a
              href="#contact"
              className="inline-block mt-6 text-sm font-semibold text-[var(--gold)] hover:underline"
            >
              View all members →
            </a>
          </motion.div>

          <div className="lg:col-span-3 grid sm:grid-cols-3 gap-8">
            {team.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="group"
              >
                <div className="relative overflow-hidden">
                  <div
                    className="h-80 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${m.image}')` }}
                  />
                  <span className="pointer-events-none absolute inset-0 border-2 border-transparent group-hover:border-[var(--gold)] transition-colors duration-500" />
                </div>
                <div className="pt-4 text-center">
                  <h3 className="font-semibold text-[var(--navy)]">{m.name}</h3>
                  <p className="text-xs text-neutral-400 mt-1">{m.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}