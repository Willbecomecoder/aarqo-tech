"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 sm:px-12 py-4 backdrop-blur-xl bg-bg/80 border-b border-border transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* LEFT: Corner Logo Image from public/logo.png (replaces text logo) */}
        <Link href="/" className="flex items-center gap-3 min-h-11 group">
          <Image
            src="/logo.png"
            alt="Logo"
            width={140}
            height={40}
            priority
            unoptimized
            className="h-9 sm:h-10 w-auto object-contain drop-shadow-glow group-hover:scale-105 transition-transform"
          />
        </Link>

        {/* CENTER: Navigation Links */}
        <div className="hidden lg:flex items-center gap-10 text-xs font-extrabold tracking-widest text-muted uppercase">
          <Link href="/#services" className="hover:text-primary transition-colors">
            SERVICES
          </Link>
          <Link href="/#projects" className="hover:text-primary transition-colors">
            PROJECTS
          </Link>
          <Link href="/ai-tools" className="hover:text-primary transition-colors">
            AI TOOLS
          </Link>
          <Link href="/tools" className="hover:text-primary transition-colors">
            FREE TOOLS
          </Link>
          <Link href="/#contact" className="hover:text-primary transition-colors">
            CONTACT
          </Link>
        </div>

        {/* RIGHT: LET&apos;S TALK Button & Hamburger Icon */}
        <div className="flex items-center gap-4">
          <Link
            href="/#contact"
            className="inline-flex items-center min-h-11 px-6 rounded-full bg-gradient-to-r from-primary to-accent text-bg font-extrabold text-xs tracking-wider uppercase shadow-glow hover:shadow-glow-lg hover:scale-105 transition-all duration-300"
          >
            LET&apos;S TALK
          </Link>

          {/* Hamburger Menu Toggle Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="lg:hidden text-text hover:text-primary p-2.5 transition-colors focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden pt-4 pb-6 px-6 space-y-2 bg-bg/95 border-t border-border mt-3 rounded-2xl backdrop-blur-2xl">
          <Link
            href="/#services"
            onClick={() => setMobileOpen(false)}
            className="block text-sm font-bold text-text hover:text-primary py-3 tracking-wider"
          >
            SERVICES
          </Link>
          <Link
            href="/#projects"
            onClick={() => setMobileOpen(false)}
            className="block text-sm font-bold text-text hover:text-primary py-3 tracking-wider"
          >
            PROJECTS
          </Link>
          <Link
            href="/ai-tools"
            onClick={() => setMobileOpen(false)}
            className="block text-sm font-bold text-text hover:text-primary py-3 tracking-wider"
          >
            AI TOOLS
          </Link>
          <Link
            href="/tools"
            onClick={() => setMobileOpen(false)}
            className="block text-sm font-bold text-text hover:text-primary py-3 tracking-wider"
          >
            FREE TOOLS
          </Link>
          <Link
            href="/#contact"
            onClick={() => setMobileOpen(false)}
            className="block text-sm font-bold text-text hover:text-primary py-3 tracking-wider"
          >
            CONTACT
          </Link>
        </div>
      )}
    </nav>
  );
}
