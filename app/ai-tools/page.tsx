import type { Metadata } from "next";
import Link from "next/link";
import AiToolsFAQ from "@/app/components/AiToolsFAQ";
import { EmailSignup } from "@/app/components/ContactSection";
import JsonLd, { breadcrumbs } from "@/app/components/JsonLd";
import Navbar from "@/app/components/Navbar";
import { AffiliateDisclosure } from "@/app/components/ToolCard";
import { AiToolDirectory } from "@/app/components/ToolSearch";
import { SITE_URL, categories, categorySlugs, toolLogo, tools } from "@/lib/ai-tools";
import { categoryNames } from "@/lib/projects";

const title = "AI Tools Directory: Compare by Price & Use | Aarqotech";
const description =
  "Search AI website builders, voice agents, chatbots, automation and marketing tools. Filter by price and category, or have Aarqotech build it for you.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ai-tools" },
  openGraph: { title, description, url: "/ai-tools", siteName: "AarqoTech", type: "website" },
  twitter: { card: "summary", title, description },
};

const itemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "AI Tools Directory",
  numberOfItems: tools.length,
  itemListElement: tools.map((tool, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: tool.name,
    description: tool.headline,
    url: tool.url,
    image: `${SITE_URL}${toolLogo(tool)}`,
  })),
};

const links: [title: string, items: [label: string, href: string][]][] = [
  ["Guides by category", categorySlugs.map((slug) => [categories[slug].name, `/ai-tools/${slug}`])],
  [
    "See what we've built",
    Object.entries(categoryNames).map(([slug, name]) => [`${name} projects`, `/projects/${slug}`]),
  ],
  ["Free to use", [["Free online tools", "/tools"]]],
];

export default function AiToolsPage() {
  return (
    <main className="w-full bg-bg text-text relative overflow-x-clip">
      <JsonLd data={itemList} />
      <JsonLd
        data={breadcrumbs([
          ["Home", ""],
          ["AI Tools", "/ai-tools"],
        ])}
      />
      <Navbar />

      <div className="relative z-10 max-w-7xl mx-auto pt-28 sm:pt-36 pb-28 px-6 sm:px-12 lg:px-20 space-y-16 sm:space-y-20">
        <div className="space-y-6 sm:space-y-8">
          <header className="text-center space-y-3">
            <h1 className="text-fluid-xl sm:text-5xl font-black tracking-tight uppercase">
              AI Tools{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Directory</span>
            </h1>
            <p className="text-[15px] sm:text-lg text-muted font-medium">
              Find the right AI tool for your business, or have us build it for you.
            </p>
          </header>
          <AiToolDirectory />
        </div>

        <div className="space-y-6">
          <EmailSignup />
          <AffiliateDisclosure />
        </div>

        <nav aria-label="More to explore" className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {links.map(([heading, items]) => (
            <div key={heading}>
              <h2 className="text-lg font-black uppercase tracking-wide">{heading}</h2>
              <ul className="mt-2">
                {items.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-flex items-center min-h-11 text-sm font-medium text-muted hover:text-primary transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <AiToolsFAQ />
      </div>
    </main>
  );
}
