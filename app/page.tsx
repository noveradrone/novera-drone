import AboutSection from "@/app/components/AboutSection";
import ContactSection from "@/app/components/ContactSection";
import CoverageSection from "@/app/components/CoverageSection";
import FaqSection from "@/app/components/FaqSection";
import Footer from "@/app/components/Footer";
import Hero from "@/app/components/Hero";
import InstagramSection from "@/app/components/InstagramSection";
import Navbar from "@/app/components/Navbar";
import PortfolioSection from "@/app/components/PortfolioSection";
import ScrollEffects from "@/app/components/ScrollEffects";
import ServicesSection from "@/app/components/ServicesSection";
import TestimonialsSection from "@/app/components/TestimonialsSection";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <Hero />
      <ScrollEffects />
      <AboutSection />
      <PortfolioSection />
      <ServicesSection />
      <CoverageSection />
      <TestimonialsSection />
      <InstagramSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
