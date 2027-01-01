import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/lib/ai-tools";

const message = encodeURIComponent("Hi Aarqotech, I need a custom tool or website.");

/** Same buttons as /ai-tools: WhatsApp once WHATSAPP_NUMBER is set, the contact form until then. */
export default function ToolsCta() {
  return (
    <section className="max-w-4xl mx-auto text-center bg-surface border border-border rounded-3xl p-6 sm:p-14 space-y-6">
      <h2 className="text-fluid-md sm:text-5xl font-black uppercase tracking-tight">
        Need a custom tool{" "}
        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          or website?
        </span>
      </h2>
      <p className="text-muted text-[15px] sm:text-lg max-w-2xl mx-auto">
        We build websites, calculators and automations around the way your business works.
      </p>
      {WHATSAPP_NUMBER ? (
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-11 px-6 rounded-full bg-whatsapp text-bg hover:bg-whatsapp/85 font-extrabold text-xs tracking-wider uppercase transition-colors"
        >
          Message Aarqotech
        </a>
      ) : (
        <Link
          href="/#contact"
          className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-primary to-accent text-bg font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-glow hover:shadow-glow-lg hover:scale-105 transition-all duration-300 text-center"
        >
          Message Aarqotech
        </Link>
      )}
    </section>
  );
}
