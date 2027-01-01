import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({
  project,
  ctaHref,
  ctaLabel,
  showWorkflow = false,
  as: Heading = "h3",
}: {
  project: Project;
  ctaHref: string;
  ctaLabel: string;
  showWorkflow?: boolean;
  as?: "h2" | "h3";
}) {
  const isExternal = ctaHref.startsWith("http");

  return (
    <div className="bg-surface border border-border hover:border-accent/50 rounded-3xl p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-500 group shadow-2xl">
      {/* Left Column: Number & Title */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-mono text-sm font-black text-accent tracking-widest">
            PROJECT {project.number}
          </span>
          <span className="w-12 h-[1px] bg-accent/40" />
          <span className="text-xs font-mono text-primary uppercase tracking-wider">
            {project.categoryLabel}
          </span>
          {project.featured && (
            <span className="px-2.5 py-0.5 rounded-full border border-border text-xs font-mono text-muted">
              Demo build
            </span>
          )}
        </div>

        <Heading className="text-fluid-md sm:text-5xl font-black text-text uppercase tracking-normal sm:tracking-wide group-hover:text-accent transition-colors">
          {project.title}
        </Heading>

        <p className="text-muted text-[15px] sm:text-base leading-relaxed font-normal pt-2">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 pt-4">
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3.5 py-1.5 rounded-full bg-text/5 border border-border text-xs font-mono text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Right Column: Interactive CTA */}
      <div className="lg:col-span-5 flex flex-col justify-end items-start lg:items-end space-y-4">
        <Link
          href={ctaHref}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="px-8 py-4 rounded-full border border-muted/60 hover:border-primary text-text hover:text-primary font-extrabold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 flex items-center gap-3"
        >
          <span>{ctaLabel}</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>

      {showWorkflow && project.workflowImage && (
        <div className="lg:col-span-12 rounded-2xl overflow-hidden border border-border bg-bg">
          <Image
            src={project.workflowImage}
            alt={`${project.title} automation workflow`}
            width={1660}
            height={700}
            unoptimized
            className="w-full h-auto"
          />
        </div>
      )}
    </div>
  );
}
