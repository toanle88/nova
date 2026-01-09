// src/templates/Executive.tsx
import React, { type JSX } from 'react';
import type { ResumeData } from '../types/resume';

const ExecutiveTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
    'text-2xl font-bold mb-6 pb-2 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-16 after:bg-current';

  const renderHeading = () => (
    <header className="text-center mb-12 border-b border-gray-200 pb-8">
      <h1 className="text-5xl font-bold mb-3" style={{ color: accentColor }}>
        {heading.name || 'Your Name'}
      </h1>
      <h2 className="text-2xl font-light text-gray-700 mb-6">
        {heading.title || 'Professional Title'}
      </h2>
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-gray-600">
        {heading.email && <span>📧 {heading.email}</span>}
        {heading.phone && <span>📞 {heading.phone}</span>}
        {heading.location && <span>📍 {heading.location}</span>}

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
              💼 {heading.linkedin}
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
              🐙 {heading.github}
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
              🌐 {heading.website}
            </a>
            <span className="hidden print:inline" style={{ color: accentColor }}>
              {heading.website}
            </span>
          </div>
        )}
      </div>
    </header>
  );

  const renderSummary = () => {
    if (!summary) return null;
    return (
      <section className="mb-12">
        <p className="text-lg leading-relaxed text-gray-700 whitespace-pre-wrap">
          {summary}
        </p>
      </section>
    );
  };

  const renderExperience = () => {
    if (experience.length === 0) return null;
    return (
      <section className="mb-12">
        <h2 className={sectionHeadingClass} style={{ color: accentColor }}>
          Professional Experience
        </h2>
        <div className="space-y-10">
          {experience.map((exp) => (
            <article key={exp.id} className="group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">
                    {exp.position}
                  </h3>
                  <p className="text-gray-600">
                    {exp.company} • {exp.location}
                  </p>
                </div>
                <span className="text-sm font-medium text-gray-500 ml-4 whitespace-nowrap">
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <ul className="space-y-3 text-gray-700">
                {exp.description.map((bullet, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-3 mt-0.5" style={{ color: accentColor }}>
                      →
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    );
  };

  const renderEducation = () => {
    if (education.length === 0) return null;
    return (
      <section className="mb-12">
        <h2 className={sectionHeadingClass} style={{ color: accentColor }}>
          Education
        </h2>
        <div className="space-y-8">
          {education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-lg">{edu.school}</h3>
                  <p className="text-gray-600">
                    {edu.degree} in {edu.field}
                    {edu.gpa && ` • GPA: ${edu.gpa}`}
                  </p>
                </div>
                <span className="text-sm text-gray-500 whitespace-nowrap">
                  {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                </span>
              </div>
              {edu.description.length > 0 && (
                <ul className="space-y-2 text-gray-700 pl-6">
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
  };

  const renderProjects = () => {
    if (projects.length === 0) return null;
    return (
      <section className="mb-12">
        <h2 className={sectionHeadingClass} style={{ color: accentColor }}>
          Key Projects
        </h2>
        <div className="space-y-8">
          {projects.map((proj) => (
            <div key={proj.id}>
              <div className="flex justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{proj.name}</h3>
                  {proj.description && (
                    <p className="text-gray-600 mt-1">{proj.description}</p>
                  )}
                  {proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {proj.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs rounded-full"
                          style={{
                            backgroundColor: `${accentColor}20`,
                            color: accentColor,
                            border: `1px solid ${accentColor}`,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  {proj.link && (
                    <div className="mt-3">
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link print:hidden"
                        style={{ color: accentColor }}
                      >
                        View Project →
                      </a>
                      <span className="hidden print:inline" style={{ color: accentColor }}>
                        {proj.link}
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-sm text-gray-500 whitespace-nowrap">
                  {proj.startDate} – {proj.current ? 'Present' : proj.endDate}
                </span>
              </div>
              {proj.highlights.length > 0 && (
                <ul className="space-y-2 text-gray-700 pl-6 mt-4">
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
  };

  const renderSkills = () => {
    if (skills.length === 0) return null;
    return (
      <section className="mb-12">
        <h2 className={sectionHeadingClass} style={{ color: accentColor }}>
          Core Competencies
        </h2>
        <div className="grid grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div key={skill.id} className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">{skill.name}</span>
                <span className="text-sm text-gray-500">{skill.level}/5</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all"
                  style={{
                    width: `${skill.level * 20}%`,
                    backgroundColor: accentColor,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderCustomSections = () => {
    if (customSections.length === 0) return null;
    return (
      <>
        {customSections.map((section) => (
          <section key={section.id} className="mb-12">
            <h2 className={sectionHeadingClass} style={{ color: accentColor }}>
              {section.title}
            </h2>
            <ul className="space-y-2 text-gray-700 pl-6">
              {section.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </>
    );
  };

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
    <div className="max-w-4xl mx-auto px-8 py-12">
      {sectionOrder.map((sectionId) => {
        if (hiddenSections.includes(sectionId)) return null;
        const renderer = sectionRenderers[sectionId];
        return renderer ? renderer() : null;
      })}
    </div>
  );
};

export default ExecutiveTemplate;