import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd, { breadcrumbs } from "@/app/components/JsonLd";
import ProjectCard from "@/app/components/ProjectCard";
import { WHATSAPP_NUMBER } from "@/lib/ai-tools";
import { categoryNames, projects, services, type ProjectCategory } from "@/lib/projects";

export function generateStaticParams() {
  return Object.keys(categoryNames).map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const name = categoryNames[category as ProjectCategory];
  if (!name) return {};

  return {
    title: `${name} Projects | AarqoTech`,
    description: `${name} projects by AarqoTech: what we built and the tools behind each one. Want something similar for your business? Message us on WhatsApp.`,
    alternates: { canonical: `/projects/${category}` },
  };
}

export default async function CategoryProjectsPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const name = categoryNames[category as ProjectCategory];
  if (!name) notFound();

  const categoryProjects = projects.filter((project) => project.category === category);

  const service = services.find((s) => s.category === category)!;

  return (
    <main className="w-full bg-bg text-text relative overflow-hidden">
      <JsonLd data={breadcrumbs([["Home", "/"], [`${name} Projects`, `/projects/${category}`]])} />
      <section className="relative w-full py-14 sm:py-28 px-6 sm:px-12 lg:px-20 z-10 bg-bg">
        <div className="max-w-7xl mx-auto space-y-10 sm:space-y-20">
          {/* Section Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-extrabold text-xs tracking-widest uppercase">
              Featured Systems
            </span>
            <h1 className="text-fluid-xl sm:text-6xl font-black text-text tracking-tight uppercase">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {name}
              </span>{" "}
              PROJECTS
            </h1>
            <p className="text-[15px] sm:text-lg text-muted font-medium">
              {service.description}
            </p>
          </div>

          {/* Projects Stack */}
          {categoryProjects.length > 0 ? (
            <div className="space-y-6 sm:space-y-12">
              {categoryProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  ctaHref={project.liveUrl ?? "/#contact"}
                  ctaLabel={project.liveUrl ? "VISIT LIVE SITE" : "ENQUIRE ABOUT THIS BUILD"}
                  showWorkflow
                  as="h2"
                />
              ))}
            </div>
          ) : (
            <p className="text-[15px] sm:text-lg text-muted font-medium text-center">
              More builds coming soon.
            </p>
          )}

          <div className="text-center space-y-8">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Aarqotech, I'm interested in ${service.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-12 px-8 rounded-full bg-whatsapp text-bg hover:bg-whatsapp/85 font-extrabold text-sm tracking-wide transition-colors"
            >
              Chat on WhatsApp about {service.name}
            </a>
            <nav
              aria-label="More projects and services"
              className="flex flex-wrap justify-center gap-x-8 text-sm font-bold text-primary [&>a]:inline-flex [&>a]:items-center [&>a]:min-h-11 [&>a:hover]:text-text"
            >
              <Link href="/#services">All services</Link>
              {Object.entries(categoryNames)
                .filter(([slug]) => slug !== category)
                .map(([slug, label]) => (
                  <Link key={slug} href={`/projects/${slug}`}>{label} projects</Link>
                ))}
            </nav>
          </div>
        </div>
      </section>
    </main>
  );
}
