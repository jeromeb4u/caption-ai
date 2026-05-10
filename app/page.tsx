import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import CaptionPreview from "./components/CaptionPreview";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import StatsBar from "./components/StatsBar";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import CTABanner from "./components/CTABanner";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <NavBar />
      <main>
        <Hero />
        <CaptionPreview />
        <Features />
        <HowItWorks />
        <StatsBar />
        <Testimonials />
        <Pricing />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
