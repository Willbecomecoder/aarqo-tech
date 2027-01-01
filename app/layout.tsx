import localFont from "next/font/local";
import "./globals.css";
import Script from "next/script";
import Footer from "./components/Footer";

const GA_ID = "G-3RQRYW2BT0";

export const metadata = {
  metadataBase: new URL("https://www.aarqotech.com"),
  title: "AarqoTech | Websites, AI Automation & Marketing Agency",
  description:
    "One-stop agency for websites, AI automation, AI voice agents, AI bots, marketing and AI UGC video ads, for businesses of every kind.",

  openGraph: {
    title: "AarqoTech",
    description:
      "One-stop agency for websites, AI automation, AI voice agents, AI bots, marketing and AI UGC video ads.",
    url: "https://www.aarqotech.com",
    siteName: "AarqoTech",
    type: "website",
  },
  other: {
    "business-profile-verification": "xjc7KCeaF7o7FqhTupYwy0RHsIoNhNrwTuMthpyaic0",
  },
};

const clashDisplay = localFont({
  variable: "--font-clash-display",
  display: "swap",
  src: [
    { path: "./fonts/ClashDisplay-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ClashDisplay-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/ClashDisplay-700.woff2", weight: "700", style: "normal" },
  ],
});

const generalSans = localFont({
  variable: "--font-general-sans",
  display: "swap",
  src: [
    { path: "./fonts/GeneralSans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/GeneralSans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GeneralSans-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/GeneralSans-700.woff2", weight: "700", style: "normal" },
  ],
});



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${clashDisplay.variable} ${generalSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Footer />
        <Script id="ga-init" strategy="lazyOnload">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      </body>
    </html>
  );
}
