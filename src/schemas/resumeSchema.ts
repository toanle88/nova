import { z } from "zod";

export const skillSchema = z.object({
  id: z.string(),
  name: z.string(),
  level: z.number().min(1).max(5).optional(),
  category: z.string().optional(),
});

export const experienceSchema = z.object({
  id: z.string(),
  company: z.string(),
  position: z.string(),
  location: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  current: z.boolean(),
  description: z.array(z.string()),
});

export const educationSchema = z.object({
  id: z.string(),
  school: z.string(),
  degree: z.string(),
  field: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  current: z.boolean(),
  gpa: z.string().optional(),
  description: z.array(z.string()),
});

export const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  technologies: z.array(z.string()),
  link: z.string().optional(),
  startDate: z.string(),
  endDate: z.string(),
  current: z.boolean(),
  highlights: z.array(z.string()),
});

export const customSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  items: z.array(z.string()),
});

export const resumeSchema = z.object({
  template: z.enum([
    "classic",
    "elegant",
    "bold",
    "minimal",
    "executive",
    "creativeFlow",
    "compactModern",
    "academic",
    "portfolio",
  ]),
  fontSize: z.number().optional(),
  verticalSpacing: z.number().optional(),
  accentColor: z.string(),
  heading: z.object({
    name: z.string(),
    title: z.string(),
    email: z.string(),
    phone: z.string(),
    location: z.string(),
    linkedin: z.string(),
    github: z.string(),
    website: z.string(),
  }),
  summary: z.string(),
  experience: z.array(experienceSchema),
  education: z.array(educationSchema),
  projects: z.array(projectSchema),
  skills: z.array(skillSchema),
  customSections: z.array(customSectionSchema),
  sectionOrder: z.array(z.string()),
  hiddenSections: z.array(z.string()),
});

export type ValidatedResumeData = z.infer<typeof resumeSchema>;
