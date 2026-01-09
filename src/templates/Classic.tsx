// src/templates/Classic.tsx
import React, { type JSX } from "react";
import type { ResumeData } from "../types/resume";

const ClassicTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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

  const sectionHeadingClass =
    "text-2xl font-bold border-b-1 pb-3 mb-2 tracking-wide";

  const renderHeading = () => (
    <header key="heading" className="text-center mb-6">
      <h1
        style={{ color: accentColor }}
        className="font-bold tracking-tight text-5xl"
      >
        {heading.name || "Your Name"}
      </h1>
      <p className="mt-4 text-xl text-gray-700">{heading.title}</p>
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

  const renderSummary = () => (
    <section key="summary" className="mb-6">
      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
        {summary}
      </p>
    </section>
  );

  const renderExperience = () => (
    <section key="experience" className="mb-6">
      <h2 className={sectionHeadingClass}>Experience</h2>
      <div className="space-y-6">
        {experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between items-baseline">
              <div>
                <h3 className="font-bold text-lg">{exp.position}</h3>
                <p className="text-gray-600">
                  {exp.company} • {exp.location}
                </p>
              </div>
              <span className="text-gray-500 text-sm">
                {exp.startDate} - {exp.current ? "Present" : exp.endDate}
              </span>
            </div>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-gray-700">
              {exp.description.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );

  const renderEducation = () => (
    <section key="education" className="mb-6">
      <h2 className={sectionHeadingClass}>Education</h2>
      <div className="space-y-6">
        {education.map((edu) => (
          <div key={edu.id}>
            <div className="flex justify-between items-baseline">
              <div>
                <h3 className="font-bold text-lg">{edu.school}</h3>
                <p className="text-gray-600">
                  {edu.degree} in {edu.field}
                </p>
                {edu.gpa && (
                  <p className="text-gray-500 text-sm">GPA: {edu.gpa}</p>
                )}
              </div>
              <span className="text-gray-500 text-sm">
                {edu.startDate} - {edu.current ? "Present" : edu.endDate}
              </span>
            </div>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-gray-700">
              {edu.description.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );

  const renderProjects = () => (
    <section key="projects" className="mb-6">
      <h2 className={sectionHeadingClass}>Projects</h2>
      <div className="space-y-6">
        {projects.map((proj) => (
          <div key={proj.id}>
            <div className="flex justify-between items-baseline">
              <div>
                <h3 className="font-bold text-lg">{proj.name}</h3>
                <p className="text-gray-600">{proj.description}</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {proj.technologies.map((tech, i) => (
                    <span
                      key={i}
                      style={{ backgroundColor: accentColor }}
                      className="badge text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-gray-500 text-sm">
                {proj.startDate} - {proj.current ? "Present" : proj.endDate}
              </span>
            </div>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-gray-700">
              {proj.highlights.map((highlight, i) => (
                <li key={i}>{highlight}</li>
              ))}
            </ul>
            {proj.link && (
              <a href={proj.link} className="link text-primary mt-2 block">
                View Project
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  const renderSkills = () => (
    <section key="skills" className="mb-6">
      <h2 className={sectionHeadingClass}>Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <div key={skill.id} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="font-medium">{skill.name}</span>
              <span className="text-gray-500">{skill.level}/5</span>
            </div>
            <progress
              style={{ color: accentColor }}
              className="progress progress-primary w-full"
              value={skill.level * 20}
              max="100"
            />
          </div>
        ))}
      </div>
    </section>
  );

  const renderCustomSections = () => (
    <div key="customSections">
      {customSections.map((section) => (
        <section key={section.id} className="mb-6">
          <h2 className={sectionHeadingClass}>{section.title}</h2>
          <ul className="list-disc pl-6 space-y-1 text-gray-700">
            {section.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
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
        return sectionRenderers[sectionId]();
      })}
    </>
  );
};

export default ClassicTemplate;
