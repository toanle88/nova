// src/templates/Bold.tsx
import React, { type JSX } from "react";
import type { ResumeData } from "../types/resume";

const BoldTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
    accentColor,
  } = data;

  // Bold style: uppercase section titles, thick black bottom border
  const sectionHeadingClass =
    "text-2xl font-bold border-b-4 border-black pb-3 mb-8 uppercase tracking-wider text-black";

  const renderHeading = () => (
    <header className="text-center mb-12">
      <h1
        style={{ color: accentColor }}
        className="text-6xl font-bold uppercase tracking-tight"
      >
        {heading.name || "Your Name"}
      </h1>
      <p className="mt-6 text-3xl font-bold text-black">
        {heading.title || "Professional Title"}
      </p>
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-8 text-lg font-medium text-black">
        {heading.email && <span>{heading.email}</span>}
        {heading.phone && <span>{heading.phone}</span>}
        {heading.location && <span>{heading.location}</span>}
        {/* LinkedIn */}
        {heading.linkedin && (
          <div>
            <a
              href={`https://${heading.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link print:hidden"
              style={{ color: accentColor }}
            >
              {heading.linkedin}
            </a>
            <span
              className="hidden print:inline"
              style={{ color: accentColor }}
            >
              {heading.linkedin}
            </span>
          </div>
        )}

        {/* GitHub */}
        {heading.github && (
          <div>
            <a
              href={`https://${heading.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link print:hidden"
              style={{ color: accentColor }}
            >
              {heading.github}
            </a>
            <span
              className="hidden print:inline"
              style={{ color: accentColor }}
            >
              {heading.github}
            </span>
          </div>
        )}

        {/* Website */}
        {heading.website && (
          <div>
            <a
              href={
                heading.website.startsWith("http")
                  ? heading.website
                  : `https://${heading.website}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="link print:hidden"
              style={{ color: accentColor }}
            >
              {heading.website}
            </a>
            <span
              className="hidden print:inline"
              style={{ color: accentColor }}
            >
              {heading.website}
            </span>
          </div>
        )}
      </div>
    </header>
  );

  const renderSummary = () => (
    <section className="mb-12">
      <p className="text-lg leading-relaxed text-black whitespace-pre-wrap">
        {summary}
      </p>
    </section>
  );

  const renderExperience = () => (
    <section className="mb-12">
      <h2 className={sectionHeadingClass}>Experience</h2>
      <div className="space-y-10">
        {experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-black">
                  {exp.position}
                </h3>
                <p className="text-xl font-semibold text-black mt-1">
                  {exp.company}
                  {exp.location && ` • ${exp.location}`}
                </p>
              </div>
              <span className="text-lg font-medium text-black">
                {exp.startDate} – {exp.current ? "Present" : exp.endDate}
              </span>
            </div>
            <ul className="list-none pl-0 mt-4 space-y-3">
              {exp.description.map((bullet, i) => (
                <li key={i} className="text-black relative pl-8">
                  <span className="absolute left-0 top-1 text-2xl">•</span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );

  const renderEducation = () => (
    <section className="mb-12">
      <h2 className={sectionHeadingClass}>Education</h2>
      <div className="space-y-10">
        {education.map((edu) => (
          <div key={edu.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-black">{edu.school}</h3>
                <p className="text-xl font-semibold text-black mt-1">
                  {edu.degree} in {edu.field}
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                </p>
              </div>
              <span className="text-lg font-medium text-black">
                {edu.startDate} – {edu.current ? "Present" : edu.endDate}
              </span>
            </div>
            {edu.description.length > 0 && (
              <ul className="list-none pl-0 mt-4 space-y-3">
                {edu.description.map((bullet, i) => (
                  <li key={i} className="text-black relative pl-8">
                    <span className="absolute left-0 top-1 text-2xl">•</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  const renderProjects = () => (
    <section className="mb-12">
      <h2 className={sectionHeadingClass}>Projects</h2>
      <div className="space-y-10">
        {projects.map((proj) => (
          <div key={proj.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-black">{proj.name}</h3>
                <p className="text-lg text-black mt-2">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-3 mt-4">
                    {proj.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 text-white font-bold rounded"
                        style={{ backgroundColor: accentColor }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-xl font-bold"
                    style={{ color: accentColor }}
                  >
                    View Project →
                  </a>
                )}
              </div>
              <span className="text-lg font-medium text-black">
                {proj.startDate} – {proj.current ? "Present" : proj.endDate}
              </span>
            </div>
            {proj.highlights.length > 0 && (
              <ul className="list-none pl-0 mt-4 space-y-3">
                {proj.highlights.map((highlight, i) => (
                  <li key={i} className="text-black relative pl-8">
                    <span className="absolute left-0 top-1 text-2xl">•</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  const renderSkills = () => (
    <section className="mb-12">
      <h2 className={sectionHeadingClass}>Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skills.map((skill) => (
          <div key={skill.id} className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-black">{skill.name}</span>
              <span className="text-xl font-bold text-black">
                {skill.level}/5
              </span>
            </div>
            <progress
              className="progress progress-primary h-4"
              style={
                {
                  backgroundColor: "#e5e7eb",
                  "--value": skill.level * 20,
                  "--max": 100,
                } as React.CSSProperties
              }
              value={skill.level * 20}
              max="100"
            />
          </div>
        ))}
      </div>
    </section>
  );

  const renderCustomSections = () => (
    <>
      {customSections.map((section) => (
        <section key={section.id} className="mb-12">
          <h2 className={sectionHeadingClass}>{section.title}</h2>
          <ul className="list-none pl-0 space-y-4">
            {section.items.map((item, i) => (
              <li key={i} className="text-lg text-black relative pl-8">
                <span className="absolute left-0 top-1 text-2xl">•</span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );

  const sectionRenderers: Record<string, () => JSX.Element | null> = {
    heading: renderHeading,
    summary: renderSummary,
    experience: renderExperience,
    education: renderEducation,
    projects: renderProjects,
    skills: renderSkills,
    customSections: renderCustomSections,
  };

  return (
    <>
      {sectionOrder.map((sectionId) => {
        if (hiddenSections.includes(sectionId)) return null;
        const renderer = sectionRenderers[sectionId];
        return renderer ? renderer() : null;
      })}
    </>
  );
};

export default BoldTemplate;
