import {
  Briefcase,
  Code2,
  Cpu,
  Cloud,
  Database,
  Layers,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Jeevitha S",
  roles: ["Software Engineer", "Backend Developer", "AI Engineer"],
  intro:
    "I design and build reliable backend systems and AI-powered applications. Focused on clean architecture, scalable APIs, and pragmatic problem solving.",
  email: "jeevitha.shakthi.05@gmail.com",
  location: "Tamil Nadu, India",
  resumeUrl: "/Jeevitha_SDE_resume.pdf",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const aboutHighlights = [
  "B.Tech in Artificial Intelligence and Data Science",
  "Bannari Amman Institute of Technology",
  "Software Development Intern",
  "Backend Development",
  "AI Applications",
  "Cloud",
  "REST APIs",
  "Problem Solving",
];

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  points: string[];
}

export const experiences: ExperienceItem[] = [
  {
    company: "Rampex",
    role: "Software Development Intern",
    duration: "2024 — 2025",
    points: [
      "Designed and shipped REST APIs serving internal tools with Node.js and Express.",
      "Built data pipelines integrating ML models into production workflows.",
      "Improved API response times by 30% through query optimization and caching.",
      "Collaborated with cross-functional teams using Git and agile practices.",
      "Implemented secure JWT authentication and role-based access control.",
    ],
  },
];

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Java", "Python", "JavaScript", "C"],
  },
  {
    title: "Frontend",
    icon: Layers,
    skills: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Briefcase,
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "MongoDB"],
  },
  {
    title: "Cloud",
    icon: Cloud,
    skills: ["AWS", "Docker"],
  },
  {
    title: "AI",
    icon: Cpu,
    skills: ["Machine Learning", "NLP", "DistilBERT"],
  },
  {
    title: "Core CS",
    icon: Code2,
    skills: ["DSA", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

export interface Project {
  name: string;
  tagline: string;
  description: string;
  features: string[];
  tech: string[];
  architecture: string;
  challenges: string;
  github: string;
}

export const projects: Project[] = [
  {
    name: "Innovation Tracking System",
    tagline: "Full-stack innovation management",
    description:
      "A full-stack innovation management system with role-based workflows, real-time updates, and secure JWT authentication.",
    features: [
      "Role-based workflow management",
      "Real-time status updates",
      "Secure JWT authentication",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "JWT", "Express"],
    architecture:
      "React frontend with Node.js/Express API layer; PostgreSQL persistence with role-based access control and JWT-secured sessions.",
    challenges:
      "Designing a flexible role-based workflow engine that enforces permissions while keeping real-time updates consistent across clients.",
    github: "https://github.com/JEEVITHA2855",
  },
  {
    name: "KMRL Document Workflow",
    tagline: "Enterprise document pipeline",
    description:
      "A document workflow system for KMRL that automates intake, classification, approval routing, and archival with audit trails.",
    features: [
      "Automated document classification",
      "Configurable approval routing",
      "Full audit trail & versioning",
    ],
    tech: ["Java", "Spring Boot", "MySQL", "REST API"],
    architecture:
      "Layered Spring Boot service with role-based routing engine and MySQL persistence; REST contracts for integration.",
    challenges:
      "Designing a flexible routing engine that adapts to changing org hierarchies without code changes.",
    github: "https://github.com/JEEVITHA2855",
  },
  {
    name: "Document Intelligence System",
    tagline: "NLP-powered document understanding",
    description:
      "An AI system that extracts entities, classifies documents, and generates summaries using transformer-based NLP models.",
    features: [
      "Entity extraction & classification",
      "Abstractive summarization",
      "Batch processing API",
    ],
    tech: ["Python", "DistilBERT", "FastAPI", "Docker", "AWS"],
    architecture:
      "FastAPI service wrapping fine-tuned DistilBERT; Dockerized and deployed on AWS with async batch queue.",
    challenges:
      "Balancing inference latency with model accuracy on long-form documents.",
    github: "https://github.com/JEEVITHA2855",
  },
  {
    name: "FinSense",
    tagline: "Personal finance intelligence",
    description:
      "A finance dashboard that aggregates transactions, categorizes spending, and surfaces insights with predictive budgeting.",
    features: [
      "Transaction aggregation",
      "Auto categorization",
      "Predictive budget forecasting",
    ],
    tech: ["Next.js", "Node.js", "MongoDB", "Python"],
    architecture:
      "Next.js frontend with Node.js API gateway; Python ML microservice for categorization and forecasting.",
    challenges:
      "Building a categorization model robust to inconsistent merchant naming across banks.",
    github: "https://github.com/JEEVITHA2855",
  },
];

export interface Achievement {
  title: string;
  subtitle: string;
  label: string;
}

export const achievements: Achievement[] = [
  { title: "Code Cubicle Hackathon", subtitle: "First place", label: "Winner" },
  { title: "Smart India Hackathon", subtitle: "National finalist", label: "Finalist" },
  {
    title: "Google Gemini Student Ambassador",
    subtitle: "Selected ambassador program",
    label: "Ambassador",
  },
];

export interface Certification {
  title: string;
  issuer: string;
}

export const certifications: Certification[] = [
  { title: "Oracle AI Foundations", issuer: "Oracle" },
  { title: "Python Programming", issuer: "Python Institute" },
  { title: "Git Essentials", issuer: "Git" },
  { title: "Azure Monitoring", issuer: "Microsoft Azure" },
];

export interface CodingProfile {
  name: string;
  href: string;
  handle: string;
  icon: "github" | "linkedin" | "leetcode" | "hackerrank";
}

export const codingProfiles: CodingProfile[] = [
  { name: "GitHub", href: "https://github.com/JEEVITHA2855", handle: "@JEEVITHA2855", icon: "github" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/jeevitha2805/", handle: "in/jeevitha2805", icon: "linkedin" },
  { name: "LeetCode", href: "https://leetcode.com/jeevitha2805", handle: "@jeevitha2805", icon: "leetcode" },
  { name: "HackerRank", href: "https://hackerrank.com/jeevitha2805", handle: "@jeevitha2805", icon: "hackerrank" },
];
