export interface TechDeckSkill {
  name: string;
  icon: string;
}

export interface TechDeckCard {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  accentSoft: string;
  suit: string;
  suitColor: string;
  skills: TechDeckSkill[];
}

export const techDeckCards: TechDeckCard[] = [
  {
    id: "frontend",
    title: "Frontend",
    tagline: "Interfaces that feel fast",
    description:
      "Polished product UI with Next.js, React, TypeScript, and Tailwind.",
    icon: "/icons/react.png",
    accent: "#C2185B",
    accentSoft: "rgba(194, 24, 91, 0.16)",
    suit: "♠",
    suitColor: "#F48FB1",
    skills: [
      { name: "Next.js", icon: "/icons/next_js.png" },
      { name: "React", icon: "/icons/react.png" },
      { name: "TypeScript", icon: "/icons/typescript.png" },
      { name: "JavaScript", icon: "/icons/javascript.png" },
      { name: "Tailwind", icon: "/icons/tailwind_css.png" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    tagline: "APIs & product logic",
    description:
      "REST APIs, auth, subscriptions, and real-time systems with Node and Prisma.",
    icon: "/icons/node_js.png",
    accent: "#0284C7",
    accentSoft: "rgba(2, 132, 199, 0.16)",
    suit: "♣",
    suitColor: "#7DD3FC",
    skills: [
      { name: "Node.js", icon: "/icons/node_js.png" },
      { name: "Express", icon: "/icons/express.png" },
      { name: "Prisma", icon: "/icons/postgresql.png" },
      { name: "Firebase", icon: "/icons/firebase.png" },
    ],
  },
  {
    id: "database",
    title: "Data",
    tagline: "Reliable persistence",
    description:
      "PostgreSQL-first modeling with MongoDB where document flexibility helps.",
    icon: "/icons/postgresql.png",
    accent: "#0EA5E9",
    accentSoft: "rgba(14, 165, 233, 0.16)",
    suit: "♦",
    suitColor: "#BAE6FD",
    skills: [
      { name: "PostgreSQL", icon: "/icons/postgresql.png" },
      { name: "MongoDB", icon: "/icons/mongodb.png" },
      { name: "Prisma", icon: "/icons/postgresql.png" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    tagline: "Apps that ship",
    description:
      "Cross-platform product surfaces with React Native and shared TypeScript logic.",
    icon: "/icons/react.png",
    accent: "#DB2777",
    accentSoft: "rgba(219, 39, 119, 0.16)",
    suit: "♥",
    suitColor: "#F9A8D4",
    skills: [
      { name: "React Native", icon: "/icons/react.png" },
      { name: "TypeScript", icon: "/icons/typescript.png" },
      { name: "Firebase", icon: "/icons/firebase.png" },
      { name: "Git", icon: "/icons/git.png" },
    ],
  },
];
