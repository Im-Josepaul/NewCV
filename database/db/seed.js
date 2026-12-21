import "dotenv/config";
import { count } from "drizzle-orm";
import { db, pool } from "./index.js";
import {
  siteProfile,
  aboutInfoItems,
  socialLinks,
  counters,
  skillBars,
  skillGroups,
  techFocusItems,
  resumeEntries,
  projects,
} from "./schema.js";

const seedProfile = {
  id: 1,
  name: "Jose Paul Jenson",
  siteTitle: "Jose Paul Jenson — Software Engineer",
  metaDescription:
    "Software Engineer with hands-on experience building scalable backend and full-stack systems using NestJS, Django, Node.js, and React.",
  metaKeywords:
    "Jose Paul Jenson, Software Engineer, Full-Stack Developer, Web3 Developer, NestJS, React, Django, Ethereum, AI Agents",
  roleHeadline: "Software Engineer | Full-Stack & Web3 Developer",
  tagline:
    "Focused on clean architecture, performance, and building reliable, secure, maintainable software.",
  bioHtml:
    "Software Engineer with hands-on experience building scalable backend and full-stack systems using NestJS, Django, Node.js, and React. Delivered production-style applications including <b>TruDo</b>, a blockchain-based donation platform built on Ethereum smart contracts, and <b>Findr</b>, a gig-worker platform backend. Skilled in blockchain technologies, AI agents, MCP servers, and local LLM deployment. Focused on clean architecture, performance, and building reliable, secure, maintainable software.",
  typedItems: [
    "Software Engineer",
    "Full-Stack Developer",
    "Web3 Developer",
    "AI Builder",
  ],
  profileImageUrl: "/assets/img/Profile Photo.png",
  location: "Thrissur, Kerala",
  resumeSummary:
    "Software Engineer with hands-on experience building scalable backend and full-stack systems using NestJS, Django, Node.js, and React. Delivered production-style applications including TruDo, a blockchain-based donation platform built on Ethereum smart contracts, and Findr, a gig-worker platform backend. Skilled in blockchain technologies, AI agents, MCP servers, and local LLM deployment. Focused on clean architecture, performance, and building reliable, secure, maintainable software.",
  resumeHighlights: ["Thrissur, Kerala"],
};

const seedAboutInfo = [
  { columnSide: "left", label: "Website", value: "Available here", href: "/", sortOrder: 1, isVisible: true },
  { columnSide: "left", label: "City", value: "Thrissur, Kerala", href: null, sortOrder: 2, isVisible: true },
  { columnSide: "left", label: "Position", value: "Software Engineer L1, Waib3 Technologies", href: null, sortOrder: 3, isVisible: true },
  { columnSide: "right", label: "Degree", value: "BTech (CGPA: 7.3)", href: null, sortOrder: 1, isVisible: true },
  { columnSide: "right", label: "Specialization", value: "Computer Science & Engineering", href: null, sortOrder: 2, isVisible: true },
  { columnSide: "right", label: "College", value: "Jyothi Engineering College, Thrissur", href: null, sortOrder: 3, isVisible: true },
];

const seedSocialLinks = [
  {
    platform: "github",
    url: "https://github.com/Im-Josepaul",
    iconClass: "bi bi-github",
    showInHeader: true,
    showInContact: true,
    sortOrder: 1,
    isVisible: true,
  },
  {
    platform: "linkedin",
    url: "https://www.linkedin.com/in/jose-paul-jenson-1172b1228",
    iconClass: "bi bi-linkedin",
    showInHeader: true,
    showInContact: true,
    sortOrder: 2,
    isVisible: true,
  },
];

const seedCounters = [
  { label: "Featured Projects", targetValue: 4, iconClass: "bi bi-journal-code", sortOrder: 1, isVisible: true },
  { label: "Blockchain Events (W3Forge)", targetValue: 5, iconClass: "bi bi-calendar-event", sortOrder: 2, isVisible: true },
  { label: "Event Attendees (W3Forge)", targetValue: 150, iconClass: "bi bi-people-fill", sortOrder: 3, isVisible: true },
];

const seedSkillBars = [
  { name: "Frontend (React, Bootstrap CSS, HTML, CSS)", percentage: 85, columnSide: "left", sortOrder: 1, isVisible: true },
  { name: "Backend (NestJS, Node.js, Express.js, Django)", percentage: 90, columnSide: "left", sortOrder: 2, isVisible: true },
  { name: "Databases (PostgreSQL, MySQL, MongoDB, Redis)", percentage: 85, columnSide: "left", sortOrder: 3, isVisible: true },
  { name: "DevOps & Cloud (AWS, Jenkins, Docker)", percentage: 80, columnSide: "right", sortOrder: 1, isVisible: true },
  { name: "Blockchain & AI (Ethereum, AI Agents, MCP)", percentage: 85, columnSide: "right", sortOrder: 2, isVisible: true },
  { name: "Other Tools (BullMQ, WebSockets, Kafka, Zabbix)", percentage: 80, columnSide: "right", sortOrder: 3, isVisible: true },
];

const seedSkillGroups = [
  { category: "Frontend", itemsText: "React, Bootstrap CSS, HTML, CSS, Responsive Design", sortOrder: 1, isVisible: true },
  { category: "Backend", itemsText: "NestJS, Node.js, Express.js, Python (Django), TypeScript, Drizzle ORM", sortOrder: 2, isVisible: true },
  { category: "Databases", itemsText: "PostgreSQL, MySQL, MongoDB, Redis Caching", sortOrder: 3, isVisible: true },
  { category: "DevOps & Cloud", itemsText: "AWS, Jenkins, Server-Side Management", sortOrder: 4, isVisible: true },
  { category: "Blockchain & AI", itemsText: "Ethereum Smart Contracts, AI Agents, MCP Servers, Qwen2.5-Coder 7B, Hermes Agent", sortOrder: 5, isVisible: true },
  { category: "Other Tools", itemsText: "Docker, BullMQ, WebSockets, Apache Kafka, Liquibase, Zabbix", sortOrder: 6, isVisible: true },
  { category: "Soft Skills", itemsText: "Communication, Team Leadership, Problem-Solving, Adaptability, Collaboration", sortOrder: 7, isVisible: true },
];

const seedTechFocus = [
  { title: "React & Bootstrap", iconClass: "ri-reactjs-line", colorHex: "#47aeff", sortOrder: 1, isVisible: true },
  { title: "NestJS & Node.js", iconClass: "ri-server-line", colorHex: "#29cc61", sortOrder: 2, isVisible: true },
  { title: "Python (Django)", iconClass: "bi-filetype-py", colorHex: "#5578ff", sortOrder: 3, isVisible: true },
  { title: "TypeScript & Drizzle", iconClass: "ri-code-s-slash-line", colorHex: "#ffbb2c", sortOrder: 4, isVisible: true },
  { title: "PostgreSQL & MySQL", iconClass: "ri-database-2-line", colorHex: "#11dbcf", sortOrder: 5, isVisible: true },
  { title: "MongoDB & Redis", iconClass: "ri-flashlight-line", colorHex: "#ff5828", sortOrder: 6, isVisible: true },
  { title: "AWS & Jenkins", iconClass: "ri-cloud-line", colorHex: "#ffa76e", sortOrder: 7, isVisible: true },
  { title: "Docker & Linux", iconClass: "bi-box-seam", colorHex: "#4233ff", sortOrder: 8, isVisible: true },
  { title: "Ethereum Contracts", iconClass: "bi-link-45deg", colorHex: "#e361ff", sortOrder: 9, isVisible: true },
  { title: "AI Agents & MCP", iconClass: "ri-brain-fill", colorHex: "#ff5828", sortOrder: 10, isVisible: true },
  { title: "Local LLMs (Qwen)", iconClass: "ri-cpu-line", colorHex: "#29cc61", sortOrder: 11, isVisible: true },
  { title: "Kafka & WebSockets", iconClass: "ri-links-line", colorHex: "#b2904f", sortOrder: 12, isVisible: true },
];

const seedResumeEntries = [
  {
    sectionType: "education",
    title: "BTech in Computer Science and Engineering",
    organization: "Jyothi Engineering College, Thrissur",
    period: "2021 – 2025",
    description: "CGPA: 7.3",
    bullets: [],
    sortOrder: 1,
    isVisible: true,
  },
  {
    sectionType: "certification",
    title: "The Complete Web Development Bootcamp",
    organization: "Udemy",
    period: null,
    description:
      "Covers HTML, CSS, JavaScript, Node.js, React, MongoDB, Git/GitHub, APIs, and deployment practices, with hands-on projects in frontend, backend, and database management.",
    bullets: [],
    sortOrder: 1,
    isVisible: true,
  },
  {
    sectionType: "certification",
    title: "Python Programming",
    organization: "Various Online Learning Platforms",
    period: null,
    description:
      "Covered Python fundamentals, OOP, data structures, and libraries for automation, data analysis, and web development.",
    bullets: [],
    sortOrder: 2,
    isVisible: true,
  },
  {
    sectionType: "publication",
    title: "Decentralized Crowdfunding Using NFTs and Blockchain to Enhance Security and Trust",
    organization: "ICRCET",
    period: "Mar 2025",
    description: null,
    bullets: [],
    sortOrder: 1,
    isVisible: true,
  },
  {
    sectionType: "experience",
    title: "Software Engineer L1",
    organization: "Waib3 Technologies",
    period: "Sep 2025 – Present",
    description: null,
    bullets: [
      "Built full-stack systems with a focus on system design, scalability, and AI infrastructure.",
      "Worked closely with the frontend team to efficiently integrate REST APIs.",
      "Worked on ticketing systems and multi-tenant software architecture.",
    ],
    sortOrder: 1,
    isVisible: true,
  },
  {
    sectionType: "leadership",
    title: "Lead – W3Forge",
    organization: "W3Forge",
    period: null,
    description: null,
    bullets: ["Organized 5 blockchain development events with 150+ attendees."],
    sortOrder: 1,
    isVisible: true,
  },
  {
    sectionType: "leadership",
    title: "Lead – GDSC",
    organization: "GDSC",
    period: null,
    description: null,
    bullets: ["Directed a 10-member team delivering Python and web development workshops for 100+ participants."],
    sortOrder: 2,
    isVisible: true,
  },
  {
    sectionType: "leadership",
    title: "Joint Convenor – HackAthena'25",
    organization: "HackAthena'25",
    period: null,
    description: null,
    bullets: ["Led a flagship hackathon with 100+ participants, secured sponsorships, and ensured timely milestone completion."],
    sortOrder: 3,
    isVisible: true,
  },
];

const seedProjects = [
  {
    title: "Findr – On-Demand Gig Worker Platform",
    meta: "NestJS, TypeScript, PostgreSQL, Drizzle ORM, Raspberry Pi",
    iconClass: "bx bx-server",
    url: null,
    openInNewTab: true,
    bullets: [
      "Built the backend service in NestJS to pair gig workers (electricians, plumbers) with local clients.",
      "Implemented schema migrations and relational data queries using Drizzle ORM and PostgreSQL.",
      "Deployed and self-hosted the production backend directly on a Raspberry Pi.",
    ],
    sortOrder: 1,
    isVisible: true,
  },
  {
    title: "TruDo – True Donations",
    meta: "Sep 2024 – Mar 2025 | HTML, CSS, JavaScript, React.js",
    iconClass: "bx bx-donate-heart",
    url: null,
    openInNewTab: true,
    bullets: [
      "Built a blockchain-powered donation platform promoting transparency and trust in charitable giving.",
      "Enabled on-chain verification of donations using Ethereum smart contracts to eliminate intermediaries.",
      "Delivered a clean, responsive UI with smooth navigation and wallet connectivity.",
    ],
    sortOrder: 2,
    isVisible: true,
  },
  {
    title: "ShopEase – Location-Based Shopping App",
    meta: "Jan 2024 – Jul 2024 | React.js, Node.js, SQL, Geolocation APIs",
    iconClass: "bx bxl-shopify",
    url: "https://shopease-ruddy.vercel.app/",
    openInNewTab: true,
    bullets: [
      "Designed responsive layouts and integrated the Google Maps API for real-time store data.",
      "Reduced page load time by 40% through optimized queries and caching.",
      "Improved SEO ranking through meta tag optimization and schema integration.",
    ],
    sortOrder: 3,
    isVisible: true,
  },
  {
    title: "Local AI Agent Coding Environment",
    meta: "Qwen2.5-Coder 7B, Hermes Agent, Docker, Linux",
    iconClass: "bx bx-bot",
    url: null,
    openInNewTab: true,
    bullets: [
      "Deployed a local Qwen2.5-Coder 7B parameter LLM interfaced with Hermes Agent for assisted coding tasks.",
      "Containerized model and agent services across isolated Docker containers for a private, reproducible setup.",
    ],
    sortOrder: 4,
    isVisible: true,
  },
  {
    title: "Publication – ICRCET",
    meta: "Mar 2025",
    iconClass: "bx bx-book-open",
    url: null,
    openInNewTab: true,
    bullets: [
      "Decentralized Crowdfunding Using NFTs and Blockchain to Enhance Security and Trust.",
    ],
    sortOrder: 5,
    isVisible: true,
  },
  {
    title: "Leadership & Hackathons",
    meta: "W3Forge | GDSC | HackAthena'25",
    iconClass: "bx bx-trophy",
    url: null,
    openInNewTab: true,
    bullets: [
      "Organized 5 blockchain development events with 150+ attendees as W3Forge Lead.",
      "Directed a 10-member GDSC team delivering workshops for 100+ participants.",
      "Led HackAthena'25 (100+ participants) as Joint Convenor.",
    ],
    sortOrder: 6,
    isVisible: true,
  },
];

async function seedTableIfEmpty(table, name, rows) {
  const [{ value }] = await db.select({ value: count() }).from(table);
  if (Number(value) === 0) {
    await db.insert(table).values(rows);
    console.log(`[seed] Inserted ${rows.length} rows into ${name}`);
  } else {
    console.log(`[seed] Skipped ${name} (already has ${value} rows)`);
  }
}

async function seed() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL must be set before running seed.");
  }

  await db
    .insert(siteProfile)
    .values(seedProfile)
    .onConflictDoNothing({ target: siteProfile.id });
  console.log("[seed] Ensured site_profile row exists");

  await seedTableIfEmpty(aboutInfoItems, "about_info_items", seedAboutInfo);
  await seedTableIfEmpty(socialLinks, "social_links", seedSocialLinks);
  await seedTableIfEmpty(counters, "counters", seedCounters);
  await seedTableIfEmpty(skillBars, "skill_bars", seedSkillBars);
  await seedTableIfEmpty(skillGroups, "skill_groups", seedSkillGroups);
  await seedTableIfEmpty(techFocusItems, "tech_focus_items", seedTechFocus);
  await seedTableIfEmpty(resumeEntries, "resume_entries", seedResumeEntries);
  await seedTableIfEmpty(projects, "projects", seedProjects);

  console.log("[seed] Done!");
}

seed()
  .catch((err) => {
    console.error("[seed] Failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
