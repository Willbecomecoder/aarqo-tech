import { NextResponse } from "next/server";
import { Resend } from "resend";

const MAX_LENGTH = { name: 100, email: 254, company: 150, service: 100, budget: 100, details: 5000 };
type Field = keyof typeof MAX_LENGTH;

// Kept in memory, so the count is per server instance and resets on deploy.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, times] of hits) {
    if (now - times[times.length - 1] >= RATE_WINDOW_MS) hits.delete(key);
  }
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { website_hp } = body;

    // 1. Invisible Honeypot Spam Protection Check
    if (website_hp) {
      return NextResponse.json({ success: true, message: "Message sent!" });
    }

    // 2. Server-side Validation
    const fields = Object.keys(MAX_LENGTH) as Field[];
    const text = Object.fromEntries(
      fields.map((field) => [field, typeof body[field] === "string" ? body[field].trim() : ""])
    ) as Record<Field, string>;
    const { name, email, company, service, budget, details } = text;

    if (!name || !email || !details) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Name, Email, Project Details)." },
        { status: 400 }
      );
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const tooLong = fields.find((field) => text[field].length > MAX_LENGTH[field]);
    if (tooLong) {
      return NextResponse.json(
        { error: `Please keep ${tooLong} under ${MAX_LENGTH[tooLong]} characters.` },
        { status: 400 }
      );
    }

    // 3. Per-IP rate limit
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages. Please try again in 10 minutes." },
        { status: 429, headers: { "Retry-After": String(RATE_WINDOW_MS / 1000) } }
      );
    }

    const targetEmail = "aarqotech@gmail.com";
    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      const resend = new Resend(resendApiKey);

      // Resend reports failures in `error` instead of throwing
      const { error } = await resend.emails.send({
        from: "AarqoTech Leads <leads@aarqotech.com>",
        to: [targetEmail],
        replyTo: email,
        subject: `New AarqoTech Website Lead – ${name.replace(/\s+/g, " ")}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #030712; color: #ffffff; padding: 32px; border-radius: 16px; border: 1px solid #1e293b;">
            <h2 style="color: #00F0FF; margin-top: 0; margin-bottom: 20px; font-size: 20px; letter-spacing: 1px;">NEW CLIENT INQUIRY</h2>
            
            <p style="margin-bottom: 12px;"><strong style="color: #94a3b8;">Name:</strong><br/><span style="font-size: 16px; font-weight: bold; color: #ffffff;">${escapeHtml(name)}</span></p>
            
            <p style="margin-bottom: 12px;"><strong style="color: #94a3b8;">Email:</strong><br/><a href="mailto:${escapeHtml(email)}" style="color: #38bdf8; text-decoration: none;">${escapeHtml(email)}</a></p>
            
            <p style="margin-bottom: 12px;"><strong style="color: #94a3b8;">Service Required:</strong><br/><span style="color: #a855f7; font-weight: bold;">${escapeHtml(service || "AI Solutions")}</span></p>

            ${company ? `<p style="margin-bottom: 12px;"><strong style="color: #94a3b8;">Company / Business:</strong><br/><span>${escapeHtml(company)}</span></p>` : ""}
            
            ${budget ? `<p style="margin-bottom: 12px;"><strong style="color: #94a3b8;">Budget:</strong><br/><span>${escapeHtml(budget)}</span></p>` : ""}
            
            <hr style="border: 0; border-top: 1px solid #1e293b; margin: 24px 0;" />
            
            <h3 style="color: #ec4899; margin-bottom: 12px; font-size: 16px;">Project Details:</h3>
            <div style="background-color: #0b0f19; padding: 20px; border-radius: 12px; border: 1px solid #1e293b; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #e2e8f0;">${escapeHtml(details)}</div>
          </div>
        `,
      });
      if (error) throw new Error(`Resend: ${error.message}`);
    } else if (process.env.NODE_ENV === "production") {
      throw new Error("RESEND_API_KEY is not set");
    } else {
      console.log(`[RESEND EMAIL LEAD] Sent to ${targetEmail}`, {
        name,
        email,
        company,
        service,
        budget,
        details,
      });
    }

    return NextResponse.json({
      success: true,
      message: "MESSAGE SENT SUCCESSFULLY! ✓",
    });
  } catch (error) {
    console.error("Error sending Resend email:", error);
    return NextResponse.json(
      { error: "SOMETHING WENT WRONG. PLEASE TRY AGAIN." },
      { status: 500 }
    );
  }
}
