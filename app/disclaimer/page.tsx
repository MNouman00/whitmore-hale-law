import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DisclaimerPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs tracking-[0.25em] uppercase text-[var(--gold)] mb-3">
            Legal Notice
          </p>
          <h1 className="font-serif-display text-4xl md:text-5xl text-[var(--navy)]">
            Disclaimer
          </h1>
          <div className="mt-8 space-y-5 text-neutral-600 leading-relaxed">
            <p>
              The information on this website is for general informational
              purposes only and does not constitute legal advice.
            </p>
            <p>
              Contacting Whitmore &amp; Hale does not create an attorney-client
              relationship until a written engagement agreement is signed.
            </p>
            <p>
              Prior results do not guarantee a similar outcome. Do not send
              confidential information through this website before speaking with
              an attorney.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}