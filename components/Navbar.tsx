"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/attorneys", label: "Attorneys" },
  { href: "/contact", label: "Contacts" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-100">
      <div className="mx-auto max-w-7xl px-6 h-24 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/" className="font-serif-display text-3xl tracking-tight text-[var(--navy)]">
            whitmore<span className="text-[var(--gold)]">&amp;</span>hale
          </Link>

          <div className="hidden md:flex bg-[var(--navy)] text-white px-7 py-4">
            <span className="text-xs font-semibold tracking-wider">
              +1 (617) 555-0188
            </span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-neutral-800 hover:text-[var(--gold)] transition"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-[var(--gold)] text-white text-sm font-semibold px-6 py-3 hover:bg-[var(--gold-light)] transition"
          >
            Free Consultation
          </Link>
        </nav>

        <button
          className="lg:hidden text-[var(--navy)]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current" />
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white px-6 py-4 space-y-3 border-t border-neutral-100">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-neutral-700 hover:text-[var(--gold)] text-sm"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}