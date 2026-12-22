import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const caseData = {
  corporate: {
    title: "Corporate & M&A",
    result: "$40M",
    practice: "Corporate Law",
    body: [
      "Our client, a fast-growing SaaS company, sought to acquire a competitor across two jurisdictions.",
      "We structured the deal, negotiated earn-outs, and managed regulatory filings.",
      "The transaction closed on schedule, preserving key talent and customer contracts.",
    ],
    highlights: ["Cross-border acquisition", "Earn-out structuring", "Regulatory filings"],
  },
  litigation: {
    title: "Civil Litigation",
    result: "Dismissed",
    practice: "Litigation",
    body: [
      "A manufacturer faced a breach-of-contract claim threatening a major supply relationship.",
      "Our team developed a dispositive motion strategy and prepared for trial.",
      "The court dismissed the claims, and the client avoided a costly trial.",
    ],
    highlights: ["Dispositive motion strategy", "Trial preparation", "Contract disputes"],
  },
  property: {
    title: "Property & Zoning",
    result: "Zoned & Closed",
    practice: "Property Law",
    body: [
      "A developer engaged us to assemble and close a multi-parcel site.",
      "We resolved title issues and secured zoning approvals.",
      "The deal closed on time and the development is now underway.",
    ],
    highlights: ["Multi-parcel assembly", "Title resolution", "Zoning approvals"],
  },
  family: {
    title: "Family Law",
    result: "Confidential Settlement",
    practice: "Family Law",
    body: [
      "We represented a client in a sensitive custody and asset division matter.",
      "Our team pursued a collaborative resolution while preparing for trial.",
      "The matter settled confidentially with favorable terms.",
    ],
    highlights: ["Custody advocacy", "Asset division", "Confidential settlement"],
  },
  estate: {
    title: "Estate Planning",
    result: "Multigenerational Trust",
    practice: "Estate Planning",
    body: [
      "A family business owner needed a plan for succession and wealth transfer.",
      "We drafted trusts, updated governance documents, and aligned tax strategy.",
      "The plan is now in place and reviewed annually.",
    ],
    highlights: ["Trust drafting", "Succession planning", "Tax alignment"],
  },
} as const;

type Slug = keyof typeof caseData;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = caseData[slug as Slug];
  if (!c) return { title: "Case Not Found" };
  return {
    title: `${c.title} — Whitmore & Hale`,
    description: c.body[0],
  };
}

export default function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen">
        <Suspense fallback={<div className="py-24 text-center text-neutral-500">Loading...</div>}>
          <CaseContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function CaseContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseData[slug as Slug];
  if (!c) notFound();

  return (
    <>
      <section className="bg-[var(--navy)] text-white py-24">
        <div className="mx-auto max-w-5xl px-6">
          <p className="text-xs tracking-[0.25em] uppercase text-[var(--gold-light)]">
            {c.practice}
          </p>
          <h1 className="font-serif-display text-4xl md:text-6xl mt-3">{c.title}</h1>
          <div className="mt-6 inline-block border border-[var(--gold)] px-5 py-2 text-[var(--gold-light)]">
            Outcome: {c.result}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 space-y-6 text-neutral-700 leading-relaxed">
        {c.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        <div className="pt-6 grid sm:grid-cols-3 gap-4">
          {c.highlights.map((h) => (
            <div key={h} className="border border-neutral-200 p-4 text-sm text-[var(--navy)]">
              {h}
            </div>
          ))}
        </div>

        <Link href="/projects" className="inline-block mt-6 text-[var(--gold)]">
          ← Back to case studies
        </Link>
      </section>
    </>
  );
}