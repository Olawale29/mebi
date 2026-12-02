// Pricing sourced from the MEBI Technology Rate Card (2026).
// Official structure: Technology & Digital, Branding & Creative, Marketing & Growth.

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
    title: "Technology & Digital",
    description:
      "Websites, applications, business systems, automation and digital infrastructure.",
    coreOfferings: [
      "Websites & Apps",
      "UI/UX Design",
      "Automation",
      "Support & Add-ons",
    ],
  },
  {
    slug: "branding",
    title: "Branding & Creative",
    description:
      "Brand identity, strategy, and creative design that builds visibility and trust.",
    coreOfferings: [
      "Visual Identity",
      "Brand Strategy",
      "Marketing Collateral",
    ],
  },
  {
    slug: "marketing",
    title: "Marketing & Growth",
    description:
      "Social media management, campaigns, content and growth planning to drive visibility.",
    coreOfferings: ["Social Media Management", "Performance & Content"],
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
  // ═══ PILLAR 1: TECHNOLOGY & DIGITAL ═══
  {
    number: "01",
    slug: "websites",
    pillarSlug: "technology",
    title: "Websites",
    shortDescription:
      "From starter sites to e-commerce and corporate platforms.",
    heroHeadline: "Websites built to perform.",
    heroSub:
      "Responsive, fast, and built on modern stacks — from starter sites to corporate platforms.",
    startingPrice: "₦450,000",
    shortPrice: "₦450k",
    tiers: [
      {
        name: "Starter Website",
        price: "₦450,000",
        features: [
          "1-5 pages",
          "Responsive design",
          "Contact / WhatsApp integration",
          "Basic SEO",
        ],
      },
      {
        name: "Business Website",
        price: "₦750,000",
        features: ["5-10 pages", "CMS", "Analytics", "Forms", "Deployment"],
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
    ],
    note: "These prices are starting prices and may increase based on scope of work.",
    cta: "Start a Website Project",
  },
  {
    number: "02",
    slug: "applications",
    pillarSlug: "technology",
    title: "Applications",
    shortDescription: "Custom web apps, mobile apps and enterprise solutions.",
    heroHeadline: "Software built around the problem you actually have.",
    heroSub:
      "Custom web applications, mobile apps and enterprise solutions — engineered from the ground up.",
    startingPrice: "₦2,000,000",
    shortPrice: "₦2M",
    tiers: [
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
        name: "Custom Software / Enterprise Solutions",
        price: "Custom quote",
        highlight: true,
        features: [
          "Pricing depends on scope, integrations, users, security and infrastructure requirements",
        ],
      },
    ],
    note: "These prices are starting prices and may increase based on scope of work.",
    cta: "Start an Application Project",
  },
  {
    number: "03",
    slug: "ui-ux-design",
    pillarSlug: "technology",
    title: "UI/UX Product Design",
    shortDescription:
      "Research, user flows, wireframes and polished interfaces.",
    heroHeadline: "Design that makes complexity simple.",
    heroSub:
      "Research, information architecture, user flows and interfaces — validated before code.",
    startingPrice: "₦100,000",
    shortPrice: "₦100k",
    tiers: [
      {
        name: "Landing Page Design",
        price: "₦100,000",
        features: ["Single-page design", "Responsive layout"],
      },
      {
        name: "Design System",
        price: "₦350,000",
        features: ["Component library", "Design tokens", "Documentation"],
      },
      {
        name: "Web App / Product Design",
        price: "₦500,000",
        features: ["Full flow design", "Prototyping"],
      },
      {
        name: "Mobile App Design",
        price: "₦500,000",
        features: ["Full flow design", "Prototyping"],
      },
      {
        name: "Product Design Retainer",
        price: "₦300,000",
        period: "per month",
        features: ["Ongoing design support", "Continuous iteration"],
      },
    ],
    note: "Packages may include research, user flows, wireframes, high-fidelity UI and prototypes.",
    cta: "Start a Design Project",
  },
  {
    number: "04",
    slug: "automation",
    pillarSlug: "technology",
    title: "Automation & Digital Transformation",
    shortDescription: "Workflows, CRM, AI tools and practical consulting.",
    heroHeadline: "Less busywork. More work that matters.",
    heroSub:
      "We modernize the manual, error-prone parts of your business with workflows, CRM and AI.",
    startingPrice: "₦200,000",
    shortPrice: "₦200k",
    tiers: [
      {
        name: "Digital Transformation Consulting",
        price: "₦200,000",
        features: ["Process assessment", "Roadmap"],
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
        name: "AI & Automation Solutions",
        price: "₦350,000",
        features: ["AI-powered tools", "Custom integrations"],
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
    number: "05",
    slug: "maintenance-support",
    pillarSlug: "technology",
    title: "Maintenance & Support Retainers",
    shortDescription:
      "Monitoring, updates and security so you can stay focused.",
    heroHeadline: "Launched isn't the finish line.",
    heroSub:
      "Monitoring, updates and security, so your product stays reliable long after launch.",
    startingPrice: "₦50,000",
    shortPrice: "₦50k",
    startingPeriod: "/ month",
    tiers: [
      {
        name: "Basic",
        price: "₦50,000",
        period: "per month",
        features: [
          "Website monitoring",
          "Minor updates",
          "Basic technical support",
        ],
      },
      {
        name: "Pro",
        price: "₦100,000",
        period: "per month",
        features: [
          "Priority support",
          "Updates",
          "Security checks",
          "Content changes",
        ],
      },
      {
        name: "Business",
        price: "₦200,000",
        period: "per month",
        features: [
          "Priority support",
          "Maintenance",
          "Monitoring",
          "Security",
          "Development hours",
        ],
      },
      {
        name: "Enterprise",
        price: "Custom",
        highlight: true,
        features: ["Dedicated support and SLA-based engagements"],
      },
    ],
    cta: "Talk About a Retainer",
  },
  {
    number: "06",
    slug: "add-ons",
    pillarSlug: "technology",
    title: "Additional Services & Add-ons",
    shortDescription: "Hosting, payments, analytics, SEO and training.",
    heroHeadline: "The details that make a launch complete.",
    heroSub:
      "Hosting, payments, analytics, SEO and training — the add-ons that round out a project.",
    startingPrice: "₦25,000",
    shortPrice: "₦25k",
    tiers: [
      { name: "Domain / Hosting Setup", price: "₦25,000", features: [] },
      { name: "SSL & Security Configuration", price: "₦25,000", features: [] },
      { name: "Analytics Setup", price: "₦35,000", features: [] },
      { name: "Payment Gateway Integration", price: "₦50,000", features: [] },
      { name: "Content Upload / Migration", price: "₦50,000", features: [] },
      { name: "Third-Party API Integration", price: "₦75,000", features: [] },
      { name: "SEO Setup", price: "₦75,000", features: [] },
      { name: "Training & Handover", price: "₦75,000", features: [] },
    ],
    note: "These prices are starting prices and may increase based on scope of work.",
    cta: "Add This to My Project",
  },

  // ═══ PILLAR 2: BRANDING & CREATIVE ═══
  // Grouped from the 8 line items on Page 9 of the Rate Card.
  {
    number: "07",
    slug: "visual-identity",
    pillarSlug: "branding",
    title: "Visual Identity",
    shortDescription:
      "Logo design, full brand identity packages and comprehensive guidelines.",
    heroHeadline: "An identity that means something.",
    heroSub:
      "Logo design, colour, typography and guidelines — built to make you recognizable and trusted.",
    startingPrice: "₦100,000",
    shortPrice: "₦100k",
    tiers: [
      {
        name: "Logo Design",
        price: "₦100,000",
        features: ["Concepts, revisions and final files"],
      },
      {
        name: "Brand Identity Package",
        price: "₦250,000",
        features: ["Logo, colours, typography, mini guidelines"],
      },
      {
        name: "Brand Guidelines",
        price: "₦350,000",
        features: ["Full brand book with usage rules"],
      },
    ],
    note: "These prices are starting prices and may increase based on scope of work.",
    cta: "Start a Branding Project",
  },
  {
    number: "08",
    slug: "brand-strategy",
    pillarSlug: "branding",
    title: "Brand Strategy & Direction",
    shortDescription:
      "Positioning, voice, audience definition and creative direction.",
    heroHeadline: "Strategy before aesthetics.",
    heroSub:
      "Positioning, voice, audience and creative direction — the foundation that makes your brand work.",
    startingPrice: "₦150,000",
    shortPrice: "₦150k",
    tiers: [
      {
        name: "Creative Direction",
        price: "₦150,000",
        features: ["Content concepts and art direction"],
      },
      {
        name: "Brand Strategy",
        price: "₦200,000",
        features: ["Positioning, voice and audience"],
      },
      {
        name: "Pitch Deck Design",
        price: "₦100,000",
        features: ["Investor and company decks"],
      },
    ],
    note: "These prices are starting prices and may increase based on scope of work.",
    cta: "Start a Strategy Project",
  },
  {
    number: "09",
    slug: "marketing-collateral",
    pillarSlug: "branding",
    title: "Marketing Collateral",
    shortDescription:
      "Print and digital assets that carry the brand across every touchpoint.",
    heroHeadline: "Creative that carries the brand.",
    heroSub:
      "Cards, brochures, social templates and graphics — the assets that keep your brand consistent.",
    startingPrice: "₦50,000",
    shortPrice: "₦50k",
    tiers: [
      {
        name: "Collateral Design",
        price: "₦50,000",
        features: ["Cards, letterheads, flyers, brochures"],
      },
      {
        name: "Social Media Creatives",
        price: "₦75,000",
        features: ["Template and graphics pack"],
      },
    ],
    note: "These prices are starting prices and may increase based on scope of work.",
    cta: "Start a Collateral Project",
  },

  // ═══ PILLAR 3: MARKETING & GROWTH ═══
  {
    number: "10",
    slug: "social-media-management",
    pillarSlug: "marketing",
    title: "Social Media Management",
    shortDescription:
      "Monthly retainers for scheduling, engagement and community management.",
    heroHeadline: "Consistent presence, managed.",
    heroSub:
      "Monthly retainers covering platforms, content calendars, engagement and reporting.",
    startingPrice: "₦100,000",
    shortPrice: "₦100k",
    startingPeriod: "/ month",
    tiers: [
      {
        name: "Social Starter",
        price: "₦100,000",
        period: "per month",
        features: ["2 platforms", "Scheduled posts", "Basic reporting"],
      },
      {
        name: "Social Growth",
        price: "₦200,000",
        period: "per month",
        features: [
          "3 platforms",
          "Content calendar",
          "Engagement",
          "Monthly report",
        ],
      },
      {
        name: "Social Premium",
        price: "₦350,000",
        period: "per month",
        features: ["Full management", "Campaigns", "Community", "Analytics"],
      },
    ],
    note: "These prices are starting prices and may increase based on scope of work.",
    cta: "Start a Social Project",
  },
  {
    number: "11",
    slug: "growth-performance",
    pillarSlug: "marketing",
    title: "Growth & Performance Marketing",
    shortDescription:
      "Strategy, content, paid ads and email/WhatsApp marketing.",
    heroHeadline: "Marketing that earns attention.",
    heroSub:
      "Strategy, content, paid media and email setups — designed to grow audience and convert.",
    startingPrice: "₦75,000",
    shortPrice: "₦75k",
    tiers: [
      {
        name: "Email / WhatsApp Marketing Setup",
        price: "₦75,000",
        features: ["Setup and basic automation"],
      },
      {
        name: "Paid Ads Management",
        price: "₦150,000",
        period: "per month",
        features: ["Campaign management (ad spend billed separately)"],
      },
      {
        name: "Content Creation (Copy and Video)",
        price: "₦150,000",
        period: "per month",
        features: ["Monthly content batch"],
      },
      {
        name: "Marketing Strategy & Growth Plan",
        price: "₦200,000",
        features: ["Comprehensive growth roadmap"],
      },
    ],
    note: "These prices are starting prices and may increase based on scope of work.",
    cta: "Start a Growth Project",
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);

export const getServicesByPillar = (pillarSlug: string) =>
  services.filter((s) => s.pillarSlug === pillarSlug);

export const getPillarBySlug = (slug: string) =>
  pillars.find((p) => p.slug === slug);
