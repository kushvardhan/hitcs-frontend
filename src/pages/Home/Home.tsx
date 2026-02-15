import React from "react";
import HeroSlider from "../../components/hero/HeroSlider";
import WhoWeAreSection from "../../components/hero/WhoWeAreSection";
import Services from "../../components/sections/Services";
import ClientShowcase from "../../components/hero/ClientShowcase";
import InfiniteCarousel from "../../components/hero/InfiniteCarousel";
import ContactSection from "../../components/hero/ContactSection";
import KineticEnterpriseHub from "../../components/hero/BusinessHeroSection";

const HomePage: React.FC = () => {
  return (
     <main className="w-full overflow-x-hidden">
      <HeroSlider />
      <WhoWeAreSection />
      <KineticEnterpriseHub />
      <Services />
      <ClientShowcase />
      <InfiniteCarousel />
      <ContactSection />
    </main>
  );
};

export default HomePage;
