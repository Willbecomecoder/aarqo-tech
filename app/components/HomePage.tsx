import type { ReactNode } from "react";
import Hero from "./Hero";
import ServicesExperience from "./ServicesExperience";
import ProjectsSection from "./ProjectsSection";
import FAQSection from "./FAQSection";
import ContactSection from "./ContactSection";

export default function HomePage({ toolsSection }: { toolsSection: ReactNode }) {
  return (
    <main className="w-full bg-bg text-text relative overflow-x-clip select-none">
      <Hero />
      <ServicesExperience />
      <ProjectsSection />
      {toolsSection}
      <FAQSection />
      <ContactSection />
    </main>
  );
}
