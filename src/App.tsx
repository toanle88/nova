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

function App() {
  const { resumeData, setTemplate, updateFullData, setAccentColor } =
    useResumeStore();

  const [activeSection, setActiveSection] = useState<string>("heading");
  const {
    heading,
    summary,
    experience,
    education,
    projects,
    skills,
    customSections,
    sectionOrder,
    hiddenSections,
    template,
    accentColor,
  } = resumeData;

  // Save resume as JSON file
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

  // Load resume from JSON file
  const handleLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const loaded = JSON.parse(ev.target?.result as string);
      updateFullData(loaded);
    };
    reader.readAsText(file);
    e.target.value = ""; // reset input
  };

  // Render individual section for preview
  const renderSection = (sectionId: string) => {
    if (hiddenSections.includes(sectionId)) return null;

    // We apply "text-primary" and "border-primary" here so the accentColor variable works
    const baseHeadingClass = `
      text-2xl font-bold border-b-1 pb-3 mb-2 tracking-wide
      ${template === "classic" && ""}
      ${template === "elegant" && "border-gray-300 font-serif text-gray-800"}
      ${template === "bold" && "border-b-2 border-black uppercase text-black"}
      ${template === "minimal" && "border-gray-200 text-xl text-primary"}
    `;

    switch (sectionId) {
      case "heading":
        return (
          <header key="heading" className="text-center mb-6">
            <h1
              style={{ color: accentColor }}
              className={`
              font-bold tracking-tight
              ${template === "classic" && "text-5xl"}
              ${template === "elegant" && "text-5xl font-serif text-gray-800"}
              ${template === "bold" && "text-6xl uppercase"}
              ${template === "minimal" && "text-4xl text-primary"}
            `}
            >
              {heading.name || "Your Name"}
            </h1>
            <p
              className={`
              mt-4
              ${template === "classic" && "text-xl text-gray-700"}
              ${template === "elegant" && "text-2xl text-gray-600 font-light"}
              ${template === "bold" && "text-2xl font-bold"}
              ${template === "minimal" && "text-lg text-gray-600"}
            `}
            >
              {heading.title}
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-2 text-sm text-gray-600">
              {heading.email && <span>{heading.email}</span>}
              {heading.phone && <span>{heading.phone}</span>}
              {heading.location && <span>{heading.location}</span>}
              {heading.linkedin && (
                <div>
                  <a
                    href={`https://${heading.linkedin}`}
                    className="link text-primary print:hidden"
                  >
                    {heading.linkedin}
                  </a>
                  <span className="hidden print:inline link text-primary">
                    {heading.linkedin}
                  </span>
                </div>
              )}
              {heading.github && (
                <div>
                  <a
                    href={`https://${heading.github}`}
                    className="link text-primary print:hidden"
                  >
                    {heading.github}
                  </a>
                  <span className="hidden print:inline link text-primary">
                    {heading.github}
                  </span>
                </div>
              )}
              {heading.website && (
                <div>
                  <a
                    href={`https://${heading.website}`}
                    className="link text-primary print:hidden"
                  >
                    {heading.website}
                  </a>
                  <span className="hidden print:inline link text-primary">
                    {heading.website}
                  </span>
                </div>
              )}
            </div>
          </header>
        );

      case "summary":
        return summary ? (
          <section key="summary" className="mb-6">
            <div style={{ color: accentColor }} className={baseHeadingClass}>
              Summary
            </div>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {summary}
            </p>
          </section>
        ) : null;

      case "experience":
        return experience.length > 0 ? (
          <section key="experience" className="mb-6">
            <div style={{ color: accentColor }} className={baseHeadingClass}>
              Experience
            </div>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-6 last:mb-0">
                <div className="flex justify-between items-baseline gap-2">
                  {/* Changed: Removed flex-wrap, changed items-start to items-baseline for better text alignment */}
                  <div className="flex-1">
                    {/* Added flex-1 to ensure the left side takes up remaining space */}
                    <div className="text-xl font-semibold text-gray-900">
                      {exp.position}
                    </div>
                    <p className="text-gray-600">
                      {exp.company} • {exp.location}
                    </p>
                  </div>
                  <p className="text-sm text-gray-600 font-medium whitespace-nowrap">
                    {/* Added whitespace-nowrap to prevent the date itself from breaking into two lines */}
                    {exp.startDate} –{" "}
                    {exp.current ? "Present" : exp.endDate || "Present"}
                  </p>
                </div>
                <ul className="list-disc list-inside mt-3 space-y-1 text-gray-700">
                  {exp.description
                    .filter((d) => d.trim())
                    .map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                </ul>
              </div>
            ))}
          </section>
        ) : null;

      case "education":
        return education.length > 0 ? (
          <section key="education" className="mb-6">
            <div style={{ color: accentColor }} className={baseHeadingClass}>
              Education
            </div>
            {education.map((edu) => (
              <div key={edu.id} className="mb-6 last:mb-0">
                <div className="flex justify-between items-baseline gap-2">
                  {/* Removed flex-wrap and changed items-start to items-baseline */}
                  <div className="flex-1">
                    {/* Added flex-1 to push the date to the far right */}
                    <div className="text-xl font-semibold text-gray-900">
                      {edu.school}
                    </div>
                    <p className="text-gray-700">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                      {edu.gpa && ` • GPA: ${edu.gpa}`}
                    </p>
                  </div>
                  <p className="text-sm text-gray-600 font-medium whitespace-nowrap">
                    {/* Added whitespace-nowrap to keep the date on one line during print */}
                    {edu.startDate} –{" "}
                    {edu.current ? "Present" : edu.endDate || "Present"}
                  </p>
                </div>
                {edu.description.some((d) => d.trim()) && (
                  <ul className="list-disc list-inside mt-3 space-y-1 text-gray-700">
                    {edu.description
                      .filter((d) => d.trim())
                      .map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ) : null;

      case "projects":
        return projects.length > 0 ? (
          <section key="projects" className="mb-6">
            <div style={{ color: accentColor }} className={baseHeadingClass}>
              Projects
            </div>
            {projects.map((proj) => (
              <div key={proj.id} className="mb-6 last:mb-0">
                <div className="flex justify-between items-baseline gap-2">
                  {/* Removed flex-wrap to force same-line layout during print */}
                  <div className="flex-1">
                    {/* Added flex-1 to push the date to the right edge */}
                    <div className="text-xl font-semibold text-gray-900">
                      {proj.name}
                    </div>
                    {proj.link && (
                      <span>
                        {/* This text is visible on screen but hidden on print */}
                        <a
                          href={proj.link}
                          className="text-primary text-sm print:hidden"
                        >
                          {proj.link}
                        </a>

                        {/* This icon (or short text) could be shown on print if you prefer */}
                        <span className="hidden print:inline text-xs text-gray-400">
                          {proj.link}
                        </span>
                      </span>
                    )}
                    {proj.description && (
                      <p className="text-gray-700 mt-1">{proj.description}</p>
                    )}
                    {proj.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {proj.technologies
                          .filter((t) => t.trim())
                          .map((t, i) => (
                            <span
                              style={{ color: accentColor }}
                              key={i}
                              className="badge badge-primary badge-outline badge-sm"
                            >
                              {t}
                            </span>
                          ))}
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 font-medium whitespace-nowrap">
                    {/* Added whitespace-nowrap to keep the date from breaking */}
                    {proj.startDate} –{" "}
                    {proj.current ? "Present" : proj.endDate || "Present"}
                  </p>
                </div>
                {proj.highlights.some((h) => h.trim()) && (
                  <ul className="list-disc list-inside mt-3 space-y-1 text-gray-700">
                    {proj.highlights
                      .filter((h) => h.trim())
                      .map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ) : null;

      case "skills":
        return skills.length > 0 ? (
          <section key="skills" className="mb-6">
            <div style={{ color: accentColor }} className={baseHeadingClass}>
              Skills
            </div>
            <div className="grid grid-cols-2 gap-x-6">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-900">
                      {skill.name}
                    </span>
                    <span className="text-sm text-gray-600">
                      {
                        [
                          "Beginner",
                          "Basic",
                          "Intermediate",
                          "Advanced",
                          "Expert",
                        ][skill.level - 1]
                      }
                    </span>
                  </div>
                  <progress
                    style={{ color: accentColor }}
                    className="progress progress-primary w-full"
                    value={skill.level}
                    max="5"
                  ></progress>
                </div>
              ))}
            </div>
          </section>
        ) : null;

      case "customSections":
        return customSections.map((sec) => (
          <section key={sec.id} className="mb-6">
            <div style={{ color: accentColor }} className={baseHeadingClass}>
              {sec.title}
            </div>
            {sec.items.some((i) => i.trim()) && (
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {sec.items
                  .filter((i) => i.trim())
                  .map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
              </ul>
            )}
          </section>
        ));

      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-base-100">
      {/* Left: Resume Preview */}
      <div className="w-1/2 overflow-y-auto bg-gray-50 print:w-full print:bg-white print:border-none">
        <div
          className="resume-paper bg-white shadow-xl mx-auto max-w-4xl my-10 print:my-0 print:shadow-none print:max-w-none p-10 print:p-12"
          style={
            {
              "--p": (accentColor || "#002E58").replace("#", ""), // Fix: Handle potential undefined and remove #
              "--pc": "#ffffff", // text on primary background
            } as React.CSSProperties
          }
        >
          {sectionOrder.map((sectionId) => renderSection(sectionId))}
        </div>
      </div>

      {/* Right: Editor Sidebar */}
      <div className="w-1/2 overflow-y-auto p-6 print:hidden border-l border-base-300">
        <div className="flex items-center justify-between mb-6">
          <div className="text-2xl font-bold text-purple-700">RESUME</div>

          <div className="flex gap-2">
            <button onClick={handleSave} className="btn btn-sm btn-primary">
              💾 Save
            </button>
            <label className="btn btn-sm btn-outline cursor-pointer">
              📂 Load{" "}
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

        {/* Main Configuration Grid */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Column 1: Navigation & Design */}
          <div className="space-y-6">
            <section>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                Content
              </h3>
              <select
                className="select select-bordered w-full select-sm"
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

          {/* Column 2: Template Selection */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
              Templates
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {(["classic", "elegant", "bold", "minimal"] as const).map(
                (tmpl) => (
                  <button
                    key={tmpl}
                    onClick={() => setTemplate(tmpl)}
                    className={`py-2 px-1 rounded-lg border text-xs capitalize font-medium transition-all ${
                      template === tmpl
                        ? "bg-primary text-white border-primary"
                        : "bg-base-200 border-base-300 hover:border-primary"
                    }`}
                  >
                    {tmpl}
                  </button>
                )
              )}
            </div>
          </section>
        </div>

        {/* Dynamic Editor Area */}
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
