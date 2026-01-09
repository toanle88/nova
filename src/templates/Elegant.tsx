// src/templates/Elegant.tsx
import React, { type JSX } from 'react';
import type { ResumeData } from '../types/resume';

const ElegantTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
    'text-2xl font-serif font-bold border-b border-gray-300 pb-3 mb-6 tracking-wide text-gray-800';

  const renderHeading = () => (
    <header className="text-center mb-10">
      <h1
        style={{ color: accentColor }}
        className="text-5xl font-serif font-bold text-gray-800 tracking-tight"
      >
        {heading.name || 'Your Name'}
      </h1>
      <p className="mt-4 text-2xl text-gray-600 font-light">
        {heading.title || 'Professional Title'}
      </p>
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-6 text-gray-600">
        {heading.email && <span>{heading.email}</span>}
        {heading.phone && <span>{heading.phone}</span>}
        {heading.location && <span>{heading.location}</span>}
        {heading.linkedin && (
          <a
            href={`https://${heading.linkedin}`}
            className="link text-primary print:hidden"
          >
            {heading.linkedin}
          </a>
        )}
        {heading.linkedin && (
          <span className="hidden print:inline">{heading.linkedin}</span>
        )}
        {heading.github && (
          <a
            href={`https://${heading.github}`}
            className="link text-primary print:hidden"
          >
            {heading.github}
          </a>
        )}
        {heading.github && (
          <span className="hidden print:inline">{heading.github}</span>
        )}
        {heading.website && (
          <a
            href={`https://${heading.website}`}
            className="link text-primary print:hidden"
          >
            {heading.website}
          </a>
        )}
        {heading.website && (
          <span className="hidden print:inline">{heading.website}</span>
        )}
      </div>
    </header>
  );

  const renderSummary = () => (
    <section className="mb-10">
      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-lg">
        {summary}
      </p>
    </section>
  );

  const renderExperience = () => (
    <section className="mb-10">
      <h2 className={sectionHeadingClass}>Experience</h2>
      <div className="space-y-8">
        {experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {exp.position}
                </h3>
                <p className="text-gray-600 mt-1">
                  {exp.company}
                  {exp.location && ` • ${exp.location}`}
                </p>
              </div>
              <span className="text-gray-500 text-sm">
                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
              </span>
            </div>
            <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-700">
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
    <section className="mb-10">
      <h2 className={sectionHeadingClass}>Education</h2>
      <div className="space-y-8">
        {education.map((edu) => (
          <div key={edu.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {edu.school}
                </h3>
                <p className="text-gray-600 mt-1">
                  {edu.degree} in {edu.field}
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                </p>
              </div>
              <span className="text-gray-500 text-sm">
                {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
              </span>
            </div>
            {edu.description.length > 0 && (
              <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-700">
                {edu.description.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  const renderProjects = () => (
    <section className="mb-10">
      <h2 className={sectionHeadingClass}>Projects</h2>
      <div className="space-y-8">
        {projects.map((proj) => (
          <div key={proj.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {proj.name}
                </h3>
                <p className="text-gray-700 mt-1">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {proj.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="badge badge-primary badge-lg"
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
                    className="link text-primary mt-3 inline-block"
                  >
                    View Project →
                  </a>
                )}
              </div>
              <span className="text-gray-500 text-sm">
                {proj.startDate} – {proj.current ? 'Present' : proj.endDate}
              </span>
            </div>
            {proj.highlights.length > 0 && (
              <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-700">
                {proj.highlights.map((highlight, i) => (
                  <li key={i}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  const renderSkills = () => (
    <section className="mb-10">
      <h2 className={sectionHeadingClass}>Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skill) => (
          <div key={skill.id} className="space-y-2">
            <div className="flex justify-between text-base">
              <span className="font-medium text-gray-800">{skill.name}</span>
              <span className="text-gray-500">{skill.level}/5</span>
            </div>
            <progress
              className="progress progress-primary"
              style={{ '--value': skill.level * 20, '--max': 100 } as React.CSSProperties}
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
        <section key={section.id} className="mb-10">
          <h2 className={sectionHeadingClass}>{section.title}</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700 text-lg">
            {section.items.map((item, i) => (
              <li key={i}>{item}</li>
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

export default ElegantTemplate;