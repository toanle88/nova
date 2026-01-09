// src/App.tsx
import { useState } from "react";
import CustomSectionsEditor from "./components/editors/CustomSectionsEditor";
import EducationEditor from "./components/editors/EducationEditor";
import ExperienceEditor from "./components/editors/ExperienceEditor";
import HeadingEditor from "./components/editors/HeadingEditor";
import ProjectsEditor from "./components/editors/ProjectsEditor";
import SectionOrderEditor from "./components/editors/SectionOrderEditor";
import SkillsEditor from "./components/editors/SkillsEditor";
import SummaryEditor from "./components/editors/SummaryEditor";
import { useResumeStore } from "./store/resumeStore";
import type { Template } from "./types/resume";

// Import modular templates
import ClassicTemplate from "./templates/Classic";
import ElegantTemplate from "./templates/Elegant";
import BoldTemplate from "./templates/Bold";
import MinimalTemplate from "./templates/Minimal";
import ExecutiveTemplate from "./templates/Executive";
import CreativeFlow from "./templates/CreativeFlow";
import CompactModern from "./templates/CompactModern";
import Academic from "./templates/Academic";
import Portfolio from "./templates/Portfolio";

function App() {
  const { resumeData, setTemplate, updateFullData, setAccentColor } =
    useResumeStore();

  const [activeSection, setActiveSection] = useState<string>("heading");

  const { template, accentColor } = resumeData;

  // Template mapping
  const templateComponents = {
    classic: ClassicTemplate,
    elegant: ElegantTemplate,
    bold: BoldTemplate,
    minimal: MinimalTemplate,
    executive: ExecutiveTemplate,
    creativeFlow: CreativeFlow,
    compactModern: CompactModern,
    academic: Academic,
    portfolio: Portfolio,
  };

  const Template = templateComponents[template];

  // Save resume as JSON
  const handleSave = () => {
    const dataStr = JSON.stringify(resumeData, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `nova-resume-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Load resume from JSON
  const handleLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const loaded = JSON.parse(ev.target?.result as string);
      updateFullData(loaded);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="flex h-screen bg-base-100">
      {/* Left: Resume Preview (50% width) */}
      <div className="w-full md:w-1/2 overflow-y-auto bg-gray-50 print:w-full print:bg-white print:border-none">
        <div
          className={`resume-paper bg-white shadow-xl mx-auto max-w-4xl my-8 print:my-0 print:shadow-none print:max-w-none p-10 print:p-12 template-${template}`}
          style={{ "--primary": accentColor } as React.CSSProperties}
        >
          <Template data={resumeData} />
        </div>
      </div>

      {/* Right: Editor Sidebar (50% width on desktop, full on mobile) */}
      <div className="w-full md:w-1/2 overflow-y-auto p-6 print:hidden border-l border-base-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-2xl font-bold text-primary">Nova Resume</div>
          <div className="flex gap-2">
            <button onClick={handleSave} className="btn btn-sm btn-primary">
              💾 Save
            </button>
            <label className="btn btn-sm btn-outline cursor-pointer">
              📂 Load
              <input
                type="file"
                accept=".json"
                onChange={handleLoad}
                className="hidden"
              />
            </label>
            <button
              onClick={() => window.print()}
              className="btn btn-sm btn-secondary"
            >
              📄 PDF
            </button>
          </div>
        </div>

        {/* Configuration Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Left Column: Content & Color */}
          <div className="space-y-6">
            <section>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                Content
              </h3>
              <select
                className="select select-bordered w-full select-md"
                value={activeSection}
                onChange={(e) => setActiveSection(e.target.value)}
              >
                <option value="heading">Heading</option>
                <option value="summary">Summary</option>
                <option value="experience">Experience</option>
                <option value="education">Education</option>
                <option value="projects">Projects</option>
                <option value="skills">Skills</option>
                <option value="customSections">Custom Sections</option>
                <option value="sectionOrder">Order & Visibility</option>
              </select>
            </section>

            <section>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                Color
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "#002E58",
                  "#576d7b",
                  "#bca97e",
                  "#1a409a",
                  "#0187de",
                  "#39c3b1",
                  "#d0021b",
                  "#fe7a66",
                  "#e9a507",
                ].map((color) => (
                  <button
                    key={color}
                    onClick={() => setAccentColor(color)}
                    className={`w-8 h-8 rounded-full border-2 ${
                      accentColor === color
                        ? "ring-2 ring-primary ring-offset-1"
                        : "border-gray-300"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Templates */}
          {/* Template Selector */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
              Template
            </h3>
            <select
              className="select select-bordered w-full select-md"
              value={template}
              onChange={(e) => setTemplate(e.target.value as Template)}
            >
              <option value="classic">Classic</option>
              <option value="elegant">Elegant</option>
              <option value="bold">Bold</option>
              <option value="minimal">Minimal</option>
              <option value="executive">Executive</option>
              <option value="creativeFlow">Creative Flow</option>
              <option value="compactModern">Compact Modern</option>
              <option value="academic">Academic</option>
              <option value="portfolio">Portfolio</option>
            </select>
          </section>
        </div>

        {/* Editor Area */}
        <div className="divider opacity-50">Editor</div>
        <div className="card bg-base-200 p-6 shadow-inner min-h-[400px]">
          {activeSection === "heading" && <HeadingEditor />}
          {activeSection === "summary" && <SummaryEditor />}
          {activeSection === "experience" && <ExperienceEditor />}
          {activeSection === "education" && <EducationEditor />}
          {activeSection === "projects" && <ProjectsEditor />}
          {activeSection === "skills" && <SkillsEditor />}
          {activeSection === "customSections" && <CustomSectionsEditor />}
          {activeSection === "sectionOrder" && <SectionOrderEditor />}
        </div>
      </div>
    </div>
  );
}

export default App;
