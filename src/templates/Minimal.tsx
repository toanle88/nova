// src/templates/Minimal.tsx
import React, { type JSX } from 'react';
import type { ResumeData } from '../types/resume';

const MinimalTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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

  // Light, subtle section heading with primary color accent
  const sectionHeadingClass =
    'text-xl font-bold border-b border-gray-200 pb-2 mb-6 tracking-wide';

  const renderHeading = () => (
    <header className="text-center mb-10">
      <h1
        style={{ color: accentColor }}
        className="text-4xl font-bold tracking-tight"
      >
        {heading.name || 'Your Name'}
      </h1>
      <p className="mt-3 text-lg text-gray-600">
        {heading.title || 'Professional Title'}
      </p>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 mt-5 text-sm text-gray-600">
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
            <span className="hidden print:inline" style={{ color: accentColor }}>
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
            <span className="hidden print:inline" style={{ color: accentColor }}>
              {heading.github}
            </span>
          </div>
        )}

        {/* Website */}
        {heading.website && (
          <div>
            <a
              href={
                heading.website.startsWith('http')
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
            <span className="hidden print:inline" style={{ color: accentColor }}>
              {heading.website}
            </span>
          </div>
        )}
      </div>
    </header>
  );

  const renderSummary = () => (
    <section className="mb-8">
      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
        {summary}
      </p>
    </section>
  );

  const renderExperience = () => (
    <section className="mb-8">
      <h2 className={sectionHeadingClass} style={{ color: accentColor }}>
        Experience
      </h2>
      <div className="space-y-7">
        {experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  {exp.position}
                </h3>
                <p className="text-gray-600 mt-1">
                  {exp.company}
                  {exp.location && ` • ${exp.location}`}
                </p>
              </div>
              <span className="text-sm text-gray-500 whitespace-nowrap">
                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
              </span>
            </div>
            <ul className="list-disc pl-5 mt-3 space-y-1 text-gray-700">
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
    <section className="mb-8">
      <h2 className={sectionHeadingClass} style={{ color: accentColor }}>
        Education
      </h2>
      <div className="space-y-7">
        {education.map((edu) => (
          <div key={edu.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  {edu.school}
                </h3>
                <p className="text-gray-600 mt-1">
                  {edu.degree} in {edu.field}
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                </p>
              </div>
              <span className="text-sm text-gray-500 whitespace-nowrap">
                {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
              </span>
            </div>
            {edu.description.length > 0 && (
              <ul className="list-disc pl-5 mt-3 space-y-1 text-gray-700">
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
    <section className="mb-8">
      <h2 className={sectionHeadingClass} style={{ color: accentColor }}>
        Projects
      </h2>
      <div className="space-y-7">
        {projects.map((proj) => (
          <div key={proj.id}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  {proj.name}
                </h3>
                <p className="text-gray-700 mt-1">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {proj.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium rounded-full text-white"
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
                    className="mt-3 inline-block text-sm font-medium"
                    style={{ color: accentColor }}
                  >
                    View Project →
                  </a>
                )}
              </div>
              <span className="text-sm text-gray-500 whitespace-nowrap">
                {proj.startDate} – {proj.current ? 'Present' : proj.endDate}
              </span>
            </div>
            {proj.highlights.length > 0 && (
              <ul className="list-disc pl-5 mt-3 space-y-1 text-gray-700">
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
    <section className="mb-8">
      <h2 className={sectionHeadingClass} style={{ color: accentColor }}>
        Skills
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {skills.map((skill) => (
          <div key={skill.id} className="flex items-center justify-between">
            <span className="font-medium text-gray-800">{skill.name}</span>
            <div className="flex text-lg" style={{ color: accentColor }}>
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i}>{i < skill.level ? '★' : '☆'}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderCustomSections = () => (
    <>
      {customSections.map((section) => (
        <section key={section.id} className="mb-8">
          <h2 className={sectionHeadingClass} style={{ color: accentColor }}>
            {section.title}
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-gray-700">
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

export default MinimalTemplate;