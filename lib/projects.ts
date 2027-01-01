export type ProjectCategory = "websites" | "automation" | "calling-agents" | "chatbots";

export type Project = {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  workflowImage?: string;
  featured?: boolean;
};

export const categoryNames: Record<ProjectCategory, string> = {
  websites: "Website",
  automation: "AI Automation",
  "calling-agents": "AI Calling Agent",
  chatbots: "AI Chatbot",
};

/** The service cards, the contact form options and the Service JSON-LD all read this list. */
export const services: { name: string; description: string; category?: ProjectCategory }[] = [
  {
    name: "Websites",
    description: "A fast, modern website that turns visitors into enquiries, bookings and sales.",
    category: "websites",
  },
  {
    name: "AI Calling Agents",
    description: "Stop missing calls: an AI voice agent answers, qualifies leads and books appointments 24/7.",
    category: "calling-agents",
  },
  {
    name: "AI Automation",
    description: "Hand off repetitive work: your tools get connected so follow-ups, reminders and updates run themselves.",
    category: "automation",
  },
  {
    name: "AI Bots",
    description: "One bot for your website and WhatsApp that answers customers instantly, captures leads and follows up.",
    category: "chatbots",
  },
  {
    name: "Marketing",
    description: "Campaigns planned around your goals, so the right customers find you and get in touch.",
  },
  {
    name: "AI UGC Video Ads",
    description: "Creator-style video ads made with AI, without hiring actors or booking a shoot.",
  },
];

export const projects: Project[] = [
  {
    id: "voice-ai",
    number: "01",
    title: "Autonomous Voice Calling Bot",
    category: "calling-agents",
    categoryLabel: "AI Voice Intelligence & Twilio Sync",
    description:
      "An AI phone agent that calls your leads, talks naturally like a real person, and books appointments straight into your calendar.",
    tags: ["Twilio Voice", "OpenAI Realtime API", "Node.js", "Python"],
    featured: true,
    workflowImage: "/workflows/ai-calling.jpeg",
  },
  {
    id: "chatbot-engine",
    number: "02",
    title: "24/7 AI Chat Support",
    category: "chatbots",
    categoryLabel: "Multi-Channel AI Support & Vector DB",
    description:
      "Answers customer questions instantly, day or night, so no lead ever waits or slips away.",
    tags: ["Next.js 16", "LangChain", "Pinecone", "Tailwind CSS"],
    featured: true,
    workflowImage: "/workflows/whatsapp-chatbot.jpeg",
  },
  {
    id: "crm-pipeline",
    number: "03",
    title: "Zero-Manual-Effort Workflow Sync",
    category: "automation",
    categoryLabel: "Operations & CRM Automation",
    description:
      "Multi-step automation pipeline routing lead notifications, syncing HubSpot CRM, and triggering instant WhatsApp followups.",
    tags: ["Make.com", "Zapier", "HubSpot API", "WhatsApp Cloud API"],
    featured: true,
    workflowImage: "/workflows/booking-automation.jpeg",
  },
  {
    id: "webgl-identity",
    number: "04",
    title: "High-Converting 3D Digital Identity",
    category: "websites",
    categoryLabel: "Modern Web & WebGL Design",
    description:
      "Fast, animated, ultra-modern landing page powered by Three.js particle math and GSAP scroll interactions for high conversion.",
    tags: ["Next.js 16", "Three.js", "React Three Fiber", "GSAP"],
    featured: true,
  },
  {
    id: "solara-pool-club",
    number: "05",
    title: "Solara Pool Club",
    category: "websites",
    categoryLabel: "Hospitality & Resort Web Design",
    description:
      "A cinematic pool club and resort site built to sell the experience and turn visitors into enquiries.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    liveUrl: "https://solarapool.vercel.app/",
  },
  {
    id: "blushbeautypro",
    number: "06",
    title: "BLUSHBEAUTYPRO",
    category: "websites",
    categoryLabel: "Bridal & Beauty Web Design",
    description:
      "A luxury bridal and event makeup artist site that showcases the work and makes it easy for brides to get in touch.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    liveUrl: "https://bridal-makeup-rouge.vercel.app/",
  },
];
