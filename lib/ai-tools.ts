// Copy comes from docs/ai-tools-copy.md.
//
// To add a tool: add an entry to `tools` below and save its logo as
// public/tool-logos/<name in lower case with dashes>.webp (96x96). It then shows up on /ai-tools, in the
// matching filters and in the structured data. A category's own page appears with its first tool.

// WhatsApp number in international format, digits only (e.g. "919876543210").
// While empty, the WhatsApp button is hidden on every tool card.
export const WHATSAPP_NUMBER = "919536326702";

export const SITE_URL = "https://www.aarqotech.com";

export type ToolCategory =
  | "website-builders"
  | "chatbots"
  | "automation"
  | "voice-agents"
  | "marketing"
  | "social-media"
  | "seo"
  | "ugc-ads"
  | "video"
  | "productivity";

export type Pricing = "Free" | "Freemium" | "Paid" | "Open Source";

export const pricingOptions: Pricing[] = ["Free", "Freemium", "Paid", "Open Source"];

export type AiTool = {
  name: string;
  category: ToolCategory;
  pricing: Pricing;
  added: string; // YYYY-MM-DD, used by the Newest sort
  pick?: boolean; // shown in Aarqotech Picks
  headline: string;
  description: string;
  roi: string;
  bestFor: string;
  features?: string[]; // 3 short key features shown on the directory card
  url: string;
  affiliateUrl?: string;
};

type CategoryInfo = {
  name: string;
  tagline: string;
  intro: string;
  buttonLabel: string;
  message: string; // "[Tool]" is replaced with the tool name
};

const marketingHelp = {
  buttonLabel: "Get Marketing Help",
  message: "Hi Aarqotech, I need marketing help. I was looking at [Tool].",
};

export const categories: Record<ToolCategory, CategoryInfo> = {
  "website-builders": {
    name: "AI Website Builders",
    tagline: "Launch faster, sell sooner",
    intro: "Compare website builders and hosting by how fast you can launch and who will maintain the site.",
    buttonLabel: "Build My Website",
    message: "Hi Aarqotech, I want a website. I was looking at [Tool].",
  },
  chatbots: {
    name: "AI Chatbot Software",
    tagline: "Answer every lead, day and night",
    intro: "A good chatbot answers common questions quickly and passes the hard ones to a person.",
    buttonLabel: "Build My Chatbot",
    message: "Hi Aarqotech, I want a chatbot. I was looking at [Tool].",
  },
  automation: {
    name: "Business Automation Tools",
    tagline: "Stop paying for copy-paste work",
    intro: "Start with the task your team repeats most, then pick the tool that connects those apps.",
    buttonLabel: "Automate My Work",
    message: "Hi Aarqotech, I want to automate a task. I was looking at [Tool].",
  },
  "voice-agents": {
    name: "AI Voice Agents",
    tagline: "Never lose a lead to a missed call",
    intro: "Voice agents can pick up calls, ask qualifying questions and book appointments when your team is busy.",
    buttonLabel: "Set Up My Voice Agent",
    message: "Hi Aarqotech, I want a calling agent. I was looking at [Tool].",
  },
  marketing: {
    name: "Marketing Automation Tools",
    tagline: "Earn more from every contact",
    intro: "Keep leads warm with follow-ups that go out on time, from one contact list.",
    ...marketingHelp,
  },
  "social-media": {
    name: "Social Media Management Tools",
    tagline: "Stay visible without living online",
    intro: "Plan and schedule content in batches so posting does not eat your day.",
    ...marketingHelp,
  },
  seo: {
    name: "Digital Marketing and SEO Tools",
    tagline: "Get found by ready buyers",
    intro: "See what buyers search for and where your site is losing them.",
    ...marketingHelp,
  },
  "ugc-ads": {
    name: "AI UGC Ad Tools",
    tagline: "Test more ads without a shoot",
    intro: "Compare tools that create creator-style video ads with AI, for brands that need fresh ads often.",
    buttonLabel: "Make My Video Ads",
    message: "Hi Aarqotech, I want AI UGC video ads. I was looking at [Tool].",
  },
  video: {
    name: "AI Video Tools",
    tagline: "Turn ideas into video faster",
    intro: "Compare AI tools for creating and editing video by the kind of content you need to publish.",
    buttonLabel: "Get Video Help",
    message: "Hi Aarqotech, I need help with video. I was looking at [Tool].",
  },
  productivity: {
    name: "AI Productivity Tools",
    tagline: "Get hours back every week",
    intro: "Compare AI tools for notes, writing and daily admin by the task that takes most of your team's time.",
    buttonLabel: "Automate My Work",
    message: "Hi Aarqotech, I want to save time at work. I was looking at [Tool].",
  },
};

/** The category chips on /ai-tools, in order. Marketing also covers social media and SEO tools. */
export const directoryFilters: { label: string; categories: ToolCategory[] }[] = [
  { label: "UGC Ads", categories: ["ugc-ads"] },
  { label: "Voice Agents", categories: ["voice-agents"] },
  { label: "Automation", categories: ["automation"] },
  { label: "Website Builders", categories: ["website-builders"] },
  { label: "Chatbots", categories: ["chatbots"] },
  { label: "Marketing", categories: ["marketing", "social-media", "seo"] },
  { label: "Video", categories: ["video"] },
  { label: "Productivity", categories: ["productivity"] },
];

export const categoryLabel = (category: ToolCategory) =>
  directoryFilters.find((filter) => filter.categories.includes(category))!.label;

export const toolLogo = (tool: AiTool) => `/tool-logos/${tool.name.toLowerCase().replace(/\W+/g, "-")}.webp`;

export const toolLink = (tool: AiTool) => tool.affiliateUrl ?? tool.url;

export function whatsappLink(tool: AiTool): string | null {
  if (!WHATSAPP_NUMBER) return null;
  const message = categories[tool.category].message.replace("[Tool]", tool.name);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const tools: AiTool[] = [
  // AI website builders
  {
    name: "Framer",
    category: "website-builders",
    pricing: "Freemium",
    added: "2026-12-30",
    pick: true,
    headline: "AI website builder for landing pages and portfolios, no code.",
    description: "Design and publish in one place, with smooth animation built in.",
    roi: "Test a new offer before spending on custom development.",
    bestFor: "Campaign and portfolio sites.",
    features: ["Visual design editor", "AI page generation", "Built-in CMS and SEO"],
    url: "https://www.framer.com",
  },
  {
    name: "Webflow",
    category: "website-builders",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "No-code website builder with CMS for blogs and SEO pages.",
    description: "Visual design control plus a CMS for blogs and service pages.",
    roi: "Publish SEO pages without waiting on a developer.",
    bestFor: "Content-led businesses.",
    features: ["Visual no-code designer", "Built-in CMS", "Interactions and animations"],
    url: "https://webflow.com",
  },
  {
    name: "Lovable",
    category: "website-builders",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "Build a web app from a prompt: AI app builder, no code.",
    description: "Generates the interface along with database and login features.",
    roi: "Validate a product idea before funding a full build.",
    bestFor: "MVPs and internal tools.",
    features: ["Chat to working app", "Database and login", "GitHub sync"],
    url: "https://lovable.dev",
  },
  {
    name: "Hostinger AI Builder",
    category: "website-builders",
    pricing: "Paid",
    added: "2026-12-30",
    headline: "Affordable AI website builder with hosting and domain included.",
    description: "AI site creation with hosting and a domain in one product.",
    roi: "Fewer separate subscriptions to manage.",
    bestFor: "Small local businesses.",
    features: ["AI builds your site fast", "Hosting included", "Built-in online store"],
    url: "https://www.hostinger.com",
  },
  {
    name: "Vercel",
    category: "website-builders",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "Next.js hosting with free plan and instant preview links.",
    description: "Push your code and get a preview link before anything goes live.",
    roi: "Ship updates sooner and catch mistakes before customers do.",
    bestFor: "Next.js websites and web apps.",
    features: ["Git push to deploy", "Preview link per change", "Built for Next.js"],
    url: "https://vercel.com",
  },
  {
    name: "Netlify",
    category: "website-builders",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "Website hosting with free plan: deploy from GitHub in minutes.",
    description: "Preview changes, handle simple forms and go live without managing a server.",
    roi: "Less time on server upkeep.",
    bestFor: "Marketing sites and landing pages.",
    features: ["Deploy from GitHub", "Instant preview links", "Forms and serverless functions"],
    url: "https://www.netlify.com",
  },
  // AI chatbot software
  {
    name: "Chatbase",
    category: "chatbots",
    pricing: "Freemium",
    added: "2026-12-30",
    pick: true,
    headline: "Create an AI chatbot for your website trained on your data.",
    description: "Upload your documents and it answers visitor questions, handing off to a person when needed.",
    roi: "Less time spent on repeat queries.",
    bestFor: "Customer support.",
    features: ["Trains on your own data", "Website chat widget", "Lead capture"],
    url: "https://www.chatbase.co",
  },
  {
    name: "Tidio",
    category: "chatbots",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "Live chat and AI chatbot for customer support and sales.",
    description: "Its Lyro agent handles common questions while your team takes the rest.",
    roi: "Recover shoppers who would leave with a question unanswered.",
    bestFor: "Online stores.",
    features: ["Live chat plus AI bot", "Shopify and store apps", "Ready chatbot templates"],
    url: "https://www.tidio.com",
  },
  {
    name: "ManyChat",
    category: "chatbots",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "Instagram DM and WhatsApp automation chatbot for leads.",
    description: "Automated replies for Instagram, WhatsApp and Messenger.",
    roi: "Follow up while interest is still high.",
    bestFor: "Creators, salons and local brands.",
    features: ["Instagram DM automation", "WhatsApp and Messenger flows", "Visual flow builder"],
    url: "https://manychat.com",
  },
  // Business automation tools
  {
    name: "Make",
    category: "automation",
    pricing: "Freemium",
    added: "2026-12-30",
    pick: true,
    headline: "No-code workflow automation: connect apps visually.",
    description: "Connect apps and add branching logic visually.",
    roi: "Leads move from form to CRM without manual entry.",
    bestFor: "Multi-step marketing workflows.",
    features: ["Visual scenario builder", "Large app library", "Schedules and webhooks"],
    url: "https://www.make.com",
  },
  {
    name: "n8n",
    category: "automation",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "Open-source workflow automation, self-host or cloud.",
    description: "Build AI workflows in the cloud or host them on your own server.",
    roi: "More control over cost and data as volume grows.",
    bestFor: "Technical teams and agencies.",
    features: ["Self-host option", "Visual workflow editor", "AI agent nodes"],
    url: "https://n8n.io",
  },
  {
    name: "Zapier",
    category: "automation",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "Automate repetitive tasks by connecting your apps, no code.",
    description: "Workflows and AI agents with no code needed.",
    roi: "Hours back each week from routine handoffs.",
    bestFor: "Non-technical owners.",
    features: ["Trigger and action Zaps", "Huge app library", "No-code setup"],
    url: "https://zapier.com",
  },
  // AI voice agents
  {
    name: "Retell AI",
    category: "voice-agents",
    pricing: "Paid",
    added: "2026-12-30",
    pick: true,
    headline: "AI voice agent for inbound and outbound phone calls.",
    description: "Handles support, lead qualification and appointment booking.",
    roi: "Callers get answered even after hours.",
    bestFor: "Service businesses.",
    features: ["Human-like phone agents", "Inbound and outbound calls", "Calendar booking"],
    url: "https://www.retellai.com",
  },
  {
    name: "Synthflow",
    category: "voice-agents",
    pricing: "Paid",
    added: "2026-12-30",
    headline: "No-code AI calling agent for appointments and support.",
    description: "Set up call flows for inbound and outbound conversations.",
    roi: "Your team spends time on qualified callers.",
    bestFor: "Agencies and sales teams.",
    features: ["No-code voice agents", "Call automation", "CRM integrations"],
    url: "https://synthflow.ai",
  },
  {
    name: "Vapi",
    category: "voice-agents",
    pricing: "Paid",
    added: "2026-12-30",
    headline: "Voice AI API to build custom AI calling agents.",
    description: "Choose your own models and connect them to your systems.",
    roi: "Build the exact call experience your process needs.",
    bestFor: "Custom projects.",
    features: ["Developer voice API", "Bring your own models", "Phone number support"],
    url: "https://vapi.ai",
  },
  // Marketing automation tools
  {
    name: "Brevo",
    category: "marketing",
    pricing: "Freemium",
    added: "2026-12-30",
    pick: true,
    headline: "Email marketing, SMS and CRM in one platform.",
    description: "Send campaigns and automated follow-ups from the same contact list.",
    roi: "Repeat sales from people you have already reached.",
    bestFor: "Small and growing businesses.",
    features: ["Email and SMS campaigns", "WhatsApp campaigns", "Built-in CRM"],
    url: "https://www.brevo.com",
  },
  {
    name: "HubSpot",
    category: "marketing",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "CRM software for lead management and sales pipeline.",
    description: "CRM, forms, email and pipeline tracking together.",
    roi: "See which efforts bring customers.",
    bestFor: "Teams with a sales process.",
    features: ["Free CRM", "Email marketing", "Deal pipeline tracking"],
    url: "https://www.hubspot.com",
  },
  // Social media management tools
  {
    name: "Metricool",
    category: "social-media",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "Social media scheduler and analytics for Instagram, Facebook, YouTube.",
    description: "Schedule posts and compare performance across networks.",
    roi: "Spend effort on formats that get results.",
    bestFor: "Agencies and brands.",
    features: ["Schedule across networks", "Analytics reports", "Smart link in bio"],
    url: "https://metricool.com",
    affiliateUrl: "https://i.mtr.cool/aarqotech",
  },
  {
    name: "Buffer",
    category: "social-media",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "Social media scheduling tool for consistent posting.",
    description: "Queue content for several channels in one sitting.",
    roi: "Less daily posting time.",
    bestFor: "Solo founders.",
    features: ["Simple post scheduling", "Content calendar", "Basic analytics"],
    url: "https://buffer.com",
  },
  {
    name: "Canva",
    category: "social-media",
    pricing: "Freemium",
    added: "2026-12-30",
    pick: true,
    headline: "Design social media posts, ads and short videos with AI.",
    description: "Templates and AI design tools for posts, ads and short videos.",
    roi: "More ad variations without a designer for each one.",
    bestFor: "Everyday content.",
    features: ["Drag and drop design", "Ready templates", "AI image and text tools"],
    url: "https://www.canva.com",
  },
  // Digital marketing and SEO tools
  {
    name: "Semrush",
    category: "seo",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "SEO keyword research, rank tracking and competitor analysis.",
    description: "Keyword research, competitor analysis and brand mentions in AI answers.",
    roi: "Put budget behind searches with buying intent.",
    bestFor: "SEO and paid campaigns.",
    features: ["Keyword research", "Site audit", "Competitor analysis"],
    url: "https://www.semrush.com",
  },
  {
    name: "Ahrefs",
    category: "seo",
    pricing: "Freemium",
    added: "2026-12-30",
    headline: "Backlink checker and keyword research tool for SEO.",
    description: "Keyword, backlink and content research.",
    roi: "Fill content gaps that can bring organic leads.",
    bestFor: "Content strategy.",
    features: ["Backlink analysis", "Keyword explorer", "Site audit"],
    url: "https://ahrefs.com",
  },
  {
    name: "Google Search Console",
    category: "seo",
    pricing: "Free",
    added: "2026-12-30",
    headline: "Free tool to track Google rankings, clicks and indexing.",
    description: "See the queries, clicks and indexing problems for your site.",
    roi: "Fix lost traffic at no software cost.",
    bestFor: "Every website owner.",
    features: ["Search performance data", "Indexing status", "Sitemap submission"],
    url: "https://search.google.com/search-console",
  },
];

// Only categories that have tools get a page
export const categorySlugs = (Object.keys(categories) as ToolCategory[]).filter((slug) =>
  tools.some((tool) => tool.category === slug)
);

export function isToolCategory(slug: string): slug is ToolCategory {
  return (categorySlugs as string[]).includes(slug);
}

export const aiToolsFaqs = [
  {
    question: "Which AI tool should a small business start with?",
    answer:
      "Start where money leaks: missed calls, slow replies or an outdated website. Fix that one first.",
  },
  {
    question: "Can Aarqotech set these tools up for me?",
    answer: "Yes. We handle setup, connections and testing.",
  },
  {
    question: "Do you offer AI automation for clients outside India?",
    answer: "Yes. We work with clients in India, the US and the UK.",
  },
  {
    question: "Vercel vs Netlify: which is better for a Next.js site?",
    answer:
      "Both can host a Next.js site, deploy from Git and give you a preview link for each change. Vercel develops Next.js, so new framework features are usually supported there first. Netlify works with many frameworks and includes form handling, which suits marketing sites. Choose Vercel if your project is built around Next.js, or Netlify if you run sites on several frameworks or want its built-in forms.",
  },
  {
    question: "Framer vs Webflow: which website builder should I use?",
    answer:
      "Framer feels close to a design tool, so it suits landing pages, portfolios and campaign sites with animation. Webflow gives you detailed control over layout and a CMS for structured content, which suits blogs and larger content sites, but it can take longer to learn. Both publish without code, so try building one page in each before you decide.",
  },
  {
    question: "Is there a free alternative to Vercel?",
    answer:
      "Yes. Netlify and Cloudflare both offer free plans that can host websites, and Vercel has one too. Next.js is open source, so you can also run it on your own server, though you would pay for and maintain that server. Check each provider's current terms before you choose, including whether the free plan allows commercial use.",
  },
];

export const affiliateDisclosure =
  "Some links on this page are affiliate links. We may earn a commission if you buy, at no extra cost to you.";
