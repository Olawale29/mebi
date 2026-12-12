// Official roster per the MEBI Technology Company Profile (2026) "Leadership"
// slide, plus the wider staff roster added later. Bios are sourced from the
// MEBI Technology Website Team Profiles document; Tomisin doesn't have one
// yet and keeps the placeholder.

export type Department =
  | "Leadership"
  | "Engineering"
  | "Design"
  | "Marketing"
  | "Operations"
  | "Legal"
  | "Finance"
  | "People";

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  department?: Department;
  bio?: string;
  photo?: string;
  /**
   * Photos are cut-outs framed differently, so each gets a scale and a
   * vertical shift (% of card height) that lines the heads up at one size.
   */
  frame?: { scale: number; y: number; x?: number };
};

const PLACEHOLDER_BIO =
  "Bio coming soon — check back shortly for more on their background and role at MEBI.";

export const leadership: TeamMember[] = [
  {
    slug: "moronkeji-oluwagbotemi",
    name: "Moronkeji Oluwagbotemi",
    role: "Founder / CEO",
    photo: "/team/moronkeji-ceo-color.jpg",
    frame: { scale: 1.25, y: -16 },
    bio: "Moronkeji Oluwagbotemi is the Founder of MEBI Technology and a Master of Science holder in Software Engineering from Lead City University, having also earned a Bachelor of Science in Computer Science from McPherson University. He has professional experience spanning project management, IT infrastructure support, and digital marketing from organizations such as the International Institute of Tropical Agriculture (IITA) and Lead City University. He specializes in technical troubleshooting, system administration, problem-solving, and cross-functional team leadership, with a strong focus on delivering cutting-edge software solutions. He is passionate about driving target-oriented initiatives, building reliable IT environments, and leveraging technology to solve business problems.",
  },
  {
    slug: "akanbi-ayorinde",
    name: "Akanbi Ayorinde",
    role: "Co-Founder / COO",
    photo: "/team/ayo-coo-color-v2.jpg",
    frame: { scale: 1.0, y: -10.1 },
    bio: "Akanbi Ayorinde is a Co-Founder and COO at MEBI Technology and a graduate of Landmark University with experience in leading multi-region initiatives, driving business growth, and managing strategic partnerships across Sub-Saharan Africa. He specializes in programme management, budgeting, operational efficiency, stakeholder engagement, and CRM systems, with strengths in process optimization and cross-functional team leadership. He is passionate about scaling digital programs, business growth, and data-driven decision-making.",
  },
  {
    slug: "bolaji-oluwatobi",
    name: "Bolaji Oluwatobi",
    role: "CFO",
    photo: "/team/tobi-cfo.jpg",
    frame: { scale: 0.99, y: 0.6 },
    bio: "Bolaji Oluwatobi is the Chief Financial Officer at MEBI Technology with extensive experience in client relationship management, revenue optimization, and risk mitigation. She specializes in financial planning, cash flow management, budgeting, and cost optimization, with core strengths in financial reporting, resource allocation, and strategic business decision-making. She is passionate about aligning financial objectives with corporate vision, fostering financial sustainability, and implementing sound financial practices that drive organizational growth and transparency.",
  },
  {
    slug: "ayoola-abiola",
    name: "Ayoola Abiola",
    role: "Legal Lead",
    photo: "/team/abiola-legal-lead-color.png",
    frame: { scale: 1.27, y: -21.5 },
    bio: "Ayoola Abiola is the Secretary & Legal Lead at MEBI Technology with experience handling legal and administrative matters, drafting business agreements, and supporting corporate governance. She specializes in reviewing contracts such as Statements of Work (SOWs) and Service Level Agreements (SLAs), managing company records, and conducting legal research to ensure operational compliance. She is detail-oriented, analytical, and committed to supporting sound decision-making through structured documentation, corporate secretarial support, and effective contract management.",
  },
  {
    slug: "emele-ralph-kelechi",
    name: "Emele-Ralph Kelechi",
    role: "Marketing Lead",
    photo: "/team/kc-marketing-lead-color-v2.jpg",
    frame: { scale: 1.19, y: -12, x: 10 },
    bio: "Emele-Ralph Kelechi is the Marketing Lead at MEBI Technology with experience owning brand strategy, integrated marketing plans, and cross-functional communications. She specializes in translating business objectives into structured content systems and high-growth digital campaigns, with strengths in social media management, brand positioning, and creative direction. She is passionate about connecting people with brands through creative execution, clear editorial calendars, and data-driven storytelling.",
  },
  {
    slug: "oyegunle-olawale",
    name: "Oyegunle Olawale",
    role: "Technology Lead",
    photo: "/team/wale-tech-lead.jpg",
    frame: { scale: 0.89, y: 1.7 },
    bio: "Oyegunle Olawale is the Technology Lead and Senior Software Engineer at MEBI Technology LTD with extensive experience building mobile apps, web platforms, and backend systems for fintech, logistics, e-commerce, and high-stakes regulated platforms like African central bank forex systems. He specializes in translating complex technical requirements into scalable architectures, robust APIs, and cross-platform mobile solutions, with strengths in backend engineering, cloud infrastructure, team leadership, and client scoping. He is passionate about engineering reliable products through clean code architecture, cross-functional collaboration, and robust deployment pipelines.",
  },
  {
    slug: "adeyemi-dennis",
    name: "Adeyinka Dennis",
    role: "Product & Design Lead",
    photo: "/team/dennis-product-design-lead-v2.jpg",
    bio: "Adeyinka Dennis is the Lead Product Designer at MEBI Technology with experience owning the complete design process from product requirements and planning to QA and developer handoff. He specializes in turning business goals and user needs into intuitive interfaces, with strengths in user experience, problem-solving, and practical design contexts. He is passionate about creating simple, purposeful digital products that remove unnecessary user decisions.",
  },
  {
    slug: "aniviye-iyanuoluwa",
    name: "Aniviye Iyanuoluwa",
    role: "HR & Admin Manager",
    photo: "/team/iyanu-hr-admin-v2.jpg",
    bio: "Aniviye Iyanuoluwa is an administrative and finance support professional and a graduate of the University of Ibadan with experience in office coordination, invoicing, records management, and human resources support. She specializes in streamlining daily operations, staff onboarding, documentation, and client relations, with strengths in communication and administrative efficiency. She is passionate about supporting operational excellence and fostering organized, productive work environments.",
  },
];

export const staff: TeamMember[] = [
  {
    slug: "daniel-oluwadunsin",
    name: "Daniel Oluwadunsin",
    role: "Creative Designer",
    department: "Marketing",
    photo: "/team/Daniel-Creative-designer.jpg", // Ensure this matches the actual file name in your folder
    frame: { scale: 1.0, y: 0, x: 0 }, // You may need to tweak the scale/y/x later once you see how the photo frames
    bio: "Daniel Oluwadunsin is a multidisciplinary creative designer with over four years of experience in graphic design, brand identity, visual communication and digital content creation. She combines creativity with strategic thinking to develop compelling visual assets that strengthen brand identities, communicate ideas effectively and engage audiences. At MEBI Technology, she contributes to the development and execution of creative solutions that bring brands, products and ideas to life through purposeful design and visual storytelling.",
  },
  {
    slug: "gbenga",
    name: "Timi Gbenga",
    role: "Developer",
    department: "Engineering",
    photo: "/team/gbenga-developer.png",
    bio: "Timi Gbenga is a Frontend Developer with over three years of experience building and deploying web and mobile applications. He works with React, Next.js, TypeScript, and React Native to create responsive, engaging digital experiences. His work includes developing myQuest, a CBT preparation app with over 1,000 downloads, alongside projects spanning education, e-commerce, and real estate.",
  },
  {
    slug: "ife",
    name: "Banjo Ifeoluwa",
    role: "Social Media Manager",
    department: "Marketing",
    photo: "/team/ife-social-media-manager-v2.jpg",
    frame: { scale: 1.1, y: 0, x: 1 },
    bio: "Banjo Ifeoluwa is a Social Media Manager at MEBI Technology with experience in social media content planning, content development, and brand communication. She specializes in organizing content calendars, writing audience-focused captions, and aligning social media initiatives with business objectives. A History and International Studies student at the University of Lagos and a graduate of the Hajime Digital Marketing programme, she is passionate about creative execution, strengthening brand visibility, and driving meaningful digital growth.",
  },
  {
    slug: "ire",
    name: "Omotosho Ireoluwa",
    role: "Digital Marketing Officer",
    department: "Marketing",
    photo: "/team/ire-digital-marketing-officer-v2.jpg",
    frame: { scale: 1.0, y: -10.1 },
    bio: "Omotosho Ireoluwa is a Digital Marketing Officer at MEBI Technology and a Mass Communication undergraduate at the University of Lagos with experience in social media management, brand positioning, audience engagement, and strategic communications. She specializes in campaign planning, SEO fundamentals, paid advertising, content strategy, and customer relationship management, with strengths in media team coordination and market research. She is passionate about developing effective digital strategies, building meaningful audience relationships, and helping brands connect with their target markets.",
  },
  {
    slug: "joy",
    name: "Peter Joy",
    role: "Product Manager",
    department: "Design",
    photo: "/team/joy-product-manager.png",
    bio: "Peter Joy is an aspiring Product Management professional with a background in UI/UX design, quality control, and research. She brings experience in understanding user needs, developing product roadmaps, prioritizing features, and collaborating with cross-functional teams. Her combined design and analytical skills support the development of practical, user-centered products that deliver value to both customers and businesses.",
  },
  {
    slug: "praise",
    name: "Praise Kolawole",
    role: "Developer",
    department: "Engineering",
    photo: "/team/praise-developer.png",
    bio: "Praise Kolawole is a Software Engineering graduate from Bowen University with experience in developing responsive web and mobile applications. He specializes in React, TypeScript, Next.js, Angular, and React Native, with strengths in API integration, application development, and creating intuitive user experiences. He is passionate about solving problems and building reliable, user-friendly software.",
  },
  {
    slug: "semilore",
    name: "Bolarinwa Oluwasemilore",
    role: "Admin Officer",
    department: "Operations",
    photo: "/team/semilore-admin-officer-v2.jpg",
    bio: "Bolarinwa Oluwasemilore is the Administrative Officer at MEBI Technology with experience providing operational support, coordinating team activities, and facilitating internal communication. She specializes in maintaining organizational records, coordinating meetings, and supporting smooth company workflows. She is proactive, detail-oriented, and passionate about keeping teams organized through effective administrative management, volunteer onboarding, and structured documentation.",
  },
  {
    slug: "sunday",
    name: "Hodewu Sunday",
    role: "Product Designer",
    department: "Design",
    photo: "/team/sunday-product-designer.png",
    bio: "Hodewu Sunday is a Product Designer at MEBI Technology LTD with a strong background spanning regulatory compliance, inventory control, procurement management, quality assurance, and customer service. Holding a Bachelor of Arts in Fine and Applied Arts from Olabisi Onabanjo University, he brings a unique creative perspective to digital product development, bridging structured operational discipline with user-centered design, wireframing, and prototyping. He is passionate about crafting intuitive user experiences and maintaining streamlined, efficient operational workflows.",
  },
  {
    slug: "tomisin",
    name: "Abraham Oluwatomisin",
    role: "Cybersecurity Specialist",
    department: "Engineering",
    photo: "/team/tomisin-cybersecurity.png",
    frame: { scale: 0.9, y: -10.1 },
    bio: PLACEHOLDER_BIO,
  },
  {
    slug: "benjamin-christiana",
    name: "Benjamin Christiana",
    role: "Product Designer",
    department: "Design",
    photo: "/team/benjamin-christiana.jpg",
    frame: { scale: 1.0, y: -10.1 },
    bio: "Benjamin Christiana is a customer support, administrative, and UI/UX professional with experience across telecommunications, travel, and retail operations. She specializes in resolving customer inquiries, streamlining administrative workflows, and designing user-centered digital products, with strengths in customer relationship management, office coordination, and Figma prototyping. She is passionate about enhancing user satisfaction through empathetic support, organized operations, and intuitive interface design.",
  },
];

export const team: TeamMember[] = [...leadership, ...staff];

export function getTeamMemberBySlug(slug: string) {
  return team.find((member) => member.slug === slug);
}
