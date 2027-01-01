import { WHATSAPP_NUMBER } from "@/lib/ai-tools";
import { freeTools, type ToolCategoryId } from "@/lib/tools";
import FooterNav, { type FooterColumn } from "./FooterNav";

/** New tools show up here on their own, up to 6 per column. Set `footer` in lib/tools.ts to rename or hide one. */
const toolLinks = (...categories: ToolCategoryId[]): FooterColumn["links"] =>
  freeTools
    .filter((tool) => categories.includes(tool.category) && tool.footer !== false)
    .slice(0, 6)
    .map((tool) => [tool.footer || tool.name, `/tools/${tool.slug}`]);

const footerColumns: FooterColumn[] = [
  { title: "Image tools", links: toolLinks("image") },
  { title: "PDF tools", links: toolLinks("pdf") },
  { title: "Calculators", links: toolLinks("calculators") },
  { title: "Other tools", links: [...toolLinks("security", "text"), ["View all tools", "/tools"]] },
  {
    title: "Services",
    links: [
      ["Website Development", "/#websites"],
      ["AI Voice Agents", "/#ai-calling-agents"],
      ["AI Automation", "/#ai-automation"],
      ["AI Bots", "/#ai-bots"],
      ["Marketing", "/#marketing"],
      ["AI UGC Video Ads", "/#ai-ugc-video-ads"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Projects", "/#projects"],
      ["AI Tools", "/ai-tools"],
      ["Free Tools", "/tools"],
      ["Contact", "/#contact"],
      ["Privacy Policy", "/privacy-policy"],
      ["Terms", "/terms"],
    ],
  },
];

/** Rendered once, in app/layout.tsx, so it shows on every page. */
export default function Footer() {
  return (
    <footer className="relative mt-auto w-full px-6 sm:px-12 lg:px-20 pt-6 pb-12 sm:py-16 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <FooterNav columns={footerColumns} />

        <div className="mt-8 sm:mt-12 sm:pt-8 sm:border-t border-border flex flex-col lg:flex-row items-center justify-between gap-4 text-sm text-muted">
          <div className="flex flex-wrap items-center justify-center gap-x-8 font-bold text-text">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Aarqotech, I'd like to talk about a project")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-11 hover:text-primary transition-colors"
            >
              WhatsApp +91 95363 26702
            </a>
            <a href="mailto:aarqotech@gmail.com" className="inline-flex items-center min-h-11 hover:text-primary transition-colors">
              aarqotech@gmail.com
            </a>
          </div>
          <div className="flex items-center justify-center gap-3.5">
            {/* 1. Instagram */}
            <a
              href="https://www.instagram.com/aarqotech/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="group relative p-3 rounded-full bg-text/5 border border-border text-muted hover:text-primary hover:border-primary/50 hover:bg-primary/10 hover:shadow-glow-lg transition-all duration-300"
            >
              <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            {/* 2. LinkedIn */}
            <a
              href="https://www.linkedin.com/in/shivani-singh-297104219?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="group relative p-3 rounded-full bg-text/5 border border-border text-muted hover:text-primary hover:border-primary/50 hover:bg-primary/10 hover:shadow-glow-lg transition-all duration-300"
            >
              <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          </div>
          <p>© {new Date().getFullYear()} AarqoTech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
