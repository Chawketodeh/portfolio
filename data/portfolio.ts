export const siteUrl = "https://portfolio-delta-flax-19.vercel.app";

export const profile = {
  name: "Chawket Odeh",
  initials: "CO",
  title: "Junior Full-Stack Software Engineer",
  location: "Sousse, Tunisia",
  email: "chawketodeh@gmail.com",
  emailHref:
    "https://mail.google.com/mail/?view=cm&fs=1&to=chawketodeh@gmail.com",
  phone: "+216 21 787 859",
  phoneHref: "tel:+21621787859",
  whatsapp: "https://wa.me/21621787859",
  github: "https://github.com/Chawketodeh",
  linkedin: "https://www.linkedin.com/in/chawket-odeh-14373a275/",
  instagram: "https://www.instagram.com/chawketodeh/?hl=en",
  resume: "/Chawket-Odeh-Resume.pdf",
  availability:
    "Open to junior software engineering, full-stack development and web development opportunities.",
} as const;

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    role: "Software Development Intern",
    company: "Vision Age VFX",
    location: "Sousse, Tunisia",
    period: "2026-02-15 TO  2026-06-15",
    description: [
      "Contributed to VFX-SEAL, a full-stack vendor evaluation and marketplace platform with audit workflows, intelligent search, messaging, user management and Odoo ERP integration.",
      "Developed and improved features with React, Next.js, Node.js, Express.js, MySQL, REST APIs and Odoo synchronization workflows.",
      "Migrated the database from MongoDB to MySQL and deployed the platform to o2switch shared hosting within a limited timeframe.",
      "Supported automated deployment through GitHub Actions.",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "MySQL",
      "Odoo",
      "GitHub Actions",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Axia Solution",
    location: "Sousse, Tunisia",
    period: "Summer 2025",
    description: [
      "Developed features for Eventy, an event management and booking platform with authentication, user management and an administration dashboard.",
      "Improved frontend usability, supported backend integration and fixed application issues.",
      "Collaborated in an agile development environment.",
    ],
    technologies: ["Next.js", "TypeScript", "MongoDB", "Clerk"],
  },
];

export interface Project {
  slug: string;
  name: string;
  year: string;
  category: string;
  description: string;
  technologies: string[];
  contributions: string[];
  repository?: string;
  liveDemo?: string;
  image?: string;
  accent: "cyan" | "violet" | "gold" | "blue" | "mint";
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "vfx-seal",
    name: "VFX-SEAL",
    year: "2026",
    category: "Full-Stack Platform / Graduation Project",
    description:
      "A vendor evaluation and marketplace platform for VFX studios, combining audit workflows, intelligent vendor search, user management, messaging and Odoo ERP integration.",
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
      "REST API",
      "Odoo",
      "GitHub Actions",
      "JWT",
    ],
    contributions: [
      "Developed full-stack functionality and responsive admin workflows",
      "Implemented vendor management and audit workflows",
      "Integrated Odoo data synchronization",
      "Migrated the data layer from MongoDB to MySQL",
      "Supported o2switch deployment and GitHub Actions automation",
    ],
    repository: "https://github.com/medalighrab/VFX-SEAL",
    accent: "cyan",
    featured: true,
  },
  {
    slug: "eventy",
    name: "Eventy",
    year: "2025",
    category: "Event Management Platform",
    description:
      "An event management and booking platform with authentication, event creation, user management and an administration dashboard.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Clerk",
      "Stripe",
      "Uploadthing",
      "MongoDB",
    ],
    image: "/img/eventy.png",
    contributions: [
      "Built event discovery, creation and booking interfaces",
      "Developed authentication and administration workflows",
      "Improved usability and resolved application issues",
    ],
    repository: "https://github.com/Chawketodeh/eventy-events-platform-",
    accent: "violet",
  },
  {
    slug: "darhub",
    name: "DarHub",
    year: "2025",
    category: "MERN Real Estate Platform",
    description:
      "A responsive real estate platform with property listing CRUD, authentication, image uploads and advanced search filters.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
    ],
    image: "/img/DarHub.png",
    contributions: [
      "Built property listing and account workflows",
      "Implemented image uploads and advanced search filters",
      "Created responsive interfaces across screen sizes",
    ],
    accent: "blue",
  },
  {
    slug: "e-learning",
    name: "E-Learning Platform",
    year: "2024",
    category: "Learning Management System",
    description:
      "A learning platform with course management, quizzes, progress tracking and user management.",
    technologies: [],
    image: "/img/e-learning.png",
    contributions: [
      "Developed course and user management flows",
      "Implemented quizzes and learning progress tracking",
      "Structured responsive learner-facing pages",
    ],
    accent: "mint",
  },
  {
    slug: "shopme",
    name: "ShopMe",
    year: "2023",
    category: "E-commerce Website",
    description:
      "A PHP-based e-commerce application with product management, shopping cart functionality, authentication and responsive pages.",
    technologies: ["PHP", "MySQL", "JavaScript", "CSS"],
    image: "/img/shopme.png",
    contributions: [
      "Created product catalog and management workflows",
      "Implemented shopping cart and authentication features",
      "Built responsive storefront pages",
    ],
    accent: "gold",
  },
];

export interface SkillCategory {
  name: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    description: "Core programming and data languages",
    skills: [
      "JavaScript",
      "TypeScript",
      "SQL",
      "PL/SQL",
      "PHP",
      "Basic familiarity with Java, Dart and Swift",
    ],
  },
  {
    name: "Frontend",
    description: "Accessible, responsive user interfaces",
    skills: [
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive UI",
    ],
  },
  {
    name: "Backend",
    description: "APIs, security and application services",
    skills: [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "REST APIs",
      "JWT Authentication",
    ],
  },
  {
    name: "Architecture Patterns",
    description: "Patterns for clean, maintainable and scalable applications",
    skills: ["MVC", "MVVM", "Microservices"],
  },
  {
    name: "Databases",
    description: "Relational and document data workflows",
    skills: ["MySQL", "MariaDB", "MongoDB", "PostgreSQL", "Sequelize", "Mongoose"],
  },
  {
    name: "ERP, CRM & Analytics",
    description: "Business systems, operational workflows and reporting.",
    skills: ["Odoo ERP", "Power BI"],
  },
  {
    name: "Tools & Platforms",
    description: "Delivery, integration and design tooling",
    skills: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Docker - Basic",
      "CI/CD",
      "Postman",
      "VS Code",
      "IntelliJ IDEA",
      "Figma",
      "Canva",
    ],
  },
];

export const education = [
  {
    qualification: "Software Engineering Degree",
    school: "EPI Digital School",
    period: "2023-2026",
    status: "Completed",
  },
  {
    qualification: "Preparatory ICT Cycle",
    school: "EPI",
    period: "2021-2023",
    status: "Completed",
  },
  {
    qualification: "Technological Baccalaureate",
    school: "",
    period: "2021",
    status: "Completed",
  },
] as const;

export const certifications = [
  { name: "AWS Academy Cloud Foundations", issuer: "AWS Academy" },
  { name: "CCNA 1", issuer: "Cisco Networking Academy" },
  { name: "CCNA 2", issuer: "Cisco Networking Academy" },
  { name: "Introduction to Web Development", issuer: "GoMyCode" },
] as const;

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Advanced" },
  { name: "French", level: "Intermediate" },
] as const;

export const softSkills = [
  "Communication",
  "Problem Solving",
  "Teamwork",
  "Adaptability",
  "Time Management",
  "Creativity",
] as const;

export const aboutHighlights = [
  "Responsive web applications",
  "REST API development",
  "Database integration",
  "Production deployment",
  "ERP integration",
  "CI/CD workflows",
] as const;
