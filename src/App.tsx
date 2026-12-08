import { useState } from "react";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { LicenseOptionsSection } from "./components/LicenseOptionsSection";
import { DifferentialsSection } from "./components/DifferentialsSection";
import { GiftCnhSection } from "./components/GiftCnhSection";
import { ProcessSection } from "./components/ProcessSection";
import { FaqSection } from "./components/FaqSection";
import { ConversionSection } from "./components/ConversionSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { PrivacyPolicyModal } from "./components/PrivacyPolicyModal";

export function App() {
  useRevealOnScroll();
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Navbar />
      <main>
        <HeroSection />
        <LicenseOptionsSection />
        <DifferentialsSection />
        <GiftCnhSection />
        <ProcessSection />
        <FaqSection />
        <ConversionSection />
      </main>
      <Footer onOpenPrivacyPolicy={() => setPrivacyOpen(true)} />
      <FloatingWhatsApp />
      <PrivacyPolicyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}

export default App;
