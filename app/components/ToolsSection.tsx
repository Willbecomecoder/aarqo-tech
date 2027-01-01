import Link from "next/link";
import { freeTools, toolCategories, toolCategoryIds } from "@/lib/tools";

export default function ToolsSection() {
  return (
    <section id="tools" className="max-sm:scroll-mt-12 relative w-full py-12 sm:py-28 px-6 sm:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-extrabold text-xs tracking-widest uppercase">
            Free Tools
          </span>
          <h2 className="text-fluid-lg sm:text-6xl font-black text-text tracking-tight uppercase">
            Everyday tasks,{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              done in seconds
            </span>
          </h2>
          <p className="text-[15px] sm:text-lg text-muted font-medium">
            {freeTools.length} free tools that run in your browser. No sign-up needed.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {toolCategoryIds.map((id) => (
            <div key={id} className="bg-surface border border-border rounded-3xl p-6">
              <h3 className="text-lg font-black text-text uppercase tracking-wide">{toolCategories[id].name}</h3>
              <ul className="mt-3">
                {freeTools
                  .filter((tool) => tool.category === id)
                  .map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={`/tools/${tool.slug}`}
                        className="flex items-center min-h-11 text-sm font-medium text-muted hover:text-primary transition-colors"
                      >
                        {tool.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/tools"
            className="inline-block px-8 py-4 rounded-full border border-muted/60 hover:border-primary text-text hover:text-primary font-extrabold text-xs sm:text-sm tracking-wider uppercase transition-colors"
          >
            See all free tools
          </Link>
        </div>
      </div>
    </section>
  );
}
