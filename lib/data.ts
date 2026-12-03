export const site = {
  name: "Muhammad Altaf",
  role: "Full Stack Developer",
  email: "akaltaf610@gmail.com",
  phone: "+92 347 1691530",
  location: "Lahore, Pakistan",
  github: "https://github.com/altaf-coder",
  linkedin: "https://www.linkedin.com/in/muhammad-altaf-35850738a",
  resume: "/Muhammad_Altaf_Resume.pdf",
  photo: "/altaf.png",
  valueProp:
    "I build production-ready SaaS, e-commerce and AI products with Next.js, TypeScript and PostgreSQL.",
};

export const proofStats = [
  { label: "Years experience", value: "2 years" },
  { label: "Shipped projects", value: "10+" },
  { label: "Focus areas", value: "SaaS · E-commerce · AI" },
];

export type Project = {
  title: string;
  outcome: string;
  image: string;
  tech: string[];
  live?: string;
  code?: string;
  featured?: boolean;
};

export const featuredProjects: Project[] = [
  {
    title: "Martivo",
    outcome:
      "Multi-tenant e-commerce platform with store creation, CRM, offline POS, JazzCash/Easypaisa, and WhatsApp/email notifications.",
    image: "/projects/martivo.jpg",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    live: "https://martivo.online/",
    featured: true,
  },
  {
    title: "TradeNova",
    outcome:
      "AI trading platform with live Binance data, AI analysis, automated demo trading, sentiment, and order flow.",
    image: "/projects/tradenova.jpg",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets"],
    live: "https://altaf.futuredevsolutions.com/",
    featured: true,
  },
  {
    title: "PakPrep",
    outcome:
      "Exam notes marketplace with free previews, secure checkout, and instant unlock after purchase.",
    image: "/projects/pakprep.jpg",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    live: "https://pakprep.online/",
    featured: true,
  },
  {
    title: "Humrahi",
    outcome:
      "Matrimonial platform with OTP authentication, real-time messaging, and subscription matching.",
    image: "/projects/humrahi.jpg",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    live: "https://humrahi.net/",
    featured: true,
  },
  {
    title: "Posty AI",
    outcome:
      "AI social content generator and scheduler for LinkedIn/Facebook with Stripe billing.",
    image: "/projects/posty-ai.jpg",
    tech: ["Next.js", "TypeScript", "Prisma", "Stripe"],
    featured: true,
  },
];

export const moreWork: Project[] = [
  {
    title: "Salon POS System",
    outcome:
      "Salon management ecosystem with booking, payroll, payments, and staff/customer mobile apps.",
    image: "/projects/salon-pos.jpg",
    tech: ["Next.js", "React Native", "Firebase", "Stripe"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: ["Next.js", "React.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Socket.IO"],
  },
  {
    title: "Database",
    items: ["PostgreSQL", "MongoDB", "Prisma ORM"],
  },
  {
    title: "DevOps & Tools",
    items: ["Git", "CI/CD", "Firebase", "Stripe", "React Native"],
  },
];

export const experience = [
  {
    title: "Full Stack Developer",
    company: "Future Dev Solutions",
    period: "Dec 2024 – Present",
    bullets: [
      "Shipped full-stack SaaS and product features from design through production.",
      "Integrated Stripe, Socket.IO, Firebase notifications, and secure auth flows.",
      "Improved reliability with CI/CD pipelines and PostgreSQL/Prisma optimization.",
    ],
  },
  {
    title: "Freelance Full Stack Developer",
    company: "Independent",
    period: "2025 – Present",
    bullets: [
      "Delivering client products across e-commerce, marketplaces, and AI tools.",
      "Owning end-to-end delivery: UI, APIs, database design, and deployment.",
    ],
  },
];
