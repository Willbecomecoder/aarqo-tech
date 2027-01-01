import Link from "next/link";
import type { Tool } from "@/lib/tools";

export type ToolSummary = Pick<Tool, "slug" | "name" | "description" | "trustBadge">;

export default function FreeToolCard({ tool }: { tool: ToolSummary }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="h-full flex flex-col bg-surface border border-border hover:border-primary/50 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 group"
    >
      <h3 className="text-lg font-black uppercase tracking-wide group-hover:text-accent transition-colors">
        {tool.name}
      </h3>
      <p className="text-sm text-muted mt-2">{tool.description}</p>
      <span className="mt-auto pt-4 text-xs font-extrabold uppercase tracking-widest text-primary">
        {tool.trustBadge}
      </span>
    </Link>
  );
}
