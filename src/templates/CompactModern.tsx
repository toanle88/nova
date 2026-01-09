// src/templates/CompactModern.tsx
import React, { type JSX } from 'react';
import type { ResumeData } from '../types/resume';

const CompactModernTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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

  const cardClass = 'p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300';

  const renderHeading = () => (
    <header className={`${cardClass} text-center mb-8 border-b-4`} style={{ borderColor: accentColor }}>
      <h1 className="text-4xl font-bold mb-3" style={{ color: accentColor }}>
        {heading.name || 'Your Name'}
      </h1>
      <h2 className="text-xl text-gray-700 mb-6">{heading.title || 'Professional Title'}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600">
        {heading.email && <span className="flex items-center justify-center"><span className="mr-2">✉</span>{heading.email}</span>}
        {heading.phone && <span className="flex items-center justify-center"><span className="mr-2">📞</span>{heading.phone}</span>}
        {heading.location && <span className="flex items-center justify-center"><span className="mr-2">📍</span>{heading.location}</span>}

        <div className="flex flex-wrap justify-center gap-6">
          {heading.linkedin && (
            <div>
              <a
                href={`https://${heading.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link print:hidden text-2xl hover:scale-110 transition"
                style={{ color: accentColor }}
              >
                💼
              </a>
              <span className="hidden print:inline text-sm" style={{ color: accentColor }}>
                {heading.linkedin}
              </span>
            </div>
          )}
          {heading.github && (
            <div>
              <a
                href={`https://${heading.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link print:hidden text-2xl hover:scale-110 transition"
                style={{ color: accentColor }}
              >
                🐙
              </a>
              <span className="hidden print:inline text-sm" style={{ color: accentColor }}>
                {heading.github}
              </span>
            </div>
          )}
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
                className="link print:hidden text-2xl hover:scale-110 transition"
                style={{ color: accentColor }}
              >
                🌐
              </a>
              <span className="hidden print:inline text-sm" style={{ color: accentColor }}>
                {heading.website}
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );

  // Summary: NO title, just clean paragraph inside a card
  const renderSummary = () => {
    if (!summary) return null;
    return (
      <section className={`${cardClass} mb-8`}>
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {summary}
        </p>
      </section>
    );
  };

  const renderExperience = () => {
    if (experience.length === 0) return null;
    return (
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: accentColor }}>
          Experience
        </h2>
        <div className="space-y-6">
          {experience.map((exp) => (
            <div key={exp.id} className={cardClass}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{exp.position}</h3>
                  <p className="text-gray-600">{exp.company} • {exp.location}</p>
                </div>
                <span className="text-sm text-gray-500 whitespace-nowrap">
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <ul className="space-y-2 text-gray-700">
                {exp.description.map((bullet, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-3 mt-1" style={{ color: accentColor }}>•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderEducation = () => {
    if (education.length === 0) return null;
    return (
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: accentColor }}>
          Education
        </h2>
        <div className="space-y-6">
          {education.map((edu) => (
            <div key={edu.id} className={cardClass}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{edu.school}</h3>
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
                <ul className="space-y-2 text-gray-700 mt-3">
                  {edu.description.map((bullet, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-3 mt-1" style={{ color: accentColor }}>•</span>
                      <span>{bullet}</span>
                    </li>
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
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: accentColor }}>
          Projects
        </h2>
        <div className="space-y-6">
          {projects.map((proj) => (
            <div key={proj.id} className={cardClass}>
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{proj.name}</h3>
                  {proj.description && <p className="text-gray-700 mt-2">{proj.description}</p>}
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
                    <div className="mt-4">
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link print:hidden font-medium"
                        style={{ color: accentColor }}
                      >
                        View Project →
                      </a>
                      <span className="hidden print:inline font-medium" style={{ color: accentColor }}>
                        {proj.link}
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-sm text-gray-500 ml-6 whitespace-nowrap">
                  {proj.startDate} – {proj.current ? 'Present' : proj.endDate}
                </span>
              </div>
              {proj.highlights.length > 0 && (
                <ul className="space-y-2 text-gray-700 mt-4">
                  {proj.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-3 mt-1" style={{ color: accentColor }}>•</span>
                      <span>{highlight}</span>
                    </li>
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
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: accentColor }}>
          Skills
        </h2>
        <div className={`${cardClass} grid grid-cols-2 md:grid-cols-3 gap-6`}>
          {skills.map((skill) => (
            <div key={skill.id} className="text-center">
              <div className="font-medium text-gray-800 mb-2">{skill.name}</div>
              <div className="flex justify-center text-xl" style={{ color: accentColor }}>
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className="mx-0.5">
                    {i < skill.level ? '★' : '☆'}
                  </span>
                ))}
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
          <section key={section.id} className="mb-8">
            <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: accentColor }}>
              {section.title}
            </h2>
            <div className={cardClass}>
              <ul className="space-y-3 text-gray-700">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-3 mt-1" style={{ color: accentColor }}>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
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
    <div className="max-w-4xl mx-auto space-y-6 px-6 py-8">
      {sectionOrder.map((sectionId) => {
        if (hiddenSections.includes(sectionId)) return null;
        const renderer = sectionRenderers[sectionId];
        return renderer ? renderer() : null;
      })}
    </div>
  );
};

export default CompactModernTemplate;