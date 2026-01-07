import type { ResumeData } from "../types/resume";
import { v4 as uuidv4 } from "uuid";

export const defaultResumeData: ResumeData = {
  heading: {
    name: "John Doe",
    title: "Software Engineer",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/johndoe",
    github: "github.com/johndoe",
    website: "johndoe.dev",
  },
  summary:
    "Passionate software engineer with 5+ years of experience building scalable web applications...",
  experience: [
    {
      id: uuidv4(),
      company: "Tech Corp",
      position: "Senior Frontend Developer",
      location: "Remote",
      startDate: "2023-01",
      endDate: "Present",
      current: true,
      description: [
        "Led migration from Create React App to Vite + Tailwind",
        "Improved performance by 40% using modern tooling",
      ],
    },
  ],
  education: [
    {
      id: uuidv4(),
      school: "University of Example",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2018-09",
      endDate: "2022-05",
      current: false,
      gpa: "3.8",
      description: [
        "Relevant coursework: Data Structures, Algorithms, Web Development",
        "Dean's List all semesters",
      ],
    },
  ],
  skills: [
    { id: uuidv4(), name: "React", level: 5 },
    { id: uuidv4(), name: "TypeScript", level: 4 },
    { id: uuidv4(), name: "Tailwind CSS", level: 5 },
    { id: uuidv4(), name: "Node.js", level: 3 },
    { id: uuidv4(), name: "Git", level: 4 },
  ],
  projects: [
    {
      id: uuidv4(),
      name: "Nova Resume Builder",
      description: "Modern resume builder with live preview and JSON export",
      technologies: [
        "React",
        "Vite",
        "Tailwind CSS",
        "DaisyUI",
        "Zustand",
        "dnd-kit",
      ],
      link: "https://github.com/yourusername/nova",
      startDate: "2025-01",
      endDate: "",
      current: true,
      highlights: [
        "Real-time preview with split-screen layout",
        "Drag-and-drop section reordering",
        "Export to JSON and future PDF support",
      ],
    },
  ],
  customSections: [
    {
      id: uuidv4(),
      title: "Certifications",
      items: [
        "AWS Certified Solutions Architect – Associate (2024)",
        "Google Cloud Professional Data Engineer (2023)",
      ],
    },
  ],
  sectionOrder: [
    "heading",
    "summary",
    "experience",
    "education",
    "projects",
    "skills",
    "customSections",
  ],
  hiddenSections: [],
  template: "classic", // Add default
  accentColor: "#002E58", // Add default
};
