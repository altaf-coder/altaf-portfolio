import {
  Code2,
  Database,
  Layers,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ShoppingCart,
  LineChart,
  BookOpen,
  Heart,
  Sparkles,
  Smartphone,
  Server,
  Smartphone as MobileIcon,
  Wrench,
  Boxes,
  Workflow,
  Rocket,
} from "lucide-react";

const stats = [
  { label: "Years Experience", value: "2+" },
  { label: "Production Products", value: "6+" },
];

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "akaltaf610@gmail.com",
    href: "mailto:akaltaf610@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+92 347 1691530",
    href: "tel:+923471691530",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Lahore, Pakistan",
    href: "#",
  },
];

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/altaf-coder",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-altaf-35850738a",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:akaltaf610@gmail.com",
  },
];

const projectTypes = [
  "Web Development",
  "Mobile App",
  "Full Stack Solution",
  "SaaS Platform",
  "Consultation",
  "Other",
];

const experiences = [
  {
    title: "Full Stack Developer",
    company: "Future Dev Solutions",
    type: "Full-time",
    icon: "/fds.png",
    location: "Remote / Pakistan",
    duration: "Dec 2024 – December 2026",
    description:
      "Designed and shipped scalable full-stack applications and SaaS platforms using Next.js, React, TypeScript, Node.js, and PostgreSQL — taking features from design through production deployment.",
    achievements: [
      "Architected and delivered scalable full-stack applications and SaaS platforms",
      "Engineered secure authentication systems, REST APIs, admin dashboards, and AI-powered features",
      "Integrated Stripe payments, Socket.IO real-time communication, Firebase notifications, and RBAC",
      "Owned deployment workflows, database optimization, and CI/CD pipelines",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "React Native",
      "Stripe",
    ],
  },
];

const projects = [
  {
    title: "Martivo",
    description:
      "A multi-tenant e-commerce platform with store creation, product management, orders, customer CRM, offline POS, payment integrations and WhatsApp/email notifications.",
    image: "/projects/martivo.jpg",
    type: "E-Commerce SaaS",
    icon: ShoppingCart,
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    features: ["Multi-tenant", "Offline POS", "Payments", "Notifications"],
    github: "",
    demo: "https://martivo.online/",
    featured: true,
  },
  {
    title: "Humrahi",
    description:
      "A matrimonial platform with OTP authentication, real-time messaging, subscriptions and interest matching.",
    image: "/projects/humrahi.jpg",
    type: "Full Stack Platform",
    icon: Heart,
    technologies: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL"],
    features: ["OTP Auth", "Realtime Chat", "Subscriptions", "Matching"],
    github: "",
    demo: "https://humrahi.net/",
    featured: true,
  },
  {
    title: "PakPrep",
    description:
      "An exam preparation marketplace for CSS, PMS, PPSC, FPSC and MCAT with secure checkout and instant content access.",
    image: "/projects/pakprep.jpg",
    type: "Marketplace",
    icon: BookOpen,
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    features: ["Exam Catalog", "Secure Checkout", "Instant Unlock", "Previews"],
    github: "",
    demo: "https://pakprep.online/",
    featured: true,
  },
  {
    title: "TradeNova",
    description:
      "An AI-powered trading analysis platform with live Binance market data, market sentiment, technical analysis and automated demo trading.",
    image: "/projects/tradenova.jpg",
    type: "AI / Fintech",
    icon: LineChart,
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets"],
    features: ["Live Market Data", "AI Analysis", "Demo Trading", "Sentiment"],
    github: "",
    demo: "https://altaf.futuredevsolutions.com/",
    featured: true,
  },
  {
    title: "Posty AI",
    description:
      "An AI-powered social media content generation and scheduling platform for LinkedIn and Facebook with subscription billing.",
    image: "/projects/posty-ai.jpg",
    type: "AI SaaS",
    icon: Sparkles,
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
    features: ["AI Content", "Scheduling", "Stripe Billing", "Auth"],
    github: "",
    demo: "",
  },
  {
    title: "Salon POS System",
    description:
      "A salon management ecosystem with booking, payroll tracking, payment integrations and customer/staff mobile applications.",
    image: "/projects/jtnails.png",
    type: "Web & Mobile",
    icon: Smartphone,
    technologies: ["Next.js", "React Native", "PostgreSQL", "Firebase", "Stripe"],
    features: ["Booking", "Payroll", "Payments", "Push Notifications"],
    github: "",
    demo: "",
  },
];

const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
    items: ["Next.js", "React.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "Express.js", "REST APIs", "Socket.IO"],
  },
  {
    title: "Database",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "Prisma ORM"],
  },
  {
    title: "Mobile",
    icon: MobileIcon,
    items: ["React Native"],
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["Git", "Firebase", "Stripe", "CI/CD"],
  },
];

const valueProps = [
  {
    title: "End-to-end product development",
    description:
      "I take features from idea to production — UI, APIs, data models, and deployment.",
    icon: Layers,
  },
  {
    title: "Scalable application architecture",
    description:
      "Clean structure for multi-tenant SaaS, auth systems, and growing product surfaces.",
    icon: Boxes,
  },
  {
    title: "Clean and maintainable code",
    description:
      "Readable TypeScript, pragmatic patterns, and decisions that stay easy to extend.",
    icon: Code2,
  },
  {
    title: "Problem solving",
    description:
      "I focus on the real product constraint first — then ship the simplest reliable solution.",
    icon: Workflow,
  },
  {
    title: "API development and integration",
    description:
      "REST APIs, third-party services, payments, notifications, and realtime workflows.",
    icon: Server,
  },
  {
    title: "Database design & deployment",
    description:
      "PostgreSQL/Prisma modeling, performance-minded queries, and CI/CD release habits.",
    icon: Rocket,
  },
];

const aboutHighlights = [
  "Production-ready SaaS platforms",
  "Multi-tenant e-commerce systems",
  "AI-powered applications",
  "Authentication and authorization systems",
  "REST API architecture",
  "Payment integrations",
  "Real-time communication",
  "Web and mobile applications",
];

const skillsData = skillGroups.flatMap((group) =>
  group.items.map((name) => ({
    name,
    category: group.title,
    icon:
      name.includes("Next")
        ? "/icons/next_js.png"
        : name.includes("React")
          ? "/icons/react.png"
          : name.includes("TypeScript")
            ? "/icons/typescript.png"
            : name.includes("JavaScript")
              ? "/icons/javascript.png"
              : name.includes("Tailwind")
                ? "/icons/tailwind_css.png"
                : name.includes("Node")
                  ? "/icons/node_js.png"
                  : name.includes("Express")
                    ? "/icons/express.png"
                    : name.includes("PostgreSQL") || name.includes("Prisma")
                      ? "/icons/postgresql.png"
                      : name.includes("Mongo")
                        ? "/icons/mongodb.png"
                        : name.includes("Firebase")
                          ? "/icons/firebase.png"
                          : name.includes("Git")
                            ? "/icons/git.png"
                            : name.includes("CI")
                              ? "/icons/ci_cd.png"
                              : "/icons/javascript.png",
  }))
);

export {
  stats,
  contactInfo,
  socialLinks,
  projectTypes,
  experiences,
  projects,
  skillsData,
  skillGroups,
  valueProps,
  aboutHighlights,
};
