import type { Metadata } from "next";
import JsonLd, { breadcrumbs } from "@/app/components/JsonLd";
import Navbar from "@/app/components/Navbar";
import ToolSearch from "@/app/components/ToolSearch";
import ToolsCta from "@/app/components/ToolsCta";
import { freeTools, toolCategories, toolCategoryIds } from "@/lib/tools";

const title = "Free Online Tools – Image, PDF, QR & Calculators";
const description =
  "Compress images, merge PDFs, make QR codes, format JSON and work out EMI, GST and more. Free, browser-based tools with no signup.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools" },
  openGraph: { title, description, url: "/tools", siteName: "AarqoTech", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function ToolsPage() {
  const groups = toolCategoryIds.map((id) => ({
    id,
    ...toolCategories[id],
    tools: freeTools
      .filter((tool) => tool.category === id)
      .map(({ slug, name, description, trustBadge, primaryKeyword, keywords }) => ({
        slug,
        name,
        description,
        trustBadge,
        search: [name, toolCategories[id].name, primaryKeyword, ...keywords].join(" ").toLowerCase(),
      })),
  }));

  return (
    <main className="w-full bg-bg text-text relative overflow-x-clip">
      <JsonLd
        data={breadcrumbs([
          ["Home", ""],
          ["Tools", "/tools"],
        ])}
      />
      <Navbar />
      <div className="relative z-10 pt-36 pb-28 px-6 sm:px-12 lg:px-20 space-y-16">
        <header className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-fluid-xl sm:text-6xl font-black tracking-tight uppercase">
            Free Online{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Tools
            </span>
          </h1>
          <p className="text-[15px] sm:text-lg text-muted font-medium max-w-2xl mx-auto">
            Free online tools: PDF merger, image compressor, QR code generator, JSON formatter and calculators. No signup, no login, runs in your browser.
          </p>
        </header>
        <div className="max-w-7xl mx-auto">
          <ToolSearch groups={groups} />
        </div>
        <ToolsCta />
      </div>
    </main>
  );
}
