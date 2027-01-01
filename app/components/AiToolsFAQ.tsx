"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { aiToolsFaqs } from "@/lib/ai-tools";

export default function AiToolsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="max-w-4xl mx-auto space-y-8 sm:space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: aiToolsFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />

      <div className="text-center space-y-4">
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-extrabold text-xs tracking-widest uppercase">
          FAQ
        </span>
        <h2 className="text-fluid-lg sm:text-6xl font-black text-text tracking-tight uppercase">
          FREQUENTLY ASKED{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            QUESTIONS
          </span>
        </h2>
      </div>

      <div className="space-y-6">
        {aiToolsFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.question}
              className="bg-surface border border-border hover:border-primary/50 rounded-3xl p-6 sm:p-10 transition-all duration-500"
            >
              <h3 className="text-base sm:text-xl font-black text-text tracking-wide">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`ai-faq-answer-${index}`}
                  className="w-full min-h-11 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  {faq.question}
                  <svg
                    className={`w-5 h-5 shrink-0 text-primary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`ai-faq-answer-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-muted text-sm sm:text-base leading-relaxed pt-3">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
