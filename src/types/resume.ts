export type Template = "classic" | "elegant" | "bold" | "minimal" | "executive" | "creativeFlow" | "compactModern" | "academic" | "portfolio";


export interface ResumeData {
  template: "classic" | "elegant" | "bold" | "minimal" | "executive" | "creativeFlow" | "compactModern" | "academic" | "portfolio";
  fontSize?: number
  verticalSpacing?: number
  accentColor: string; // Add this
  heading: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    website: string;
  };
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  skills: SkillItem[];
  customSections: CustomSection[];
  sectionOrder: string[]; // e.g., ['heading', 'summary', 'experience', 'education', 'projects', 'skills', 'customSections']
  hiddenSections: string[]; // optional: sections user wants to hide
}

export interface SkillItem {
  id: string;
  name: string;
  level?: number; // 1-5 (1 = Beginner, 5 = Expert)
  category?: string; // Optional: e.g., "Frontend", "Backend", "Tools"
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
  gpa?: string;
  description: string[];
}

export interface CustomSection {
  id: string;
  title: string;
  items: string[];
}
