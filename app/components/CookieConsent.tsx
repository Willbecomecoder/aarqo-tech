"use client";

import Link from "next/link";
import Script from "next/script";
import { useSyncExternalStore } from "react";

const GA_ID = "G-3RQRYW2BT0";
const KEY = "cookie-consent";

type Choice = "accepted" | "declined";

let current: Choice | null = null; // used when the browser blocks localStorage
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function readChoice(): Choice | null {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "accepted" || saved === "declined") return saved;
  } catch {}
  return current;
}

function choose(choice: Choice) {
  current = choice;
  try {
    localStorage.setItem(KEY, choice);
  } catch {}
  listeners.forEach((listener) => listener());
}

/** Google Analytics loads only after "Accept". The server renders nothing, so the banner never flashes. */
export default function CookieConsent() {
  const choice = useSyncExternalStore<Choice | null | "server">(subscribe, readChoice, () => "server");

  if (choice === "accepted") {
    return (
      <>
        <Script id="ga-init" strategy="lazyOnload">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      </>
    );
  }

  if (choice !== null) return null;

  const button = "flex-1 min-h-11 px-5 rounded-full border border-muted/60 text-text text-sm font-bold cursor-pointer hover:border-primary hover:text-primary transition-colors";

  return (
    <section
      aria-label="Cookie consent"
      className="fixed bottom-4 inset-x-4 sm:left-auto sm:max-w-sm z-40 p-5 rounded-2xl bg-surface border border-border shadow-2xl space-y-4"
    >
      <p className="text-sm text-muted">
        We use Google Analytics cookies to see how the site is used, only if you accept.{" "}
        <Link href="/privacy-policy" className="text-primary underline">
          Privacy policy
        </Link>
      </p>
      <div className="flex gap-3">
        <button type="button" onClick={() => choose("declined")} className={button}>
          Decline
        </button>
        <button type="button" onClick={() => choose("accepted")} className={button}>
          Accept
        </button>
      </div>
    </section>
  );
}
