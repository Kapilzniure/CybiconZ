export interface ProjectKpi {
  value: string;
  label: string;
}

export interface ProjectCollaboration {
  partner: string;
  role: string;
}

export interface Project {
  slug: string;
  name: string;
  location: string;
  sector: string;
  year: string;
  timeline: string;
  service: string;
  capabilities: string[];
  serviceColor: string;
  status: string;
  statusColor: string;
  liveUrl?: string;
  liveDisplay?: string;
  outcome: string;
  image: string;
  logo: string;
  gallery: string[];
  tags: string[];
  featured: boolean;
  kpis: ProjectKpi[];
  situation: string;
  challenge: string;
  approach: string;
  inProgress: boolean;
  inProgressNote?: string;
  delivering: string[];
  hasRichArchive?: boolean;
  collaboration?: ProjectCollaboration;
}

export const projects: Project[] = [
  {
    slug: "johnnies-liquor",
    name: "Johnnie’s Liquor Store",
    location: "Austin, Texas",
    sector: "Specialty Liquor Retail",
    year: "2026",
    timeline: "April – July 2026",
    service: "Web Engineering · Technical SEO · AI Content & Growth",
    capabilities: ["Web Engineering", "AI & Automation", "Brand Identity", "Growth Marketing"],
    serviceColor: "#4F46E5",
    status: "Full-Funnel Launch Complete",
    statusColor: "#10B981",
    liveUrl: "https://johnniesliquor.com",
    liveDisplay: "johnniesliquor.com",
    outcome:
      "Full-scale digital revenue system for a new Austin retail storefront: custom SEO-engineered website, 67+ original reels & graphics, AI commercial videos, and a targeted Meta boost generating 33,500+ local views in 2 months.",
    image: "/johnnies-website.png",
    logo: "/johnnies-logo.jpg",
    gallery: [
      "/johnnies-website.png",
      "/johnnies-contents/thumbs/world-cup-2026-usa-vs-turkiye.jpg",
      "/johnnies-contents/thumbs/moon-landing-delivery-ai.jpg",
      "/johnnies-contents/thumbs/austin-runs-on-good-drinks-vfx.jpg",
    ],
    tags: [
      "Web Development",
      "Technical SEO",
      "AI Video Production",
      "Social Media Growth",
      "Paid Meta Ads",
      "Local GBP",
    ],
    featured: true,
    kpis: [
      { value: "33,500+", label: "Combined Views" },
      { value: "67+", label: "Content Pieces" },
      { value: "$155", label: "North Austin Meta Boost" },
      { value: "2 Mo.", label: "Zero-to-Scale Retainer" },
    ],
    situation:
      "Launching a brand-new liquor store at 13201 Pond Springs Rd in North Austin meant entering a competitive local retail market with zero online footprint—no website, no social channels, no Google Business traction, and no repeatable system to turn neighborhood attention into store visits.",
    challenge:
      "A standalone website isn't enough for local retail, and sporadic social posts get buried. Johnnie’s needed a cohesive, unmistakable luxury-modern identity paired with technical SEO foundations, a high-frequency content engine, and precision local Meta ads timed around peak drinking holidays like Grand Opening and July 4th.",
    approach:
      "We architected a three-phase digital revenue system: Phase 0 built and overhauled johnniesliquor.com with React Helmet Async metadata, Organization & FAQ JSON-LD schema, route-based code splitting, and conversion hubs. Phase 1 launched Instagram and Facebook from zero around a 3-stage May 16 Grand Opening blitz (40 pieces, 5,500+ early reach). Phase 2 pivoted to analytics-backed AI & motion reels, luxury bottle spotlights, educational guides, and a $155 North Austin 21+ July 4th Meta boost—surging past 28,000+ Month 2 views.",
    inProgress: false,
    hasRichArchive: true,
    delivering: [
      "Custom responsive website + Google Business Profile & Search Console setup",
      "Technical SEO overhaul: React Helmet Async, Open Graph, Organization & FAQ JSON-LD, sitemap.xml, robots.txt & code splitting",
      "Conversion pages: Events Hub, Contact Hub, VIP Club Email Signup & Seasonal Content Engine",
      "67+ unique Instagram & Facebook deliverables across AI Reels, carousels, posters & daily Stories",
      "3-stage May 16 Grand Opening blitz + QR Google Review cards & Loyalty Punch Card rollout",
      "Targeted $155 North Austin 21+ Meta Boost campaign peaking July 3–5 (28,000+ Month 2 views)",
    ],
  },
  {
    slug: "little-nepal",
    name: "Little Nepal",
    location: "Coventry, United Kingdom",
    sector: "Retail & Specialty Grocery",
    year: "2026",
    timeline: "2026 · Live Production",
    service: "E-Commerce Platform & Custom CMS",
    capabilities: ["Web Engineering", "E-Commerce", "Brand Identity"],
    serviceColor: "#10B981",
    status: "Live",
    statusColor: "#10B981",
    liveUrl: "https://littlenepal.co.uk",
    liveDisplay: "littlenepal.co.uk",
    outcome:
      "A blazing-fast, mobile-optimized digital storefront with a zero-fee WhatsApp checkout gateway, smart dietary filtering, and a custom phone-friendly CMS.",
    image: "/little-nepal.png",
    logo: "/littlenepal-logo.png",
    gallery: ["/little-nepal.png"],
    tags: ["React", "Firebase", "E-Commerce", "WhatsApp Checkout", "Custom CMS"],
    featured: true,
    kpis: [
      { value: "0%", label: "Transaction Fees" },
      { value: "Mobile", label: "Phone-First Admin CMS" },
      { value: "WhatsApp", label: "Instant Order Gateway" },
      { value: "Live", label: "Coventry, UK" },
    ],
    situation:
      "Little Nepal, an authentic Himalayan and South Asian grocery store in Coventry, needed a digital storefront to expand their local reach without the heavy monthly fees and percentage cuts of platforms like Shopify.",
    challenge:
      "Standard e-commerce platforms charge expensive credit card transaction fees and require complex desktop maintenance. Staff needed a fast, mobile-optimized catalog they could update from their phones in seconds.",
    approach:
      "We engineered a custom, mobile-first React and Firebase web application featuring a zero-fee WhatsApp Checkout Gateway, smart Vegan & Halal filtering, social-proof trust cues, and a secure mobile control panel for instant price and inventory management.",
    inProgress: false,
    delivering: [
      "Zero-Fee WhatsApp Checkout Gateway",
      "Custom Mobile-Friendly Admin Dashboard (CMS)",
      "Dynamic Settings & Inventory Engine",
      "Urgency & Social Proof Trust Engine",
      "Smart Dietary Filtering (Vegan, Halal & Category Search)",
    ],
  },
];
