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
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiJavascript,
  SiBootstrap,
  SiTypescript,
  SiElementor,
  SiWoocommerce,
  SiShopify,
} from "react-icons/si";
import { TbBulb, TbUsers, TbBrain, TbEyeCheck, TbHeartHandshake } from "react-icons/tb";

export type Project = {
  name: string;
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
  color: string;
};

export type TechnicalSkill = {
  name: string;
  icon: ReactNode;
  level: number;
  proof: string;
  color: string;
  bg: string;
  text: string;
};

export type SoftSkill = {
  name: string;
  icon: ReactNode;
  description: string;
};

export const PROJECTS: Project[] = [
  {
    name: "YS LEADGEN",
    link: "https://ysleadgen.com/",
    image: "/ys-leadgen.webp",
    description:
      "Lead-generation SaaS marketing site built end-to-end with Elementor, custom single-post templates, Gutenberg block patterns for fast editorial publishing, modular shortcodes, and Core Web Vitals optimizations.",
    tools: "WordPress, Elementor, Gutenberg, Shortcodes",
    highlight: "Built reusable Gutenberg block patterns & custom shortcodes to speed up blog publishing.",
  },
  {
    name: "YS DESK",
    link: "https://ysdesk.com/",
    image: "/ys-desk.webp",
    description:
      "Customer support platform website engineered with responsive Elementor layouts, reusable Gutenberg blog patterns, custom PHP shortcodes for dynamic sections, and front-end asset tuning for faster page loads.",
    tools: "WordPress, Elementor, Gutenberg, Shortcodes",
    highlight: "Unified custom single-post layouts and trimmed heavy front-end assets across landing pages.",
  },
  {
    name: "CHENDUR DIGITALS",
    link: "https://chendurdigital.com/",
    image: "/chendur-digitals.webp",
    description:
      "A professional client WordPress website built and launched from scratch. Integrated Elementor for page construction, Lenis scroll library for buttery-smooth scrolling, configured Google API for secure SMTP email setup, and implemented custom shortcodes for modular functionality.",
    tools: "WordPress, Elementor, Lenis Scroll, Google SMTP API, Shortcodes",
    highlight: "Paired Lenis smooth scrolling with secure Google API SMTP delivery for reliable lead forms.",
  },
  {
    name: "YS ACADEMY",
    link: "https://courses.ysinnovations.com/",
    image: "/ys-academy.webp",
    description:
      "Redeveloped and modernized an existing course website with a high-end visual design. Coded custom design solutions, created lightweight, highly optimized course pages featuring interactive brochure downloads, and deployed custom shortcodes for dynamic content displays.",
    tools: "WordPress, CSS3, Custom PHP, Shortcodes, Optimization",
    highlight: "Replaced bloated legacy layouts with lightweight custom CSS3 templates and brochure flows.",
  },
  {
    name: "VINMAGAL",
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
    institution: "YS Innovation, Coimbatore",
    degree: "Full Stack Intern",
    year: "2026 Jan - Present",
    grade: "Active",
    projects: [
      "Developing responsive, modern full-stack web applications",
      "Building e-commerce and CMS portals with WordPress, WooCommerce, & Shopify",
      "Structuring type-safe scalable logic with TypeScript & React",
      "Designing high-converting landing pages using Elementor builder",
    ],
    color: "from-blue-600 to-blue-800",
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
    color: "from-blue-500 to-blue-600",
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
    color: "from-blue-400 to-blue-500",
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
    color: "from-blue-300 to-blue-400",
  },
  {
    id: 4,
    icon: <FaSchool className="text-xl sm:text-3xl" />,
    institution: "NCP Municipal Boys Hr Sec School",
    degree: "Secondary School (10th)",
    year: "2017 - 2018",
    grade: "76%",
    description: "State Board with focus on Mathematics and Science",
    color: "from-blue-200 to-blue-300",
  },
];

export const technicalSkills: TechnicalSkill[] = [
  {
    name: "HTML5",
    icon: <FaHtml5 className="text-5xl text-orange-500" />,
    level: 90,
    proof: "Semantic markup across all production sites",
    color: "from-orange-500 to-orange-600",
    bg: "bg-orange-100",
    text: "text-orange-600",
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt className="text-5xl text-blue-500" />,
    level: 85,
    proof: "Custom layouts & animations on YS Academy",
    color: "from-blue-500 to-blue-600",
    bg: "bg-blue-100",
    text: "text-blue-600",
  },
  {
    name: "JavaScript",
    icon: <SiJavascript className="text-5xl text-yellow-500" />,
    level: 80,
    proof: "Lenis scroll & interactive UI flows",
    color: "from-yellow-500 to-yellow-600",
    bg: "bg-yellow-100",
    text: "text-yellow-600",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript className="text-5xl text-blue-600" />,
    level: 70,
    proof: "Type-safe Next.js & React apps at YS Innovation",
    color: "from-blue-600 to-blue-700",
    bg: "bg-blue-50",
    text: "text-blue-600",
  },
  {
    name: "React",
    icon: <FaReact className="text-5xl text-cyan-500" />,
    level: 65,
    proof: "Component architecture & interactive web apps",
    color: "from-cyan-500 to-cyan-600",
    bg: "bg-cyan-100",
    text: "text-cyan-600",
  },
  {
    name: "Tailwind",
    icon: <SiTailwindcss className="text-5xl text-blue-400" />,
    level: 85,
    proof: "Responsive UI systems & dark/light theming",
    color: "from-blue-400 to-blue-500",
    bg: "bg-blue-50",
    text: "text-blue-500",
  },
  {
    name: "WordPress",
    icon: <FaWordpress className="text-5xl text-blue-700" />,
    level: 80,
    proof: "YS LeadGen, YS Desk, Chendur Digitals & YS Academy",
    color: "from-blue-700 to-blue-800",
    bg: "bg-blue-100",
    text: "text-blue-700",
  },
  {
    name: "Elementor",
    icon: <SiElementor className="text-5xl text-red-500" />,
    level: 85,
    proof: "Production landing pages & custom post templates",
    color: "from-red-500 to-red-600",
    bg: "bg-red-50",
    text: "text-red-600",
  },
  {
    name: "WooCommerce",
    icon: <SiWoocommerce className="text-5xl text-purple-600" />,
    level: 75,
    proof: "E-commerce storefronts & checkout workflows",
    color: "from-purple-600 to-purple-700",
    bg: "bg-purple-50",
    text: "text-purple-600",
  },
  {
    name: "Shopify",
    icon: <SiShopify className="text-5xl text-green-600" />,
    level: 70,
    proof: "Vinmagal storefront, Liquid templates & catalog",
    color: "from-green-600 to-green-700",
    bg: "bg-green-50",
    text: "text-green-600",
  },
  {
    name: "Bootstrap",
    icon: <SiBootstrap className="text-5xl text-purple-500" />,
    level: 80,
    proof: "Rapid responsive grids & client UI prototypes",
    color: "from-purple-500 to-purple-600",
    bg: "bg-purple-100",
    text: "text-purple-600",
  },
  {
    name: "GitHub",
    icon: <FaGithub className="text-5xl text-gray-800" />,
    level: 85,
    proof: "Branch workflows, code reviews & production deploys",
    color: "from-gray-800 to-gray-900",
    bg: "bg-gray-100",
    text: "text-gray-800",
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
