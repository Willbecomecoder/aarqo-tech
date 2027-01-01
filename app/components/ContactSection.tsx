"use client";

import { useState } from "react";
import { WHATSAPP_NUMBER } from "@/lib/ai-tools";
import { services } from "@/lib/projects";

const serviceOptions = services.map(({ name }, i) => `0${i + 1} — ${name.toUpperCase()}`);

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: serviceOptions[0],
    budget: "",
    details: "",
    website_hp: "", // Honeypot field for invisible spam protection
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        // Clear form after successful submission
        setFormData({
          name: "",
          email: "",
          company: "",
          service: serviceOptions[0],
          budget: "",
          details: "",
          website_hp: "",
        });
      } else {
        setStatus("error");
        setErrorMessage(data.error || "SOMETHING WENT WRONG. PLEASE TRY AGAIN.");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("SOMETHING WENT WRONG. PLEASE TRY AGAIN.");
    }
  };

  return (
    <section id="contact" className="max-sm:scroll-mt-12 relative w-full py-12 sm:py-28 px-6 sm:px-12 lg:px-20 z-10 bg-transparent">
      <div className="max-w-4xl mx-auto space-y-8 sm:space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-extrabold text-xs tracking-widest uppercase">
            Direct Line
          </span>
          <h2 className="text-fluid-lg sm:text-6xl font-black text-text tracking-tight uppercase">
            LET&apos;S BUILD SOMETHING{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              EXTRAORDINARY
            </span>
          </h2>
          <p className="text-[15px] sm:text-lg text-muted font-medium max-w-xl mx-auto">
            Tell us what you need: a website, an AI voice agent or bot, automation, marketing or video ads. Use the form or message us directly.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 text-base font-bold text-primary select-text">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Aarqotech, I'd like to talk about a project")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-11 hover:text-text transition-colors"
            >
              WhatsApp +91 95363 26702
            </a>
            <a href="mailto:aarqotech@gmail.com" className="inline-flex items-center min-h-11 hover:text-text transition-colors">
              aarqotech@gmail.com
            </a>
          </div>
        </div>

        {/* Minimal Futuristic Contact Form */}
        <div className="bg-surface border border-border p-5 sm:p-12 rounded-3xl shadow-glow relative z-20">
          {status === "success" ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary text-primary flex items-center justify-center mx-auto text-2xl animate-bounce">
                ✓
              </div>
              <h3 className="text-2xl font-black text-text uppercase tracking-wider">
                MESSAGE SENT SUCCESSFULLY! ✓
              </h3>
              <p className="text-muted text-sm max-w-md mx-auto">
                Thank you! We&apos;ll get back to you soon.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-4 max-sm:min-h-11 px-6 py-2.5 rounded-full border border-muted/60 text-text font-bold text-xs uppercase hover:border-primary transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Invisible Honeypot Field */}
              <input
                type="text"
                name="website_hp"
                value={formData.website_hp}
                onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
                className="hidden opacity-0 w-0 h-0 pointer-events-none absolute"
                tabIndex={-1}
                aria-hidden="true"
              />

              {status === "error" && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-bold uppercase tracking-wider text-center">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono font-bold text-muted uppercase mb-2">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-5 py-4 rounded-xl bg-text/5 border border-border text-text placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-base sm:text-sm font-medium"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono font-bold text-muted uppercase mb-2">
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@company.com"
                    className="w-full px-5 py-4 rounded-xl bg-text/5 border border-border text-text placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-base sm:text-sm font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-company" className="block text-xs font-mono font-bold text-muted uppercase mb-2">
                    Company or Business
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Corp / Agency"
                    className="w-full px-5 py-4 rounded-xl bg-text/5 border border-border text-text placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-base sm:text-sm font-medium"
                  />
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-mono font-bold text-muted uppercase mb-2">
                    Service Needed *
                  </label>
                  <select
                    id="contact-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl bg-surface border border-border text-text focus:outline-none focus:border-primary text-base sm:text-sm font-medium"
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-details" className="block text-xs font-mono font-bold text-muted uppercase mb-2">
                  Project Details *
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  required
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Tell us about your business goals and what you'd like to build..."
                  className="w-full px-5 py-4 rounded-xl bg-text/5 border border-border text-text placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-base sm:text-sm font-medium resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-bg font-extrabold text-sm uppercase tracking-wider shadow-glow hover:shadow-glow-lg hover:scale-[1.01] transition-all duration-300 disabled:opacity-50"
              >
                {status === "loading" ? "SENDING..." : "SEND MESSAGE 🚀"}
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}

/** A short signup that sends through the same /api/contact route as the form above. */
export function EmailSignup() {
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "AI tools email signup",
          email,
          service: "Email signup",
          details: "Wants an email when new AI tools are added. Signed up on /ai-tools.",
          website_hp: trap,
        }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      aria-labelledby="signup"
      className="max-w-3xl mx-auto text-center bg-surface border border-border rounded-3xl p-6 sm:p-10 space-y-4"
    >
      <h2 id="signup" className="text-fluid-sm sm:text-3xl font-black uppercase tracking-tight">
        Hear about new tools
      </h2>
      <p className="text-muted">Leave your email and we&rsquo;ll write when we add tools worth your time.</p>
      {status !== "success" && (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            name="website_hp"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <label htmlFor="signup-email" className="sr-only">
            Your email
          </label>
          <input
            id="signup-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="flex-1 min-w-0 min-h-12 px-5 rounded-xl bg-text/5 border border-muted/60 text-text placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-base font-medium"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="min-h-12 px-7 rounded-xl bg-gradient-to-r from-primary to-accent text-bg font-extrabold text-sm cursor-pointer disabled:opacity-50"
          >
            {status === "loading" ? "Sending..." : "Sign up"}
          </button>
        </form>
      )}
      <p role="status" className="text-sm font-medium empty:hidden">
        {status === "success" && "Thanks, you're on the list."}
        {status === "error" && "That didn't send. Please try again."}
      </p>
    </section>
  );
}
