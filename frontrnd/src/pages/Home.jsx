import React from "react";
import HeroSection from "../components/home/HeroSection";
import ServicesSection from "../components/home/ServicesSection";
import ProjectsSection from "../components/home/ProjectsSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import ContactPreview from "../components/home/ContactPreview";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ContactPreview />
    </div>
  );
}
