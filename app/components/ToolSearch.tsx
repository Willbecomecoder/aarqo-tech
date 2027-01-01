"use client";

import { useState } from "react";
import {
  WHATSAPP_NUMBER,
  categories,
  categoryLabel,
  directoryFilters,
  pricingOptions,
  toolLink,
  tools,
  type Pricing,
} from "@/lib/ai-tools";
import FreeToolCard, { type ToolSummary } from "./FreeToolCard";
import { DirectoryCard, ToolLogo } from "./ToolCard";

export type ToolGroup = {
  id: string;
  name: string;
  tagline: string;
  tools: (ToolSummary & { search: string })[];
};

export default function ToolSearch({ groups }: { groups: ToolGroup[] }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = groups
    .map((group) => ({
      ...group,
      tools: group.tools.filter((tool) => words.every((word) => tool.search.includes(word))),
    }))
    .filter((group) => group.tools.length);
  const count = matches.reduce((sum, group) => sum + group.tools.length, 0);

  return (
    <div className="space-y-16">
      <div className="max-w-xl mx-auto">
        <label htmlFor="tool-search" className="block text-xs font-mono font-bold text-muted uppercase mb-2">
          Search tools
        </label>
        <input
          id="tool-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try “pdf” or “gst”"
          autoComplete="off"
          className="w-full px-5 py-4 rounded-xl bg-text/5 border border-border text-text placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-base sm:text-sm font-medium"
        />
        <p role="status" className="mt-2 min-h-5 text-sm text-muted">
          {words.length > 0 && (count ? `${count} tool${count === 1 ? "" : "s"} found` : "No tools match. Try another word.")}
        </p>
      </div>

      {matches.map((group) => (
        <section key={group.id} id={group.id} className="space-y-6 scroll-mt-28">
          <div className="space-y-2">
            <h2 className="text-fluid-md sm:text-4xl font-black uppercase tracking-tight">{group.name}</h2>
            <p className="text-muted font-medium">{group.tagline}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {group.tools.map((tool) => (
              <FreeToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const PAGE_SIZE = 12;

const directory = tools.map((tool) => ({
  tool,
  label: categoryLabel(tool.category),
  search: [tool.name, categoryLabel(tool.category), categories[tool.category].name, tool.pricing, tool.headline, tool.description, tool.bestFor]
    .join(" ")
    .toLowerCase(),
}));

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 min-h-11 px-4 rounded-full border text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
        active ? "bg-primary border-primary text-bg" : "border-muted/60 text-text hover:border-primary hover:text-primary"
      }`}
    >
      {children}
    </button>
  );
}

/** The searchable AI tools list on /ai-tools. Every card is in the server HTML; later ones stay hidden until "Load more". */
export function AiToolDirectory() {
  const [query, setQuery] = useState("");
  const [pricing, setPricing] = useState<Pricing | null>(null);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<"newest" | "az">("newest");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const filtering = words.length > 0 || pricing !== null || category !== "All";
  const matches = directory
    .filter(
      ({ tool, label, search }) =>
        (!pricing || tool.pricing === pricing) &&
        (category === "All" || label === category) &&
        words.every((word) => search.includes(word))
    )
    .sort((a, b) =>
      sort === "az" ? a.tool.name.localeCompare(b.tool.name) : b.tool.added.localeCompare(a.tool.added)
    );

  // Any change to the list starts again from the first page
  const change = <T,>(set: (value: T) => void) => (value: T) => {
    set(value);
    setLimit(PAGE_SIZE);
  };
  const reset = () => {
    setQuery("");
    setPricing(null);
    change(setCategory)("All");
  };

  return (
    <div className="space-y-5">
      <div className="sticky top-[78px] z-40 -mx-6 px-6 py-3 bg-bg sm:static sm:mx-0 sm:p-0">
        <label htmlFor="ai-tool-search" className="sr-only">
          Search AI tools
        </label>
        <input
          id="ai-tool-search"
          type="search"
          value={query}
          onChange={(e) => change(setQuery)(e.target.value)}
          placeholder="Search by name or task"
          autoComplete="off"
          className="w-full min-h-14 sm:min-h-16 px-5 sm:px-6 rounded-2xl bg-surface border border-muted/60 text-text placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-base sm:text-lg font-medium"
        />
      </div>

      <div role="group" aria-label="Filter by pricing" className="flex flex-wrap gap-2">
        {pricingOptions.map((option) => (
          <Chip
            key={option}
            active={pricing === option}
            onClick={() => change(setPricing)(pricing === option ? null : option)}
          >
            {option}
          </Chip>
        ))}
      </div>

      <div
        role="group"
        aria-label="Filter by category"
        className="flex gap-2 -mx-6 px-6 py-1 sm:mx-0 sm:px-1 overflow-x-auto [scrollbar-width:none]"
      >
        {["All", ...directoryFilters.map(({ label }) => label)].map((label) => (
          <Chip key={label} active={category === label} onClick={() => change(setCategory)(label)}>
            {label}
          </Chip>
        ))}
      </div>

      {/* Hidden while filtering, so results come straight after the filters */}
      {!filtering && (
        <section aria-labelledby="picks" className="pt-5 space-y-4">
          <h2 id="picks" className="text-xl sm:text-2xl font-black uppercase tracking-tight">
            Aarqotech Picks
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {tools
              .filter((tool) => tool.pick)
              .map((tool) => (
                <li key={tool.name}>
                  <a
                    href={toolLink(tool)}
                    target="_blank"
                    rel="sponsored noopener"
                    className="flex items-center gap-3 p-3 rounded-2xl bg-surface border border-border hover:border-primary/50 font-bold text-sm transition-colors"
                  >
                    <ToolLogo tool={tool} />
                    {tool.name}
                  </a>
                </li>
              ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="all-tools" className="pt-5 space-y-5">
        <h2 id="all-tools" className="sr-only">
          All AI tools
        </h2>
        <div className="flex items-center justify-between gap-4">
          <p role="status" className="text-sm font-medium text-muted">
            Showing {Math.min(limit, matches.length)} of {matches.length}
          </p>
          <label className="flex items-center gap-2 text-sm font-medium text-muted">
            Sort
            <select
              value={sort}
              onChange={(e) => change(setSort)(e.target.value as typeof sort)}
              className="min-h-11 px-3 rounded-xl bg-surface border border-muted/60 text-text text-base sm:text-sm font-bold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            >
              <option value="newest">Newest</option>
              <option value="az">A–Z</option>
            </select>
          </label>
        </div>

        {matches.length ? (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {matches.map(({ tool }, i) => (
              <li key={tool.name} className={i < limit ? undefined : "hidden"}>
                <DirectoryCard tool={tool} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center bg-surface border border-border rounded-2xl px-5 py-10 space-y-5">
            <p className="text-lg font-bold">No tools here yet.</p>
            <p className="text-muted">Try another filter, or tell us what you need and we&rsquo;ll build it for you.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={reset}
                className="min-h-11 px-5 rounded-full border border-muted/60 hover:border-primary hover:text-primary text-sm font-bold cursor-pointer transition-colors"
              >
                Show all tools
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Aarqotech, I'm looking for an AI tool and need help.")}`}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center min-h-11 px-5 rounded-full bg-whatsapp text-bg hover:bg-whatsapp/85 text-sm font-bold transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        )}

        {matches.length > limit && (
          <div className="text-center pt-3">
            <button
              type="button"
              onClick={() => setLimit(limit + PAGE_SIZE)}
              className="min-h-12 px-8 rounded-full border border-muted/60 hover:border-primary hover:text-primary text-sm font-bold cursor-pointer transition-colors"
            >
              Load more
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
