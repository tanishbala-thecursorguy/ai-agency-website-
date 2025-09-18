import { HeroSection } from "./components/hero-section";
import { FeaturesSection } from "./components/features-section";
import { DashboardPreview } from "./components/dashboard-preview";
import { BenefitsSection } from "./components/benefits-section";
import { TestimonialsSection } from "./components/testimonials-section";
import { PricingSection } from "./components/pricing-section";
import { FooterSection } from "./components/footer-section";
import { GetStartedPage } from "./components/get-started-page";
import { Toaster } from "./components/ui/sonner";
import { useState } from "react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'get-started'>('home');

  const handleGetStarted = () => {
    setCurrentPage('get-started');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
  };

  if (currentPage === 'get-started') {
    return (
      <>
        <GetStartedPage onBack={handleBackToHome} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <HeroSection onGetStarted={handleGetStarted} />
      <FeaturesSection />
      <DashboardPreview />
      <BenefitsSection />
      <TestimonialsSection />
      <PricingSection />
      <FooterSection />
      <Toaster />
    </div>
  );
}