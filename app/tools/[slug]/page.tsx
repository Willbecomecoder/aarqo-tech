import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FreeToolCard from "@/app/components/FreeToolCard";
import JsonLd, { breadcrumbs } from "@/app/components/JsonLd";
import Navbar from "@/app/components/Navbar";
import ToolRunner from "@/app/components/ToolRunner";
import ToolsCta from "@/app/components/ToolsCta";
import { SITE_URL } from "@/lib/ai-tools";
import { freeTools, getTool, type ToolCategoryId } from "@/lib/tools";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return freeTools.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = getTool((await params).slug);
  if (!tool) return {};
  const { title, description, keywords, primaryKeyword } = tool;
  const path = `/tools/${tool.slug}`;

  return {
    title,
    description,
    keywords: [primaryKeyword, ...keywords],
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "AarqoTech", type: "website" },
    twitter: { card: "summary", title, description },
  };
}

const appCategories: Record<ToolCategoryId, string> = {
  image: "MultimediaApplication",
  pdf: "UtilitiesApplication",
  security: "UtilitiesApplication",
  calculators: "UtilitiesApplication",
  text: "UtilitiesApplication",
};

const heading = "text-fluid-md sm:text-4xl font-black uppercase tracking-tight";

export default async function ToolPage({ params }: Props) {
  const tool = getTool((await params).slug);
  if (!tool) notFound();

  const usesFiles = tool.category === "image" || tool.category === "pdf";
  const related = tool.related.flatMap((slug) => getTool(slug) ?? []);

  return (
    <main className="w-full bg-bg text-text relative overflow-x-clip">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: tool.name,
          description: tool.description,
          url: `${SITE_URL}/tools/${tool.slug}`,
          applicationCategory: appCategories[tool.category],
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          publisher: { "@type": "Organization", name: "AarqoTech", url: SITE_URL },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: tool.faqs.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }}
      />
      <JsonLd
        data={breadcrumbs([
          ["Home", ""],
          ["Tools", "/tools"],
          [tool.name, `/tools/${tool.slug}`],
        ])}
      />
      <Navbar />

      <div className="relative z-10 pt-28 sm:pt-36 pb-28 px-4 sm:px-12 lg:px-20 space-y-20">
        <div className="max-w-3xl mx-auto space-y-8">
          <header className="text-center space-y-5">
            <Link
              href="/tools"
              className="inline-block max-sm:inline-flex max-sm:items-center max-sm:min-h-11 py-1 text-xs font-extrabold uppercase tracking-widest text-primary hover:text-text transition-colors"
            >
              ← All free tools
            </Link>
            <h1 className="text-fluid-xl sm:text-6xl font-black tracking-tight uppercase">{tool.h1}</h1>
            <p>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-extrabold text-xs tracking-widest uppercase">
                {tool.trustBadge}
              </span>
            </p>
            <p className="text-[15px] sm:text-lg text-muted font-medium">
              {usesFiles ? "Free, no sign-up, files never leave your browser" : "Free, no sign-up, runs in your browser"}
            </p>
          </header>
          <ToolRunner slug={tool.slug} />
        </div>

        <section className="max-w-3xl mx-auto space-y-6">
          <h2 className={heading}>How to {tool.action}</h2>
          <ol className="space-y-4">
            {tool.howTo.map((step, i) => (
              <li key={step} className="flex gap-4 text-muted leading-relaxed">
                <span className="font-mono font-black text-primary" aria-hidden="true">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section className="max-w-3xl mx-auto space-y-6">
          <h2 className={heading}>Why use this tool</h2>
          {tool.intro.map((paragraph) => (
            <p key={paragraph} className="text-muted leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="max-w-3xl mx-auto space-y-6">
          <h2 className={heading}>Frequently asked questions</h2>
          {tool.faqs.map(({ question, answer }) => (
            <details
              key={question}
              className="group bg-surface border border-border hover:border-primary/50 rounded-3xl p-6 transition-colors duration-500"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-black text-text tracking-wide">{question}</h3>
                <svg
                  className="w-5 h-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="text-muted text-sm sm:text-base leading-relaxed pt-3">{answer}</p>
            </details>
          ))}
        </section>

        <section className="max-w-7xl mx-auto space-y-6">
          <h2 className={`${heading} text-center`}>Related tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {related.map((item) => (
              <FreeToolCard key={item.slug} tool={item} />
            ))}
          </div>
        </section>

        <ToolsCta />
      </div>
    </main>
  );
}
