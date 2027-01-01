"use client";

import { projects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <section id="projects" className="max-sm:scroll-mt-12 relative w-full py-12 sm:py-28 px-6 sm:px-12 lg:px-20 z-10 bg-transparent">
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-20">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-extrabold text-xs tracking-widest uppercase">
            Featured Systems
          </span>
          <h2 className="text-fluid-lg sm:text-6xl font-black text-text tracking-tight uppercase">
            FEATURED{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              PROJECTS
            </span>
          </h2>
          <p className="text-[15px] sm:text-lg text-muted font-medium">
            Cinematic showcase of autonomous voice calling bots, enterprise query handlers, and high-performance WebGL identities.
          </p>
        </div>

        {/* Large Cinematic Projects Stack */}
        <div className="space-y-6 sm:space-y-12">
          {projects.filter((project) => project.featured).map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              ctaHref={`/projects/${project.category}`}
              ctaLabel="SEE THE BUILD"
            />
          ))}
        </div>

      </div>
    </section>
  );
}
