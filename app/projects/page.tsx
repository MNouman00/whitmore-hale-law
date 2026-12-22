import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cases = [
  {
    slug: "corporate",
    title: "Corporate Acquisition",
    summary: "Advised a SaaS client on a $40M cross-border acquisition.",
    result: "$40M",
  },
  {
    slug: "litigation",
    title: "Commercial Litigation",
    summary: "Defended a manufacturer in a breach-of-contract trial.",
    result: "Dismissed",
  },
  {
    slug: "property",
    title: "Property Acquisition",
    summary: "Closed a multi-parcel commercial development deal.",
    result: "Zoned & Closed",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[var(--ivory)] min-h-screen py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs tracking-[0.25em] uppercase text-[var(--gold)] mb-3">
            Our Work
          </p>
          <h1 className="font-serif-display text-4xl md:text-6xl text-[var(--navy)]">
            Case <span className="italic">Studies</span>
          </h1>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {cases.map((c) => (
              <Link
                key={c.slug}
                href={`/projects/${c.slug}`}
                className="bg-white p-8 border-t-2 border-[var(--gold)] hover:shadow-lg transition"
              >
                <div className="text-xs uppercase tracking-widest text-[var(--gold)]">
                  Result: {c.result}
                </div>
                <h2 className="font-serif-display text-2xl text-[var(--navy)] mt-3">
                  {c.title}
                </h2>
                <p className="text-sm text-neutral-600 mt-3">{c.summary}</p>
                <span className="inline-block mt-5 text-sm text-[var(--gold)]">
                  Read case →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}