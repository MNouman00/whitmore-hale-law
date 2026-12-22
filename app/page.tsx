import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Stats from "@/components/Stats";
import Philosophy from "@/components/Philosophy";
import PracticeAreas from "@/components/PracticeAreas";
import Testimonial from "@/components/Testimonial";
import Insights from "@/components/Insights";
import Team from "@/components/Team";
import CTA from "@/components/CTA";
import MapContact from "@/components/MapContact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <Hero />
        <TrustStrip />
        <Stats />
        <Philosophy />
        <PracticeAreas />
        <Testimonial />
        <Insights />
        <Team />
        <CTA />
        <MapContact />
        <Faq />
      </main>
      <FloatingCTA />
      <Footer />
    </>
  );
}