import type { ReactNode } from "react";
import {
  FaGraduationCap,
  FaBookOpen,
  FaSchool,
  FaBriefcase,
  FaWordpress,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiPrisma,
  SiTailwindcss,
  SiJavascript,
  SiBootstrap,
  SiTypescript,
  SiElementor,
  SiWoocommerce,
  SiShopify,
} from "react-icons/si";
import { TbBulb, TbUsers, TbBrain, TbEyeCheck, TbHeartHandshake } from "react-icons/tb";
import { clientConfig } from "@/lib/config";

export type Project = {
  name: string;
  category: string;
  link: string;
  image: string;
  description: string;
  tools: string;
  highlight?: string;
};

export type TimelineEntry = {
  id: number;
  icon: ReactNode;
  institution: string;
  degree: string;
  year: string;
  grade: string;
  projects?: string[];
  subjects?: string[];
  description?: string;
};

export type TechnicalSkill = {
  name: string;
  icon: ReactNode;
  proof: string;
};

export type SoftSkill = {
  name: string;
  icon: ReactNode;
  description: string;
};

export const PROJECTS: Project[] = [
  {
    name: "YS LEADGEN",
    category: "SaaS Marketing Website",
    link: "https://ysleadgen.com/",
    image: "/ys-leadgen.webp",
    description:
      "Lead-generation SaaS marketing site built end-to-end with Elementor, custom single-post templates, Gutenberg block patterns for fast editorial publishing, modular shortcodes, and Core Web Vitals optimizations.",
    tools: "WordPress, Elementor, Gutenberg, Shortcodes",
    highlight: "Built reusable Gutenberg block patterns & custom shortcodes to speed up blog publishing.",
  },
  {
    name: "YS DESK",
    category: "Support Platform Website",
    link: "https://ysdesk.com/",
    image: "/ys-desk.webp",
    description:
      "Customer support platform website engineered with responsive Elementor layouts, reusable Gutenberg blog patterns, custom PHP shortcodes for dynamic sections, and front-end asset tuning for faster page loads.",
    tools: "WordPress, Elementor, Gutenberg, Shortcodes",
    highlight: "Unified custom single-post layouts and trimmed heavy front-end assets across landing pages.",
  },
  {
    name: "CHENDUR DIGITALS",
    category: "Digital Agency Website",
    link: "https://chendurdigital.com/",
    image: "/chendur-digitals.webp",
    description:
      "A professional client WordPress website built and launched from scratch. Integrated Elementor for page construction, Lenis scroll library for buttery-smooth scrolling, configured Google API for secure SMTP email setup, and implemented custom shortcodes for modular functionality.",
    tools: "WordPress, Elementor, Lenis Scroll, Google SMTP API, Shortcodes",
    highlight: "Paired Lenis smooth scrolling with secure Google API SMTP delivery for reliable lead forms.",
  },
  {
    name: "YS ACADEMY",
    category: "EdTech Course Portal",
    link: "https://courses.ysinnovations.com/",
    image: "/ys-academy.webp",
    description:
      "Redeveloped and modernized an existing course website with a high-end visual design. Coded custom design solutions, created lightweight, highly optimized course pages featuring interactive brochure downloads, and deployed custom shortcodes for dynamic content displays.",
    tools: "WordPress, CSS3, Custom PHP, Shortcodes, Optimization",
    highlight: "Replaced bloated legacy layouts with lightweight custom CSS3 templates and brochure flows.",
  },
  {
    name: "VINMAGAL",
    category: "Shopify E-Commerce Store",
    link: "https://vinmagal.com/",
    image: "/vinmagal.webp",
    description:
      "A collaborative Shopify e-commerce project. Managed the full product catalog upload, structured header/footer styling layouts, optimized homepage graphics, and implemented customized template designs.",
    tools: "Shopify, Liquid, E-Commerce, UI Customization",
    highlight: "Customized Liquid templates, navigation hierarchy, and optimized storefront imagery.",
  },
];

export const experienceData: TimelineEntry[] = [
  {
    id: 0,
    icon: <FaBriefcase className="text-xl sm:text-3xl" />,
    institution: clientConfig.currentCompany,
    degree: clientConfig.currentRole,
    year: `${clientConfig.workExperience} · Full-Time`,
    grade: clientConfig.isWorking ? "Active" : "Completed",
    projects: [
      "Promoted to Full-Time in the same role after completing the 6-month internship",
      "Developing responsive, modern full-stack web applications with Next.js, TypeScript, Prisma & SQL",
      "Building e-commerce and CMS portals with WordPress, WooCommerce, & Shopify",
      "Delivering high-converting landing pages and end-to-end production deployments",
    ],
  },
  {
    id: 1,
    icon: <FaBriefcase className="text-xl sm:text-3xl" />,
    institution: clientConfig.currentCompany,
    degree: "Full Stack Intern",
    year: "Jan 2026 - Jun 2026 · 6 mos",
    grade: "Completed",
    projects: [
      "Completed a 6-month internship transitioning directly into a full-time position",
      "Built client WordPress, Elementor, and Shopify storefronts from scratch",
      "Implemented custom PHP shortcodes, Gutenberg block patterns, and Lenis smooth scrolling",
      "Structured type-safe interactive UI components with React and TypeScript",
    ],
  },
];

export const educationData: TimelineEntry[] = [
  {
    id: 1,
    icon: <FaGraduationCap className="text-xl sm:text-3xl" />,
    institution: "Karpagam Academy of Higher Education",
    degree: "MSc Computer Science",
    year: "2023 - 2025",
    grade: "72%",
    projects: [
      "Electronic Invoice System - Final Year Project",
      "AI-Based Credit Card Fraud Detection (Research Journal)",
    ],
  },
  {
    id: 2,
    icon: <FaBookOpen className="text-xl sm:text-3xl" />,
    institution: "PTA Government Arts and Science College",
    degree: "BSc Computer Science",
    year: "2020 - 2023",
    grade: "71%",
    projects: [
      "Home Services Booking Website - Final Year Project",
      "Thyroid Detection Using Machine Learning - Group Project",
    ],
  },
  {
    id: 3,
    icon: <FaSchool className="text-xl sm:text-3xl" />,
    institution: "Veveaham Boys Hr Sec School",
    degree: "Higher Secondary (12th)",
    year: "2019 - 2020",
    grade: "65%",
    subjects: ["Computer Science", "Mathematics", "Physics", "Chemistry"],
    description: "Computer Science with Mathematics Stream",
  },
  {
    id: 4,
    icon: <FaSchool className="text-xl sm:text-3xl" />,
    institution: "NCP Municipal Boys Hr Sec School",
    degree: "Secondary School (10th)",
    year: "2017 - 2018",
    grade: "76%",
    description: "State Board with focus on Mathematics and Science",
  },
];

export const technicalSkills: TechnicalSkill[] = [
  {
    name: "HTML5",
    icon: <FaHtml5 className="text-5xl text-orange-500" />,
    proof: "Semantic markup across all production sites",
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt className="text-5xl text-blue-500" />,
    proof: "Custom layouts & animations on YS Academy",
  },
  {
    name: "JavaScript",
    icon: <SiJavascript className="text-5xl text-yellow-500" />,
    proof: "Lenis scroll & interactive UI flows",
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs className="text-5xl text-current" />,
    proof: "App Router, SSR & performance-focused full-stack apps",
  },
  {
    name: "Prisma",
    icon: <SiPrisma className="text-5xl text-teal-600 dark:text-teal-400" />,
    proof: "Type-safe ORM schemas, migrations & relational queries",
  },
  {
    name: "SQL",
    icon: <FaDatabase className="text-5xl text-sky-600 dark:text-sky-400" />,
    proof: "Relational database modeling, joins & query design",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript className="text-5xl text-blue-600" />,
    proof: "Type-safe Next.js & React apps at YS Innovation",
  },
  {
    name: "React",
    icon: <FaReact className="text-5xl text-cyan-500" />,
    proof: "Component architecture & interactive web apps",
  },
  {
    name: "Tailwind",
    icon: <SiTailwindcss className="text-5xl text-blue-400" />,
    proof: "Responsive UI systems & dark/light theming",
  },
  {
    name: "WordPress",
    icon: <FaWordpress className="text-5xl text-blue-700" />,
    proof: "YS LeadGen, YS Desk, Chendur Digitals & YS Academy",
  },
  {
    name: "Elementor",
    icon: <SiElementor className="text-5xl text-red-500" />,
    proof: "Production landing pages & custom post templates",
  },
  {
    name: "WooCommerce",
    icon: <SiWoocommerce className="text-5xl text-purple-600" />,
    proof: "E-commerce storefronts & checkout workflows",
  },
  {
    name: "Shopify",
    icon: <SiShopify className="text-5xl text-green-600" />,
    proof: "Vinmagal storefront, Liquid templates & catalog",
  },
  {
    name: "Bootstrap",
    icon: <SiBootstrap className="text-5xl text-purple-500" />,
    proof: "Rapid responsive grids & client UI prototypes",
  },
  {
    name: "GitHub",
    icon: <FaGithub className="text-5xl text-gray-800" />,
    proof: "Branch workflows, code reviews & production deploys",
  },
];

export const softSkills: SoftSkill[] = [
  {
    name: "Problem Solving",
    icon: <TbBulb className="text-3xl" />,
    description: "Analytical thinking and creative solutions",
  },
  {
    name: "Active Listening",
    icon: <TbEyeCheck className="text-3xl" />,
    description: "Fully attentive to understand requirements",
  },
  {
    name: "Teamwork",
    icon: <TbUsers className="text-3xl" />,
    description: "Collaborative approach to achieve goals",
  },
  {
    name: "Proactive Learning",
    icon: <TbBrain className="text-3xl" />,
    description: "Continuously updating skills and knowledge",
  },
  {
    name: "Communication",
    icon: <TbHeartHandshake className="text-3xl" />,
    description: "Clear and effective information sharing",
  },
];
