import { useState, useMemo, useCallback } from "react";
import CustomSectionsEditor from "./components/editors/CustomSectionsEditor";
import EducationEditor from "./components/editors/EducationEditor";
import ExperienceEditor from "./components/editors/ExperienceEditor";
import HeadingEditor from "./components/editors/HeadingEditor";
import ProjectsEditor from "./components/editors/ProjectsEditor";
import SectionOrderEditor from "./components/editors/SectionOrderEditor";
import SkillsEditor from "./components/editors/SkillsEditor";
import SummaryEditor from "./components/editors/SummaryEditor";
import { useResumeStore } from "./store/resumeStore";
import type { Template, ResumeData } from "./types/resume";
import { resumeSchema } from "./schemas/resumeSchema";

import Academic from "./templates/Academic";
import BoldTemplate from "./templates/Bold";
import ClassicTemplate from "./templates/Classic";
import CompactModern from "./templates/CompactModern";
import CreativeFlow from "./templates/CreativeFlow";
import ElegantTemplate from "./templates/Elegant";
import ExecutiveTemplate from "./templates/Executive";
import MinimalTemplate from "./templates/Minimal";
import Portfolio from "./templates/Portfolio";

function App() {
  const {
    resumeData,
    setTemplate,
    updateFullData,
    setAccentColor,
    setFontSize,
    setVerticalSpacing,
  } = useResumeStore();

  const [activeSection, setActiveSection] = useState<string>("heading");

  const {
    template,
    accentColor,
    fontSize = 1.0,
    verticalSpacing = 1.0,
  } = resumeData;

  const templateComponents: Record<Template, React.FC<{ data: ResumeData }>> = useMemo(() => ({
    classic: ClassicTemplate,
    elegant: ElegantTemplate,
    bold: BoldTemplate,
    minimal: MinimalTemplate,
    executive: ExecutiveTemplate,
    creativeFlow: CreativeFlow,
    compactModern: CompactModern,
    academic: Academic,
    portfolio: Portfolio,
  }), []);

  const TemplateComponent = templateComponents[template as Template] || ClassicTemplate;

  const handleSave = useCallback(() => {
    const dataStr = JSON.stringify(resumeData, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `nova-resume-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [resumeData]);

  const handleLoad = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const loaded = JSON.parse(ev.target?.result as string);
        const result = resumeSchema.safeParse(loaded);

        if (result.success) {
          updateFullData(result.data as ResumeData);
        } else {
          console.error("Schema validation failed", result.error);
          alert("Selected file is not a valid Nova resume. Please check the format.");
        }
      } catch (error) {
        console.error("Failed to parse resume data", error);
        alert("Selected file is corrupted or not a valid JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }, [updateFullData]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="flex h-screen bg-base-100">
      <div className="w-full md:w-1/2 overflow-y-auto bg-gray-50 print:w-full print:bg-white print:border-none">
        <div
          className={`resume-paper bg-white shadow-xl mx-auto max-w-4xl my-8 print:my-0 print:shadow-none print:max-w-none p-10 print:p-12 template-${template}`}
          style={
            { "--primary": accentColor, width: "210mm" } as React.CSSProperties
          }
        >
          <TemplateComponent data={resumeData} />
        </div>
      </div>

      <div className="w-full md:w-1/2 overflow-y-auto p-6 print:hidden border-l border-base-300">
        <div className="flex items-center justify-between mb-6">
          <a href="/">
            <div className="text-2xl font-bold text-purple-700">RESUME</div>
          </a>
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
              onClick={handlePrint}
              className="btn btn-sm btn-secondary"
            >
              📄 PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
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

            <div className="flex flex-row justify-between">
              <section>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                  Font Size
                </h3>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0.8"
                    max="1.3"
                    step="0.05"
                    value={fontSize}
                    onChange={(e) => setFontSize(parseFloat(e.target.value))}
                    className="range range-primary range-sm"
                  />
                  <span className="text-sm font-medium w-12 text-right whitespace-nowrap">
                    {(fontSize ?? 1.0).toFixed(2)} rem
                  </span>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                  Vertical Spacing
                </h3>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={verticalSpacing}
                    onChange={(e) =>
                      setVerticalSpacing(parseFloat(e.target.value))
                    }
                    className="range range-primary range-sm"
                  />
                  <span className="text-sm font-medium w-12 text-right whitespace-nowrap">
                    {(verticalSpacing ?? 1.0).toFixed(1)}×
                  </span>
                </div>
              </section>
            </div>
          </div>

          <div className="space-y-6">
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
                    className={`w-8 h-8 rounded-full border-2 ${accentColor === color
                        ? "ring-2 ring-primary ring-offset-1"
                        : "border-gray-300"
                      }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="divider opacity-50">Editor</div>
        <div className="card bg-base-200 p-6 shadow-inner min-h-100">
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

