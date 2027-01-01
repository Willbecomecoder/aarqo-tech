export default function HeroContent() {
  return (
    <div
      className="flex flex-col items-center text-center space-y-4 sm:space-y-8 z-20 w-full"
    >
      {/* ZONE 3 — BUSINESS MESSAGE & CTA BUTTONS (Bottom) */}
      <div className="space-y-4 max-w-4xl mx-auto text-center">
        <h1
          className="text-[clamp(1.625rem,7.2vw,1.75rem)] md:text-[clamp(1.75rem,3.4vw,3rem)] font-extrabold text-text uppercase tracking-normal sm:tracking-wide leading-[1.07]"
        >
          WEBSITES, AI AUTOMATION & MARKETING FROM ONE AGENCY.
        </h1>

        <p
          className="text-[15px] sm:text-base lg:text-lg text-muted max-w-xl mx-auto leading-relaxed font-medium"
        >
          We build websites, AI voice agents, AI bots, automations, marketing and AI UGC video ads for businesses of every kind.
        </p>

        {/* CTA Buttons (20-24px Horizontal Margin, Stacked on Mobile) */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-4 w-full max-w-xs sm:max-w-none mx-auto"
        >
          {/* Primary Button */}
          <a
            href="#contact"
            className="w-full sm:w-auto text-center group relative inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-primary to-accent text-bg font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-glow hover:shadow-glow-lg hover:-translate-y-0.5 transition-all duration-300"
          >
            <span>LET&apos;S WORK TOGETHER</span>
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>

          {/* Secondary Button */}
          <a
            href="#projects"
            className="w-full sm:w-auto text-center group relative inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full border border-muted/60 hover:border-primary text-text font-bold text-xs sm:text-sm tracking-wider uppercase hover:-translate-y-0.5 transition-all duration-300"
          >
            <span>VIEW OUR WORK</span>
            <svg
              className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
