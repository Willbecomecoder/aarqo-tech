"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { WHATSAPP_NUMBER } from "@/lib/ai-tools";
import { categoryNames, services } from "@/lib/projects";

const icons: Record<string, ReactNode> = {
  Websites: (
    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  "AI Calling Agents": (
    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  "AI Automation": (
    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    </svg>
  ),
  "AI Bots": (
    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
    </svg>
  ),
  Marketing: (
    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 11v3a1 1 0 001 1h3l8 4V6L7 10H4a1 1 0 00-1 1zM7 15l1.5 5h2L9 15.9M18.5 9a4.5 4.5 0 010 7" />
    </svg>
  ),
  "AI UGC Video Ads": (
    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.55-2.28A1 1 0 0121 8.62v6.76a1 1 0 01-1.45.9L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
};

export default function ServicesExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Highlights the card crossing the middle of the screen
  useEffect(() => {
    const cards = Array.from(containerRef.current?.querySelectorAll(".service-glass-card") ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setActiveIndex(cards.indexOf(entry.target));
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={containerRef} className="scroll-mt-12 sm:scroll-mt-16 relative w-full z-10 py-12 sm:pt-8 sm:pb-32 px-6 sm:px-12 lg:px-20 bg-transparent border-t border-border">
      {/* Section Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4 pb-8 sm:pb-16">
        <span className="inline-block px-5 py-2 sm:px-8 sm:py-3 rounded-full bg-primary/10 border border-primary/30 text-primary font-extrabold text-lg sm:text-3xl tracking-widest uppercase">
          OUR SERVICES
        </span>
        <h2 className="text-fluid-lg sm:text-6xl font-black text-text tracking-tight uppercase">
          ONE AGENCY,{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            SIX SERVICES
          </span>
        </h2>
        <p className="text-[15px] sm:text-lg text-muted max-w-2xl mx-auto font-medium leading-relaxed">
          Everything you need to get found, win customers and save time, whatever business you run.
        </p>
      </div>

      {/* Service Cards */}
      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-14">
        {services.map(({ name, description, category }, index) => (
          <div
            key={name}
            id={name.toLowerCase().replaceAll(" ", "-")} // linked from the footer
            className={`scroll-mt-24 service-glass-card transition-[scale,border-color,box-shadow] duration-500 relative rounded-3xl p-6 sm:p-10 border bg-surface group ${
              activeIndex === index
                ? "border-primary/60 shadow-glow"
                : "border-primary/25 sm:scale-98"
            }`}
          >
            {/* Corner Frame Details */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/80 rounded-tr-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent/80 rounded-bl-3xl pointer-events-none" />

            <div className="flex items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-black text-primary tracking-widest">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="w-8 h-[1px] bg-primary/40" />
                </div>

                <h3 className="text-fluid-sm sm:text-4xl font-black text-text tracking-normal sm:tracking-wider uppercase">
                  {name}
                </h3>

                <p className="text-muted text-[15px] sm:text-base leading-relaxed font-medium">
                  {description}
                </p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-2">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Aarqotech, I'm interested in ${name}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-12 px-6 rounded-full bg-whatsapp text-bg hover:bg-whatsapp/85 font-extrabold text-sm tracking-wide transition-colors"
                  >
                    {category ? "Chat on WhatsApp" : "See what we can build"}
                    <span className="sr-only"> about {name}</span>
                  </a>
                  {category && (
                    <Link
                      href={`/projects/${category}`}
                      className="inline-flex items-center min-h-12 text-sm font-bold text-primary hover:text-text transition-colors"
                    >
                      {categoryNames[category]} projects →
                    </Link>
                  )}
                </div>
              </div>

              {/* Minimal Icon Container */}
              <div className="absolute top-4 right-4 sm:static shrink-0 w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-text/5 border border-primary/30 flex items-center justify-center group-hover:border-primary transition-colors duration-300">
                {icons[name]}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
