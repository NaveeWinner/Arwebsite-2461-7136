import { lazy, Suspense } from "react";
import Navbar from "../components/Navbar";
import CursorGlow from "../components/CursorGlow";
import ParticleField from "../components/ParticleField";
import HeroSection from "../components/HeroSection";
import TrustBar from "../components/TrustBar";
import FeaturesSection from "../components/FeaturesSection";
import ScanToPaySection from "../components/ARDemoSection";
import SocialProof from "../components/SocialProof";
import PricingSection from "../components/PricingSection";
import InactivityBanner from "../components/InactivityBanner";
import Footer from "../components/Footer";
import ContractorCard from "../components/ContractorCard";

const Showcase3D = lazy(() => import("../components/Showcase3D"));

function SectionLoader() {
  return (
    <div className="py-24 flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-[#1E40AF] border-t-transparent animate-spin opacity-40" />
    </div>
  );
}

export default function Index() {
  return (
    <div className="relative min-h-screen" style={{ background: "#FAFBFD" }}>
      {/* Global layer effects */}
      <ParticleField />
      <CursorGlow />

      {/* Site */}
      <div className="relative" style={{ zIndex: 2 }}>
        <Navbar />
        <HeroSection />
        <TrustBar />
        <FeaturesSection />
        <ContractorCard />
        <Suspense fallback={<SectionLoader />}>
          <Showcase3D />
        </Suspense>
        <ScanToPaySection />
        <SocialProof />
        <PricingSection />
        <InactivityBanner />
        <Footer />
      </div>
    </div>
  );
}
