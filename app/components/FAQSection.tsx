"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const faqs = [
  {
    question: "What kinds of businesses do you work with?",
    answer:
      "Any business that wants more customers or less manual work. Restaurants, nightclubs, hotels and salons are common examples, and the same services work for shops, clinics, agencies and online businesses.",
  },
  {
    question: "Can AI answer phone calls for my business?",
    answer:
      "Yes. Our AI calling agents can answer inbound calls, take bookings, answer common questions and qualify leads 24/7, without extra staff.",
  },
  {
    question: "Can I automate WhatsApp messages to customers?",
    answer:
      "Yes. We set up automated WhatsApp workflows for appointment reminders, order updates and customer follow-ups so you save time on repetitive messaging.",
  },
  {
    question: "What can an AI bot do on my website?",
    answer:
      "It can answer customer questions, capture leads and manage appointments automatically, on your website and on WhatsApp.",
  },
  {
    question: "Can one agency handle my website, AI and marketing?",
    answer:
      "Yes. We build websites, AI calling agents, AI bots and automations, and we also offer marketing and AI UGC video ads, so you deal with one team.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="max-sm:scroll-mt-12 relative w-full py-12 sm:py-28 px-6 sm:px-12 lg:px-20 z-10 bg-transparent">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />

      <div className="max-w-4xl mx-auto space-y-8 sm:space-y-12">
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

        <div className="space-y-4 sm:space-y-6">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="bg-surface border border-border hover:border-primary/50 rounded-3xl p-5 sm:p-10 transition-all duration-500"
              >
                <h3 className="text-base sm:text-xl font-black text-text tracking-wide">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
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
                      id={`faq-answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-muted text-sm sm:text-base leading-relaxed font-normal pt-3">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
