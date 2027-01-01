import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Reveal from "@/app/components/Reveal";
import ToolCard, { AffiliateDisclosure } from "@/app/components/ToolCard";
import { categories, categorySlugs, isToolCategory, tools } from "@/lib/ai-tools";

export function generateStaticParams() {
  return categorySlugs.map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!isToolCategory(category)) return {};
  const info = categories[category];

  return {
    title: `${info.name} | Aarqotech`,
    description: info.intro,
    alternates: { canonical: `/ai-tools/${category}` },
  };
}

export default async function AiToolCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!isToolCategory(category)) notFound();

  const info = categories[category];
  const categoryTools = tools.filter((tool) => tool.category === category);

  return (
    <main className="w-full bg-bg text-text relative overflow-x-clip">
      <Navbar />

      <div className="relative z-10 pt-36 pb-28 px-6 sm:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto space-y-16">
          <Reveal className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-extrabold text-xs tracking-widest uppercase">
              {info.tagline}
            </span>
            <h1 className="text-fluid-xl sm:text-6xl font-black tracking-tight uppercase">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {info.name}
              </span>
            </h1>
            <p className="text-[15px] sm:text-lg text-muted font-medium">{info.intro}</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryTools.map((tool, i) => (
              <Reveal key={tool.name} delay={(i % 3) * 0.08} className="h-full">
                <ToolCard tool={tool} />
              </Reveal>
            ))}
          </div>

          <AffiliateDisclosure />

          <div className="text-center">
            <Link
              href="/ai-tools"
              className="max-sm:inline-flex max-sm:items-center max-sm:min-h-11 text-xs font-extrabold uppercase tracking-widest text-primary hover:text-text transition-colors"
            >
              ← Back to all AI tools
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
