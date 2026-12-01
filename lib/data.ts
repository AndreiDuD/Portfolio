import blogImg from "@/public/blog.png";
import hivetechImg from "@/public/hivetech.png";

export const links = [
  { name: "Home", hash: "#home" },
  { name: "About", hash: "#about" },
  { name: "Projects", hash: "#projects" },
  { name: "Skills", hash: "#skills" },
  { name: "Experience", hash: "#experience" },
  { name: "Contact", hash: "#contact" },
] as const;

export const contact = {
  email: "andrei.dev.email@gmail.com",
  linkedin: "https://linkedin.com/in/andrei-dud",
  github: "https://github.com/AndreiDuD",
} as const;

export const experiencesData = [
  {
    title: "IS Auditor",
    location: "Bucharest, RO",
    date: "2022 – now",
    description:
      "I assess the IT infrastructure and security systems of client organisations. Through audits, risk assessments and compliance checks I find vulnerabilities and weak controls, then recommend how to fix them so their data stays protected.",
  },
  {
    title: "Business Intelligence Specialist",
    location: "Bucharest, RO",
    date: "2022 – 2023",
    description:
      "Worked across web development and data analysis. I designed and built a promotional website for business intelligence products with React and Vue, hosted on Azure Functions, Azure Web App and Azure Storage.",
  },
  {
    title: "Computer Science, Middlesex University",
    location: "Middlesex, UK",
    date: "2018 – 2021",
    description:
      "Three years studying Computer Science, after which I started my career in tech.",
  },
] as const;

export const projectsData = [
  {
    title: "Hivetech",
    description:
      "Presentation website for a company offering online services to its customers.",
    tags: ["React", "Vite", "Tailwind CSS", "Auth0", "Three.js"],
    imageUrl: hivetechImg,
    projectLink: "https://hivetech-sample.vercel.app/",
  },
  {
    title: "Blog",
    description: "A blog where I write up the things I've learned along the way.",
    tags: ["Hugo", "Go", "HTML", "CSS", "JavaScript"],
    imageUrl: blogImg,
    // shortcut: no public URL yet, add it here and the card links automatically
    projectLink: null,
  },
] as const;

export const skillsData = [
  { group: "Languages", items: ["HTML", "CSS", "JavaScript", "TypeScript", "Python"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "daisyUI", "Framer Motion"] },
  { group: "Backend and data", items: ["Node.js", "Express", "Prisma", "MongoDB"] },
  { group: "Tools", items: ["Git"] },
] as const;
