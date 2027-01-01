"use client";

import Navbar from "./Navbar";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section id="home" className="relative w-full min-h-screen min-h-[100svh] sm:min-h-[88svh] bg-transparent overflow-hidden flex flex-col justify-between select-none">
      {/* Fixed Transparent Top Navbar */}
      <Navbar />

      {/* The only decorative background on the site */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_45%,color-mix(in_srgb,var(--primary)_12%,transparent),transparent_60%)]"
      />

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-6 sm:px-12 my-auto">

        {/* Single centered column at every breakpoint: headline -> subheadline -> CTAs */}
        <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto">
          <HeroContent />
        </div>

      </div>
    </section>
  );
}
