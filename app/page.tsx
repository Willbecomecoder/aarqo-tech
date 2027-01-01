import HomePage from "./components/HomePage";
import JsonLd from "./components/JsonLd";
import ToolsSection from "./components/ToolsSection";
import { SITE_URL, WHATSAPP_NUMBER } from "@/lib/ai-tools";
import { services } from "@/lib/projects";

export const metadata = { alternates: { canonical: "/" } };

export const revalidate = 86400; // keeps the footer year current

const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "AarqoTech",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "One-stop agency for websites, AI automation, AI voice agents, AI bots, marketing and AI UGC video ads.",
  email: "aarqotech@gmail.com",
  telephone: `+${WHATSAPP_NUMBER}`,
  sameAs: ["https://www.instagram.com/aarqotech/"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    ...services.map(({ name, description }) => ({
      "@type": "Service",
      name,
      description,
      provider: { "@id": organization["@id"] },
    })),
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HomePage toolsSection={<ToolsSection />} />
    </>
  );
}
