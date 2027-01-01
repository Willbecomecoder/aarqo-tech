"use client";

import { useId, useState } from "react";
import QRCode, { type ErrorLevel } from "qrcode";
import { primaryButton, secondaryButton } from "./image-ui";
import { download } from "./pdf-ui";
import { Checkbox, Choice, FieldGrid, Panel, TextField } from "./ui";

const labelClass = "block text-xs font-mono font-bold text-muted uppercase mb-2";

function Line({
  label,
  type = "text",
  ...f
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "url" | "tel" | "email";
  placeholder?: string;
  hint?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        placeholder={f.placeholder}
        value={f.value}
        onChange={(e) => f.onChange(e.target.value)}
        aria-describedby={f.hint ? `${id}-note` : undefined}
        className="w-full px-5 py-4 rounded-xl bg-text/5 border border-border text-text placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-base sm:text-sm font-medium"
      />
      {f.hint && (
        <p id={`${id}-note`} className="mt-2 text-xs font-medium text-muted">
          {f.hint}
        </p>
      )}
    </div>
  );
}

function Color({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-13 p-1.5 rounded-xl bg-text/5 border border-border cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
      />
    </div>
  );
}

/* ---------- what goes into the code ---------- */

type Kind = "url" | "text" | "wifi" | "whatsapp" | "email";

const emptyFields = {
  url: "https://",
  text: "",
  ssid: "",
  password: "",
  security: "WPA" as "WPA" | "WEP" | "nopass",
  hidden: false,
  phone: "",
  message: "",
  to: "",
  subject: "",
  body: "",
};
type Fields = typeof emptyFields;

/** Digits with the country code. A bare 10-digit Indian mobile number gets 91 added. */
function whatsappNumber(raw: string) {
  const international = /^\s*(\+|00)/.test(raw);
  const digits = raw.replace(/\D/g, "").replace(/^0+/, "");
  return !international && /^[6-9]\d{9}$/.test(digits) ? `91${digits}` : digits;
}

/** `waiting` means nothing useful has been typed yet, which is not an error. */
function buildContent(kind: Kind, f: Fields): { content?: string; error?: string; waiting?: string } {
  if (kind === "text") return f.text.trim() ? { content: f.text } : { waiting: "Enter your text to see the QR code." };

  if (kind === "url") {
    const raw = f.url.trim();
    if (!raw || /^https?:\/\/$/i.test(raw)) return { waiting: "Enter a link to see the QR code." };
    const url = /^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`;
    if (/\s/.test(url) || !URL.canParse(url) || !new URL(url).hostname.includes(".")) {
      return { error: "Enter a full link, such as https://example.com" };
    }
    return { content: url };
  }

  if (kind === "wifi") {
    if (!f.ssid) return { waiting: "Enter the WiFi name to see the QR code." };
    if (f.security !== "nopass" && !f.password) return { waiting: "Enter the WiFi password to see the QR code." };
    if (f.security === "WPA" && f.password.length < 8) return { error: "WPA passwords have at least 8 characters" };
    const escape = (s: string) => s.replace(/([\\;,:"])/g, "\\$1");
    const password = f.security === "nopass" ? "" : `P:${escape(f.password)};`;
    return { content: `WIFI:T:${f.security};S:${escape(f.ssid)};${password}${f.hidden ? "H:true;" : ""};` };
  }

  if (kind === "whatsapp") {
    if (!f.phone.trim()) return { waiting: "Enter a WhatsApp number to see the QR code." };
    const number = whatsappNumber(f.phone);
    if (/[^\d\s()+.-]/.test(f.phone) || number.length < 8 || number.length > 15) {
      return { error: "Enter a valid number with its country code, such as +91 98765 43210" };
    }
    return { content: `https://wa.me/${number}${f.message ? `?text=${encodeURIComponent(f.message)}` : ""}` };
  }

  const to = f.to.trim();
  if (!to) return { waiting: "Enter an email address to see the QR code." };
  if (!/^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(to)) return { error: "Enter a valid email address" };
  const query = [
    f.subject && `subject=${encodeURIComponent(f.subject)}`,
    f.body && `body=${encodeURIComponent(f.body)}`,
  ].filter(Boolean);
  return { content: `mailto:${to}${query.length ? `?${query.join("&")}` : ""}` };
}

/* ---------- drawing ---------- */

const MARGIN = 4; // blank modules around the code, as the QR standard requires

function buildSvg(content: string, level: ErrorLevel, dark: string, light: string, size: number) {
  const { modules } = QRCode.create(content, { errorCorrectionLevel: level });
  let path = "";
  for (let row = 0; row < modules.size; row++) {
    for (let col = 0; col < modules.size; col++) {
      if (modules.get(row, col)) path += `M${col + MARGIN} ${row + MARGIN}h1v1h-1z`;
    }
  }
  const box = modules.size + MARGIN * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${box} ${box}" shape-rendering="crispEdges"><path fill="${light}" d="M0 0h${box}v${box}H0z"/><path fill="${dark}" d="${path}"/></svg>`;
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export default function QrCodeGenerator() {
  const [kind, setKind] = useState<Kind>("url");
  const [fields, setFields] = useState(emptyFields);
  const [size, setSize] = useState<"256" | "512" | "1024" | "2048">("512");
  const [level, setLevel] = useState<ErrorLevel>("M");
  const [dark, setDark] = useState("#000000");
  const [light, setLight] = useState("#ffffff");
  const [pngError, setPngError] = useState("");

  const set =
    <K extends keyof Fields>(key: K) =>
    (value: Fields[K]) =>
      setFields((all) => ({ ...all, [key]: value }));

  const { content, error, waiting } = buildContent(kind, fields);
  let svg = "";
  let tooLong = "";
  if (content) {
    try {
      svg = buildSvg(content, level, dark, light, Number(size));
    } catch {
      tooLong = "This is too much text for one QR code. Shorten it or choose a lower error correction level.";
    }
  }
  const scannable = (luminance(light) + 0.05) / (luminance(dark) + 0.05) >= 3;

  async function downloadPng() {
    if (!content) return;
    setPngError("");
    try {
      const url = await QRCode.toDataURL(content, {
        errorCorrectionLevel: level,
        margin: MARGIN,
        width: Number(size),
        color: { dark, light },
      });
      download(await (await fetch(url)).blob(), "qr-code.png");
    } catch {
      setPngError("The PNG could not be created. Try a smaller size or download the SVG.");
    }
  }

  const problem = error || tooLong || pngError;

  return (
    <Panel>
      <Choice
        legend="QR code for"
        options={[
          ["url", "Link"],
          ["text", "Text"],
          ["wifi", "WiFi"],
          ["whatsapp", "WhatsApp"],
          ["email", "Email"],
        ]}
        value={kind}
        onChange={setKind}
      />

      {kind === "url" && (
        <Line label="Link (URL)" type="url" value={fields.url} onChange={set("url")} placeholder="https://example.com" />
      )}
      {kind === "text" && <TextField label="Text" value={fields.text} onChange={set("text")} />}
      {kind === "wifi" && (
        <>
          <FieldGrid>
            <Line label="WiFi name (SSID)" value={fields.ssid} onChange={set("ssid")} />
            {fields.security !== "nopass" && (
              <Line label="WiFi password" value={fields.password} onChange={set("password")} />
            )}
          </FieldGrid>
          <Choice
            legend="Security"
            options={[
              ["WPA", "WPA/WPA2/WPA3"],
              ["WEP", "WEP"],
              ["nopass", "No password"],
            ]}
            value={fields.security}
            onChange={set("security")}
          />
          <Checkbox label="Hidden network" checked={fields.hidden} onChange={set("hidden")} />
        </>
      )}
      {kind === "whatsapp" && (
        <>
          <Line
            label="WhatsApp number"
            type="tel"
            value={fields.phone}
            onChange={set("phone")}
            placeholder="98765 43210"
            hint={
              content
                ? `Opens a chat with +${whatsappNumber(fields.phone)}`
                : "10-digit Indian numbers get +91 automatically. For other countries, start with + and the country code."
            }
          />
          <TextField label="Message (optional)" value={fields.message} onChange={set("message")} />
        </>
      )}
      {kind === "email" && (
        <>
          <FieldGrid>
            <Line label="Email address" type="email" value={fields.to} onChange={set("to")} />
            <Line label="Subject (optional)" value={fields.subject} onChange={set("subject")} />
          </FieldGrid>
          <TextField label="Message (optional)" value={fields.body} onChange={set("body")} />
        </>
      )}

      <FieldGrid>
        <Choice
          legend="Size (px)"
          options={[
            ["256", "256"],
            ["512", "512"],
            ["1024", "1024"],
            ["2048", "2048"],
          ]}
          value={size}
          onChange={setSize}
        />
        <Choice
          legend="Error correction"
          options={[
            ["L", "Low"],
            ["M", "Medium"],
            ["Q", "High"],
            ["H", "Highest"],
          ]}
          value={level}
          onChange={setLevel}
        />
        <Color label="Code colour" value={dark} onChange={setDark} />
        <Color label="Background colour" value={light} onChange={setLight} />
      </FieldGrid>
      {!scannable && (
        <p role="alert" className="text-sm font-medium text-accent">
          Phones may not be able to scan these colours. Use a dark code on a light background.
        </p>
      )}

      <div className="border-t border-border pt-6 space-y-5">
        <div className="w-full max-w-72 aspect-square mx-auto rounded-2xl overflow-hidden bg-text/5 border border-border flex items-center justify-center text-center">
          {svg ? (
            // eslint-disable-next-line @next/next/no-img-element -- local data URL, nothing to optimise
            <img
              src={`data:image/svg+xml,${encodeURIComponent(svg)}`}
              alt="Preview of your QR code"
              className="w-full h-full"
            />
          ) : (
            <p className="p-6 text-sm text-muted">{waiting ?? "Fix the problem below to see the QR code."}</p>
          )}
        </div>
        {problem && (
          <p role="alert" className="text-sm font-medium text-red-400 text-center">
            {problem}
          </p>
        )}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button type="button" onClick={downloadPng} disabled={!svg} className={primaryButton}>
            Download PNG
          </button>
          <button
            type="button"
            onClick={() => download(new Blob([svg], { type: "image/svg+xml" }), "qr-code.svg")}
            disabled={!svg}
            className={secondaryButton}
          >
            Download SVG
          </button>
        </div>
        <p className="text-xs text-muted text-center">
          Made in your browser. Nothing is uploaded. The code never expires. Test it with your phone before printing.
        </p>
      </div>
    </Panel>
  );
}
