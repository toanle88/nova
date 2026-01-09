// src/store/resumeStore.ts
import { create } from "zustand";
import { defaultResumeData } from "../data/defaultResume";
import type { ResumeData, Template } from "../types/resume";

interface ResumeStore {
  resumeData: ResumeData;

  // Basic actions
  updateSection: <K extends keyof ResumeData>(
    section: K,
    value: ResumeData[K]
  ) => void;
  updateFullData: (data: ResumeData) => void;

  // Template & Color Actions
  setTemplate: (template: Template) => void;
  setAccentColor: (color: string) => void; // Add this

  // Experience actions
  addExperience: (item: ResumeData["experience"][0]) => void;
  removeExperience: (id: string) => void;

  // Education actions
  addEducation: (item: ResumeData["education"][0]) => void;
  removeEducation: (id: string) => void;

  // Projects actions
  addProject: (item: ResumeData["projects"][0]) => void;
  removeProject: (id: string) => void;

  // Skills actions
  addSkill: (item: ResumeData["skills"][0]) => void;
  removeSkill: (id: string) => void;

  // Custom Sections actions
  addCustomSection: (section: ResumeData["customSections"][0]) => void;
  removeCustomSection: (id: string) => void;

  // Section order & visibility
  updateSectionOrder: (order: string[]) => void;
  toggleSectionVisibility: (section: string) => void;

  setFontSize: (size: number) => void;
  setVerticalSpacing: (spacing: number) => void;

  // Reset
  reset: () => void;
}

export const useResumeStore = create<ResumeStore>((set) => ({
  resumeData: defaultResumeData,
  template: "classic",
  accentColor: "#002E58", // Initialize with a default

  setFontSize: (size) =>
    set((state) => ({
      resumeData: { ...state.resumeData, fontSize: size },
    })),

  setVerticalSpacing: (spacing) =>
    set((state) => ({
      resumeData: { ...state.resumeData, verticalSpacing: spacing },
    })),

  updateSection: (section, value) =>
    set((state) => ({
      resumeData: { ...state.resumeData, [section]: value },
    })),

  updateFullData: (data) => set({ resumeData: data }),

  setTemplate: (template) =>
    set((state) => ({
      resumeData: { ...state.resumeData, template },
    })),

  setAccentColor: (accentColor) =>
    set((state) => ({
      resumeData: { ...state.resumeData, accentColor },
    })),

  addExperience: (item) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experience: [...state.resumeData.experience, item],
      },
    })),

  removeExperience: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experience: state.resumeData.experience.filter((exp) => exp.id !== id),
      },
    })),

  addEducation: (item) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: [...state.resumeData.education, item],
      },
    })),

  removeEducation: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: state.resumeData.education.filter((edu) => edu.id !== id),
      },
    })),

  addProject: (item) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        projects: [...state.resumeData.projects, item],
      },
    })),

  removeProject: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        projects: state.resumeData.projects.filter((proj) => proj.id !== id),
      },
    })),

  addSkill: (item) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        skills: [...state.resumeData.skills, item],
      },
    })),

  removeSkill: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        skills: state.resumeData.skills.filter((skill) => skill.id !== id),
      },
    })),

  addCustomSection: (section) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        customSections: [...state.resumeData.customSections, section],
      },
    })),

  removeCustomSection: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        customSections: state.resumeData.customSections.filter(
          (sec) => sec.id !== id
        ),
      },
    })),

  updateSectionOrder: (order) =>
    set((state) => ({
      resumeData: { ...state.resumeData, sectionOrder: order },
    })),

  toggleSectionVisibility: (section) =>
    set((state) => {
      const hidden = state.resumeData.hiddenSections;
      return {
        resumeData: {
          ...state.resumeData,
          hiddenSections: hidden.includes(section)
            ? hidden.filter((s) => s !== section)
            : [...hidden, section],
        },
      };
    }),

  reset: () =>
    set({
      resumeData: defaultResumeData,
    }),
}));
