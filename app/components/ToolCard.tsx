import Image from "next/image";
import Link from "next/link";
import {
  WHATSAPP_NUMBER,
  affiliateDisclosure,
  categories,
  categoryLabel,
  toolLink,
  toolLogo,
  whatsappLink,
  type AiTool,
  type Pricing,
} from "@/lib/ai-tools";

export function AffiliateDisclosure() {
  return (
    <p className="text-xs sm:text-sm text-muted text-center max-w-2xl mx-auto">
      <span className="font-extrabold uppercase tracking-widest text-muted">Affiliate disclosure: </span>
      {affiliateDisclosure}
    </p>
  );
}

const pricingStyles: Record<Pricing, string> = {
  Free: "bg-primary border-primary text-bg",
  Freemium: "bg-accent/15 border-accent/40 text-accent",
  Paid: "border-muted/60 text-muted",
  "Open Source": "bg-text border-text text-bg",
};

export function ToolLogo({ tool }: { tool: AiTool }) {
  return (
    <span className="shrink-0 w-12 h-12 p-1.5 rounded-xl bg-text flex items-center justify-center">
      <Image src={toolLogo(tool)} alt="" width={36} height={36} unoptimized className="rounded-md" />
    </span>
  );
}

/** The short card used in the /ai-tools directory. Category pages use the full ToolCard below. */
export function DirectoryCard({ tool }: { tool: AiTool }) {
  const message = encodeURIComponent(`Hi Aarqotech, I'd like you to build this for me: ${tool.name}`);
  const button = "flex-auto inline-flex items-center justify-center min-h-11 px-4 rounded-full text-sm font-bold whitespace-nowrap transition-colors";

  return (
    <article className="h-full flex flex-col gap-4 bg-surface border border-border hover:border-primary/50 rounded-2xl p-5 transition-colors">
      <div className="flex items-center gap-3">
        <ToolLogo tool={tool} />
        <h3 className="min-w-0 flex-1 text-lg font-bold leading-tight">{tool.name}</h3>
        <span className={`shrink-0 px-2.5 py-1 rounded-full border text-xs font-bold ${pricingStyles[tool.pricing]}`}>
          {tool.pricing}
        </span>
      </div>
      <p className="text-muted text-[15px] sm:text-base leading-snug">{tool.headline}</p>
      <span className="self-start px-2.5 py-1 rounded-md bg-text/5 text-xs font-medium text-muted">
        {categoryLabel(tool.category)}
      </span>
      <div className="mt-auto flex flex-wrap gap-2">
        <a
          href={toolLink(tool)}
          target="_blank"
          rel="sponsored noopener"
          className={`${button} bg-gradient-to-r from-primary to-accent text-bg hover:from-accent`}
        >
          Try tool<span className="sr-only">: {tool.name}</span>
        </a>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
          target="_blank"
          rel="noopener"
          className={`${button} border border-whatsapp/50 text-whatsapp hover:bg-whatsapp hover:text-bg`}
        >
          Build this for me<span className="sr-only">: {tool.name}</span>
        </a>
      </div>
    </article>
  );
}

export default function ToolCard({ tool }: { tool: AiTool }) {
  const category = categories[tool.category];
  const waHref = whatsappLink(tool);

  return (
    <article className="h-full bg-surface border border-border hover:border-accent/50 rounded-3xl p-6 sm:p-8 flex flex-col gap-5 transition-all duration-500 group shadow-2xl">
      <div className="space-y-3">
        <span className="text-xs font-mono text-primary uppercase tracking-wider">{category.name}</span>
        <h3 className="text-fluid-sm sm:text-3xl font-black text-text uppercase tracking-normal sm:tracking-wide group-hover:text-accent transition-colors">
          {tool.name}
        </h3>
        <p className="text-text font-semibold leading-snug">{tool.headline}</p>
        <p className="text-muted text-sm sm:text-base leading-relaxed">{tool.description}</p>
      </div>

      <dl className="space-y-2 text-sm">
        <div>
          <dt className="inline font-extrabold uppercase tracking-widest text-xs text-accent">ROI: </dt>
          <dd className="inline text-muted">{tool.roi}</dd>
        </div>
        <div>
          <dt className="inline font-extrabold uppercase tracking-widest text-xs text-accent">Best for: </dt>
          <dd className="inline text-muted">{tool.bestFor}</dd>
        </div>
      </dl>

      <div className="mt-auto space-y-4 pt-2">
        <a
          href={toolLink(tool)}
          target="_blank"
          rel="sponsored nofollow noopener"
          className="w-full sm:w-auto max-sm:min-h-11 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-bg font-extrabold text-xs tracking-wider uppercase shadow-glow hover:shadow-glow-lg hover:scale-105 transition-all duration-300 inline-flex items-center justify-center gap-3"
        >
          <span>Visit tool</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>

        <div className="border-t border-border pt-4 space-y-3">
          <p className="text-sm text-muted">Don&rsquo;t want to set it up yourself? We&rsquo;ll do it for you.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="max-sm:inline-flex max-sm:items-center max-sm:min-h-11 px-5 py-2.5 rounded-full bg-whatsapp/10 border border-whatsapp/40 text-whatsapp hover:bg-whatsapp hover:text-bg font-extrabold text-xs tracking-wider uppercase transition-colors"
              >
                {category.buttonLabel}
              </a>
            )}
            <Link
              href="/#contact"
              className="max-sm:inline-flex max-sm:items-center max-sm:min-h-11 text-xs font-bold text-muted hover:text-primary underline underline-offset-4 transition-colors"
            >
              or use the form
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
