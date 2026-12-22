"use client";

import { motion } from "framer-motion";

export default function MapContact() {
  const cards = [
    {
      icon: "✉",
      title: "Head Office",
      lines: ["hello@whitmorehale.law"],
      extraTitle: "Support",
      extraLines: ["support@whitmorehale.law"],
    },
    {
      icon: "📞",
      title: "Head Office",
      lines: ["(617) 555-0188"],
      extraTitle: "Support",
      extraLines: ["(617) 555-0199"],
    },
    {
      icon: "📍",
      title: "Head Office",
      lines: ["200 State Street, Suite 1200,", "Boston, MA 02109"],
    },
  ];

  return (
    <section id="contact" className="bg-white py-24 border-b border-neutral-100">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="font-serif-display text-3xl md:text-5xl text-[var(--navy)]">
            Enjoy Coffee <span className="font-bold">With Us</span>
          </h2>
          <p className="mt-4 text-neutral-500 text-sm">
            For each project we establish relationships with partners who we know will help us.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="h-96 w-full overflow-hidden border border-neutral-200"
        >
          <iframe
            title="Office Map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-71.12%2C42.32%2C-71.02%2C42.39&layer=mapnik"
            className="w-full h-full"
            loading="lazy"
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10 mt-14">
          {cards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              whileHover={{ y: -5 }}
              className="group flex gap-5 p-4 transition-colors hover:bg-neutral-50"
            >
              <motion.div
                whileHover={{ scale: 1.15, rotate: 4 }}
                className="text-[var(--gold)] text-2xl"
              >
                {c.icon}
              </motion.div>
              <div>
                <h3 className="font-semibold text-[var(--navy)]">{c.title}</h3>
                {c.lines.map((l) => (
                  <p key={l} className="text-sm text-neutral-500 mt-1">
                    {l}
                  </p>
                ))}
                {c.extraTitle && (
                  <>
                    <h3 className="font-semibold text-[var(--navy)] mt-4">
                      {c.extraTitle}
                    </h3>
                    {c.extraLines?.map((l) => (
                      <p key={l} className="text-sm text-neutral-500 mt-1">
                        {l}
                      </p>
                    ))}
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}