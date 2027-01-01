"use client";

import Link from "next/link";
import { useState } from "react";

export type FooterColumn = { title: string; links: [label: string, href: string][] };

export default function FooterNav({ columns }: { columns: FooterColumn[] }) {
  const [openColumn, setOpenColumn] = useState<string | null>(null); // phones only

  return (
    <nav aria-label="Footer" className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 sm:gap-x-6 sm:gap-y-10">
      {columns.map(({ title, links }, i) => {
        const isOpen = openColumn === title;
        return (
          <div key={title} className="border-b border-border sm:border-0">
            <h3 className="text-base font-bold text-text">
              <span className="hidden sm:inline">{title}</span>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`footer-${i}`}
                onClick={() => setOpenColumn(isOpen ? null : title)}
                className="sm:hidden w-full min-h-12 flex items-center justify-between text-left cursor-pointer [word-spacing:inherit]"
              >
                {title}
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
            {/* Always in the HTML; phones show it when the section is open */}
            <div id={`footer-${i}`} className={`${isOpen ? "pb-3" : "hidden"} sm:block sm:pt-3`}>
              <ul>
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="flex items-center min-h-11 lg:min-h-9 text-sm text-muted hover:text-primary transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
