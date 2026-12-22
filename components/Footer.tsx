"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const practiceLinks = [
  { label: "Corporate & M&A", href: "/projects/corporate" },
  { label: "Civil Litigation", href: "/projects/litigation" },
  { label: "Property & Zoning", href: "/projects/property" },
  { label: "Family Law", href: "/projects/family" },
  { label: "Estate Planning", href: "/projects/estate" },
];

const firmLinks = [
  { label: "About the Firm", href: "/attorneys" },
  { label: "Our Attorneys", href: "/attorneys" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Contact & Directions", href: "/contact" },
  { label: "Careers", href: "/contact" },
];

const contacts = [
  { label: "General Inquiries", email: "hello@whitmorehale.law" },
  { label: "New Clients", email: "intake@whitmorehale.law" },
  { label: "Careers", email: "careers@whitmorehale.law" },
  { label: "Press & Media", email: "media@whitmorehale.law" },
];

const socials = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    path: "M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.02h4.56V24H.22V8.02zM8.34 8.02h4.37v2.18h.06c.61-1.16 2.1-2.38 4.32-2.38 4.62 0 5.47 3.04 5.47 6.99V24h-4.56v-7.2c0-1.72-.03-3.93-2.4-3.93-2.4 0-2.77 1.87-2.77 3.8V24H8.34V8.02z",
  },
  {
    name: "X",
    href: "https://x.com",
    path: "M18.9 2H22l-6.77 7.74L23.2 22h-6.23l-4.88-6.38L6.5 22H3.36l7.24-8.28L2.8 2h6.39l4.41 5.83L18.9 2zm-1.1 18.2h1.72L7.25 3.7H5.4l12.4 16.5z",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    path: "M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99C18.34 21.13 22 16.99 22 12z",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    path: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.34 4.14.63c-.79.31-1.46.72-2.12 1.39C1.35 2.68.94 3.35.63 4.14.34 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.27 2.15.56 2.91.31.79.72 1.46 1.39 2.12.66.66 1.33 1.08 2.12 1.39.76.29 1.64.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.27 2.91-.56.79-.31 1.46-.72 2.12-1.39.66-.66 1.08-1.33 1.39-2.12.29-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.27-2.15-.56-2.91-.31-.79-.72-1.46-1.39-2.12C20.61 1.35 19.94.94 19.15.63c-.76-.29-1.64-.5-2.91-.56C14.96.01 14.55 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-10.4a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#070d1f] text-white relative overflow-hidden">
      {/* Animated dark-blue legal wireframe background */}
      <motion.svg
        viewBox="0 0 800 500"
        animate={{ opacity: [0.12, 0.28, 0.12] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-16 bottom-0 w-[620px] h-[420px]"
        fill="none"
        stroke="#1f5eff"
        strokeOpacity="0.35"
      >
        <path d="M90 420 V180 M170 420 V180 M250 420 V180 M330 420 V180" strokeWidth="2" />
        <path d="M50 180 L210 90 L370 180 Z" strokeWidth="2" />
        <path d="M40 420 H380" strokeWidth="3" />
        <path d="M520 120 V360" strokeWidth="2.5" />
        <path d="M430 160 H610" strokeWidth="2.5" />
        <path d="M430 160 L400 240 H460 Z" strokeWidth="1.5" />
        <path d="M610 160 L580 240 H640 Z" strokeWidth="1.5" />
        <path d="M470 380 H570" strokeWidth="3" />
      </motion.svg>

      {/* Top firm band */}
      <div className="relative z-10 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-16 grid lg:grid-cols-12 gap-12">
          {/* Firm identity */}
          <div className="lg:col-span-4">
            <Link href="/" className="font-serif-display text-3xl tracking-tight">
              whitmore<span className="text-[var(--gold)]">&amp;</span>hale
            </Link>
            <p className="text-sm text-white/60 mt-4 max-w-sm leading-relaxed">
              Attorneys &amp; Counselors at Law. Strategic representation for
              businesses, families, and property owners in Boston and across
              Massachusetts.
            </p>

            <div className="mt-6 text-xs uppercase tracking-[0.2em] text-[var(--gold-light)]">
              Admitted in Massachusetts · Federal Bars
            </div>

            {/* Social media icons */}
            <div className="flex items-center gap-3 mt-7">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  whileHover={{ y: -4, scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className="w-10 h-10 rounded-full border border-white/15 grid place-items-center text-white/70 hover:text-white hover:border-[var(--gold)] hover:bg-[var(--gold)]/15 transition"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Practice links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm uppercase tracking-widest text-[var(--gold-light)] mb-5">
              Practice Areas
            </h4>
            <ul className="space-y-3">
              {practiceLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1 text-sm text-white/65 hover:text-white transition"
                  >
                    <span className="transition-transform group-hover:translate-x-1">
                      {l.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Firm links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm uppercase tracking-widest text-[var(--gold-light)] mb-5">
              The Firm
            </h4>
            <ul className="space-y-3">
              {firmLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1 text-sm text-white/65 hover:text-white transition"
                  >
                    <span className="transition-transform group-hover:translate-x-1">
                      {l.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <h4 className="text-sm uppercase tracking-widest text-[var(--gold-light)] mb-3">
                24/7 Counsel Line
              </h4>
              <p className="text-sm text-white/80 font-medium">
                (617) 555-0188
              </p>
              <p className="text-xs text-white/45 mt-1">
                Urgent matters &amp; after-hours
              </p>
            </div>
          </div>

          {/* Clean department contacts */}
          <div className="lg:col-span-4">
            <h4 className="text-sm uppercase tracking-widest text-[var(--gold-light)] mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              {contacts.map((d) => (
                <li key={d.email} className="border-l border-white/10 pl-4">
                  <p className="text-[11px] uppercase tracking-wider text-white/40">
                    {d.label}
                  </p>
                  <a
                    href={`mailto:${d.email}`}
                    className="text-sm text-white/80 hover:text-[var(--gold-light)] transition"
                  >
                    {d.email}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-white/10 text-xs text-white/50 leading-relaxed">
              200 State Street, Suite 1200
              <br />
              Boston, MA 02109
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer band */}
      <div className="relative z-10 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-8 grid md:grid-cols-3 gap-8 text-xs text-white/45 leading-relaxed">
          <div>
            <h5 className="text-white/70 uppercase tracking-widest mb-2">
              Attorney Advertising
            </h5>
            Prior results do not guarantee a similar outcome. The information on
            this website is for general purposes only and is not legal advice.
          </div>
          <div>
            <h5 className="text-white/70 uppercase tracking-widest mb-2">
              No Attorney–Client Relationship
            </h5>
            Contacting Whitmore &amp; Hale does not create an attorney-client
            relationship until a written engagement agreement is signed.
          </div>
          <div>
            <h5 className="text-white/70 uppercase tracking-widest mb-2">
              Confidentiality
            </h5>
            Do not send confidential or time-sensitive information through this
            website or email before speaking with an attorney.
          </div>
        </div>
      </div>

      {/* Bottom copyright + Made by ZEN.IT.SOLUTION */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
        <span>© 2026 Whitmore &amp; Hale LLP. All Rights Reserved.</span>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link href="/privacy" className="hover:text-white transition">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white transition">
            Terms of Use
          </Link>
          <Link href="/disclaimer" className="hover:text-white transition">
            Disclaimer
          </Link>

          <motion.span
            whileHover={{ scale: 1.04, color: "var(--gold-light)" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="inline-flex items-center gap-1.5 text-white/50 border-l border-white/15 pl-6"
          >
            Made by{" "}
            <a
              href="https://zenitsolution.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold tracking-wider text-[var(--gold-light)] hover:underline"
            >
              ZEN.IT.SOLUTION
            </a>
          </motion.span>
        </div>
      </div>
    </footer>
  );
}