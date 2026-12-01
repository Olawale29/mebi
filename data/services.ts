// Pricing sourced from the MEBI Technology Rate Card (2026). All prices are
// starting prices and may increase based on scope.
//
// RESTRUCTURED (2026): Services are now grouped under three pillars with
// three core offerings each — nine services total.
// ⚠️  Services tagged PLACEHOLDER do not have pricing from the source rate
//     card and must be confirmed/updated before launch.

export type PricingTier = {
  name: string;
  price: string;
  period?: string;
  features: string[];
  highlight?: boolean;
};

export type Pillar = {
  slug: string;
  title: string;
  description: string;
  coreOfferings: string[];
};

export const pillars: Pillar[] = [
  {
    slug: "technology",
    title: "Technology & Digital Solutions",
    description:
      "Custom software engineering and digital transformation for enterprise clients.",
    coreOfferings: [
      "Custom Web & Mobile Apps",
      "Business Process Automation",
      "Systems Integration & Consulting",
    ],
  },
  {
    slug: "branding",
    title: "Branding, Creative & Marketing",
    description:
      "Brand identity, creative development and digital marketing strategies that drive growth.",
    coreOfferings: [
      "Brand Strategy & Positioning",
      "Social Media & Digital Marketing",
      "Content & Creative Direction",
    ],
  },
  {
    slug: "products",
    title: "Products & Innovations",
    description:
      "Innovative SaaS platforms and AI-powered business solutions designed to simplify operations and drive productivity.",
    coreOfferings: [
      "SaaS & Digital Products",
      "AI & Business Automation",
      "Productivity & Collaboration",
    ],
  },
];

export type Service = {
  number: string;
  slug: string;
  pillarSlug: string;
  title: string;
  shortDescription: string;
  heroHeadline: string;
  heroSub: string;
  startingPrice: string;
  shortPrice?: string;
  startingPeriod?: string;
  tiers: PricingTier[];
  note?: string;
  cta: string;
};

export const services: Service[] = [
  // ═══ Pillar 1: Technology & Digital Solutions ═══
  {
    number: "01",
    slug: "custom-web-mobile-apps",
    pillarSlug: "technology",
    title: "Custom Web & Mobile Apps",
    shortDescription:
      "From starter sites to e-commerce, enterprise web apps and mobile products.",
    heroHeadline: "Websites and apps built to perform.",
    heroSub:
      "From starter sites to enterprise web apps and mobile products — responsive, fast, and engineered on modern stacks.",
    startingPrice: "₦400,000",
    shortPrice: "₦400k",
    tiers: [
      {
        name: "Starter Website",
        price: "₦400,000",
        features: [
          "1–5 pages",
          "Responsive design",
          "Contact / WhatsApp integration",
          "Basic SEO",
        ],
      },
      {
        name: "Business Website",
        price: "₦750,000",
        features: ["5–10 pages", "CMS", "Analytics", "Forms", "Deployment"],
      },
      {
        name: "E-Commerce",
        price: "₦1,000,000",
        features: [
          "Product catalogue",
          "Cart / checkout",
          "Payment integration",
          "Admin dashboard",
        ],
      },
      {
        name: "Corporate Website",
        price: "₦1,500,000",
        features: [
          "Custom UI",
          "Advanced functionality",
          "CMS",
          "Integrations",
          "QA & deployment",
        ],
      },
      {
        name: "Custom Web Application",
        price: "₦2,000,000",
        features: [
          "Requirements discovery",
          "UI/UX",
          "Development",
          "Testing",
          "Deployment",
        ],
      },
      {
        name: "Mobile Application",
        price: "₦2,500,000",
        features: [
          "Android / iOS or cross-platform",
          "Backend / API integration",
          "QA",
          "Deployment support",
        ],
      },
      {
        name: "Enterprise Solutions",
        price: "Custom quote",
        highlight: true,
        features: [
          "Pricing depends on scope, integrations, users, security and infrastructure requirements",
        ],
      },
    ],
    note: "Ongoing maintenance and support retainers are available as an add-on. UI/UX design can be scoped as part of any tier or standalone.",
    cta: "Start a Website or App Project",
  },
  {
    number: "02",
    slug: "business-process-automation",
    pillarSlug: "technology",
    title: "Business Process Automation",
    shortDescription:
      "Workflows, CRM and back-office automation that removes manual, error-prone work.",
    heroHeadline: "Less busywork. More work that matters.",
    heroSub:
      "We modernize the manual, error-prone parts of your business with workflow mapping, CRM and process automation.",
    startingPrice: "₦200,000",
    shortPrice: "₦200k",
    tiers: [
      {
        name: "Digital Transformation Consulting",
        price: "₦200,000",
        features: ["Process assessment", "Transformation roadmap"],
      },
      {
        name: "CRM / Workflow Implementation",
        price: "₦250,000",
        features: ["CRM setup", "Workflow configuration"],
      },
      {
        name: "Business Process Automation",
        price: "₦300,000",
        features: ["Workflow mapping", "Automation setup"],
      },
      {
        name: "Custom Business Systems",
        price: "Custom quote",
        highlight: true,
        features: ["Scoped to your specific operations"],
      },
    ],
    note: "We assess the existing workflow, identify opportunities and design practical digital solutions.",
    cta: "Explore Automation",
  },
  {
    number: "03",
    slug: "systems-integration-consulting",
    pillarSlug: "technology",
    title: "Systems Integration & Consulting",
    shortDescription:
      "API integrations, systems architecture and technical consulting across platforms.",
    heroHeadline: "Your systems, working as one.",
    heroSub:
      "API integrations, systems architecture and technical consulting — for teams running multiple platforms that need to talk to each other.",
    startingPrice: "₦75,000",
    shortPrice: "₦75k",
    tiers: [
      {
        name: "Payment Gateway Integration",
        price: "₦50,000",
        features: ["Setup and configuration for one gateway"],
      },
      {
        name: "Third-Party API Integration",
        price: "₦75,000",
        features: ["Connecting a single external service or API"],
      },
      {
        name: "Systems Architecture Review",
        price: "Custom quote",
        features: [
          "Audit of current systems, bottlenecks and integration opportunities",
        ],
      },
      {
        name: "Enterprise Systems Integration",
        price: "Custom quote",
        highlight: true,
        features: ["Multi-system integrations scoped to your architecture"],
      },
      {
        name: "Technical Consulting Retainer",
        price: "Custom quote",
        period: "per month",
        features: ["Ongoing architecture and technical strategy support"],
      },
    ],
    cta: "Talk About Integration",
  },

  // ═══ Pillar 2: Branding, Creative & Marketing ═══
  // ⚠️  PLACEHOLDER PRICING — no data from the source rate card.
  {
    number: "04",
    slug: "brand-strategy-positioning",
    pillarSlug: "branding",
    title: "Brand Strategy & Positioning",
    shortDescription:
      "Brand identity, positioning and visual systems that set you apart.",
    heroHeadline: "A brand that means something.",
    heroSub:
      "Brand identity, positioning and visual systems — built to make you recognizable, defensible and trusted.",
    startingPrice: "₦300,000", // ⚠️ PLACEHOLDER
    shortPrice: "₦300k",
    tiers: [
      {
        name: "Brand Audit",
        price: "₦300,000",
        features: ["Review of current brand, positioning and perception"],
      }, // ⚠️ PLACEHOLDER
      {
        name: "Brand Strategy",
        price: "₦600,000",
        features: ["Positioning", "Messaging framework", "Audience definition"],
      }, // ⚠️ PLACEHOLDER
      {
        name: "Brand Identity System",
        price: "₦1,200,000",
        features: [
          "Logo",
          "Visual system",
          "Colour and typography",
          "Brand guidelines",
        ],
      }, // ⚠️ PLACEHOLDER
      {
        name: "Full Brand Rollout",
        price: "Custom quote",
        highlight: true,
        features: [
          "End-to-end brand system with collateral and digital assets",
        ],
      },
    ],
    note: "Brand engagements start with a discovery session to understand your market, audience and current positioning. Deliverables can be scoped individually or bundled into a full rollout.",
    // ⚠️ PLACEHOLDER
    cta: "Start a Brand Project",
  },
  {
    number: "05",
    slug: "social-media-digital-marketing",
    pillarSlug: "branding",
    title: "Social Media & Digital Marketing",
    shortDescription:
      "Strategy, campaign management and paid media that grows audience and revenue.",
    heroHeadline: "Marketing that earns attention.",
    heroSub:
      "Strategy, content, campaign management and paid media — designed to grow audience, drive engagement and convert.",
    startingPrice: "₦150,000", // ⚠️ PLACEHOLDER
    shortPrice: "₦150k",
    startingPeriod: "/ month",
    tiers: [
      {
        name: "Social Media Starter",
        price: "₦150,000",
        period: "per month",
        features: [
          "Content calendar",
          "Caption writing",
          "Posting and scheduling",
        ],
      }, // ⚠️ PLACEHOLDER
      {
        name: "Social Media Growth",
        price: "₦300,000",
        period: "per month",
        features: [
          "Content strategy",
          "Creative direction",
          "Community management",
          "Reporting",
        ],
      }, // ⚠️ PLACEHOLDER
      {
        name: "Paid Media & Campaigns",
        price: "Custom quote",
        features: ["Meta, Google and TikTok campaign management"],
      },
      {
        name: "Full Digital Marketing Retainer",
        price: "Custom quote",
        highlight: true,
        features: ["Social, paid, SEO and content under one strategy"],
      },
    ],
    note: "Retainers are month-to-month and can be paused with notice. Content, creative and ad spend are scoped separately; platform ad budgets are billed directly to you, not through MEBI.",

    cta: "Start a Marketing Project",
  },
  {
    number: "06",
    slug: "content-creative-direction",
    pillarSlug: "branding",
    title: "Content & Creative Direction",
    shortDescription:
      "Copy, photography, video and creative systems that carry the brand.",
    heroHeadline: "Creative that carries the brand.",
    heroSub:
      "Copy, photography, video and creative direction — the content systems that keep a brand consistent across every channel.",
    startingPrice: "₦200,000", // ⚠️ PLACEHOLDER
    shortPrice: "₦200k",
    tiers: [
      {
        name: "Content Audit & Strategy",
        price: "₦200,000",
        features: ["Review of existing content and creative direction"],
      }, // ⚠️ PLACEHOLDER
      {
        name: "Content Production",
        price: "₦450,000",
        features: ["Photography, video or copy for a launch or campaign"],
      }, // ⚠️ PLACEHOLDER
      {
        name: "Creative Direction Retainer",
        price: "Custom quote",
        period: "per month",
        features: ["Ongoing creative direction and quality control"],
      },
      {
        name: "Full Campaign Creative",
        price: "Custom quote",
        highlight: true,
        features: ["End-to-end campaign concept, production and rollout"],
      },
    ],
    note: "Production costs for photography, video and external talent are quoted separately based on shoot scale and location. Creative direction retainers include regular review sessions and quality control across all channels.",
    // ⚠️ PLACEHOLDER
    cta: "Start a Creative Project",
  },

  // ═══ Pillar 3: Products & Innovations ═══
  {
    number: "07",
    slug: "saas-digital-products",
    pillarSlug: "products",
    title: "SaaS & Digital Products",
    shortDescription:
      "End-to-end SaaS design and build — from MVP to production platform.",
    heroHeadline: "From idea to SaaS.",
    heroSub:
      "End-to-end SaaS design and build — from MVP and validation through to a production platform.",
    startingPrice: "₦2,500,000", // ⚠️ PLACEHOLDER
    shortPrice: "₦2.5M",
    tiers: [
      {
        name: "MVP Build",
        price: "₦2,500,000",
        features: [
          "Core product scope",
          "Design + build",
          "Deployment",
          "Validation-ready",
        ],
      }, // ⚠️ PLACEHOLDER
      {
        name: "Production SaaS Build",
        price: "₦6,000,000",
        features: [
          "Multi-tenant architecture",
          "Billing",
          "Admin dashboards",
          "QA",
        ],
      }, // ⚠️ PLACEHOLDER
      {
        name: "Enterprise SaaS",
        price: "Custom quote",
        highlight: true,
        features: ["Scoped to your users, integrations and compliance needs"],
      },
    ],
    note: "SaaS builds are scoped in phases — discovery and architecture first, then build. Pricing depends on user volume, integrations, billing requirements and compliance needs.",
    // ⚠️ PLACEHOLDER
    cta: "Start a SaaS Project",
  },
  {
    number: "08",
    slug: "ai-business-automation",
    pillarSlug: "products",
    title: "AI & Business Automation",
    shortDescription:
      "AI-powered tools, chatbots and automations that remove repetitive work.",
    heroHeadline: "AI that does the work.",
    heroSub:
      "AI-powered tools, chatbots and automations that remove repetitive work and give your team back their time.",
    startingPrice: "₦350,000",
    shortPrice: "₦350k",
    tiers: [
      {
        name: "AI Chatbot / Support Assistant",
        price: "₦350,000",
        features: [
          "Customer-facing chat assistant",
          "Knowledge base integration",
        ],
      },
      {
        name: "AI Content / Document Automation",
        price: "Custom quote",
        features: [
          "Automated document generation, summarization or classification",
        ],
      },
      {
        name: "AI Workflow Integration",
        price: "Custom quote",
        features: ["AI-powered automation inside existing tools and workflows"],
      },
      {
        name: "Custom AI Solutions",
        price: "Custom quote",
        highlight: true,
        features: ["Scoped to your data, integrations and use case"],
      },
    ],
    note: "AI engagements are scoped individually — pricing depends on the underlying models, integrations and data requirements.",

    cta: "Explore AI Solutions",
  },
  {
    number: "09",
    slug: "productivity-collaboration",
    pillarSlug: "products",
    title: "Productivity & Collaboration",
    shortDescription:
      "Internal tools and collaboration platforms that help teams work better together.",
    heroHeadline: "Tools your team will actually use.",
    heroSub:
      "Internal tools and collaboration platforms — designed around how your team actually works.",
    startingPrice: "₦1,500,000", // ⚠️ PLACEHOLDER
    shortPrice: "₦1.5M",
    tiers: [
      {
        name: "Internal Tools Build",
        price: "₦1,500,000",
        features: ["Scoped internal tool for a single team or workflow"],
      }, // ⚠️ PLACEHOLDER
      {
        name: "Collaboration Platform",
        price: "₦3,500,000",
        features: [
          "Multi-team collaboration platform",
          "Permissions",
          "Integrations",
        ],
      }, // ⚠️ PLACEHOLDER
      {
        name: "Custom Platform",
        price: "Custom quote",
        highlight: true,
        features: ["Scoped to your teams, data and workflows"],
      },
    ],
    note: "Internal tools are scoped to your team size, workflows and existing systems. We start with a single-team pilot before rolling out across the organization.",
    // ⚠️ PLACEHOLDER
    cta: "Start a Productivity Project",
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);

export const getServicesByPillar = (pillarSlug: string) =>
  services.filter((s) => s.pillarSlug === pillarSlug);

export const getPillarBySlug = (slug: string) =>
  pillars.find((p) => p.slug === slug);
