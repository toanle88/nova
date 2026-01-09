// src/templates/CreativeFlow.tsx
import React, { type JSX } from 'react';
import type { ResumeData } from '../types/resume';

const CreativeFlowTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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

  const renderHeading = () => (
    <header className="text-center mb-16 pt-8">
      <h1
        className="text-6xl font-light mb-4 tracking-tight"
        style={{ color: accentColor }}
      >
        {heading.name || 'Your Name'}
      </h1>
      <h2 className="text-3xl font-normal text-gray-700 mb-10">
        {heading.title || 'Professional Title'}
      </h2>
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-gray-600">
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

  // Summary: NO title, just clean paragraph
  const renderSummary = () => {
    if (!summary) return null;
    return (
      <section className="mb-12">
        <p className="text-lg leading-relaxed text-gray-700 whitespace-pre-wrap max-w-3xl mx-auto">
          {summary}
        </p>
      </section>
    );
  };

  const renderExperience = () => {
    if (experience.length === 0) return null;
    return (
      <section className="mb-16">
        <h2
          className="text-3xl font-bold text-center mb-12"
          style={{ color: accentColor }}
        >
          Experience
        </h2>
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical timeline line */}
          <div
            className="absolute left-8 top-0 bottom-0 w-0.5"
            style={{ backgroundColor: accentColor + '40' }}
          />
          {experience.map((exp) => (
            <div key={exp.id} className="relative flex items-start mb-12">
              {/* Timeline dot */}
              <div
                className="absolute left-8 w-4 h-4 -translate-x-1/2 rounded-full border-4 border-white shadow-md z-10"
                style={{ backgroundColor: accentColor }}
              />
              <div className="ml-16 flex-1">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {exp.position}
                  </h3>
                  <span className="text-sm text-gray-500 whitespace-nowrap">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">
                  {exp.company} • {exp.location}
                </p>
                <ul className="space-y-2 text-gray-700">
                  {exp.description.map((bullet, i) => (
                    <li key={i} className="flex items-start">
                      <span
                        className="mr-3 mt-1 text-lg"
                        style={{ color: accentColor }}
                      >
                        ▸
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderEducation = () => {
    if (education.length === 0) return null;
    return (
      <section className="mb-16">
        <h2
          className="text-3xl font-bold text-center mb-12"
          style={{ color: accentColor }}
        >
          Education
        </h2>
        <div className="relative max-w-4xl mx-auto">
          <div
            className="absolute left-8 top-0 bottom-0 w-0.5"
            style={{ backgroundColor: accentColor + '40' }}
          />
          {education.map((edu) => (
            <div key={edu.id} className="relative flex items-start mb-12">
              <div
                className="absolute left-8 w-4 h-4 -translate-x-1/2 rounded-full border-4 border-white shadow-md z-10"
                style={{ backgroundColor: accentColor }}
              />
              <div className="ml-16 flex-1">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {edu.school}
                  </h3>
                  <span className="text-sm text-gray-500 whitespace-nowrap">
                    {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                  </span>
                </div>
                <p className="text-gray-600">
                  {edu.degree} in {edu.field}
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                </p>
                {edu.description.length > 0 && (
                  <ul className="mt-3 space-y-2 text-gray-700">
                    {edu.description.map((bullet, i) => (
                      <li key={i} className="flex items-start">
                        <span
                          className="mr-3 mt-1 text-lg"
                          style={{ color: accentColor }}
                        >
                          ▸
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderProjects = () => {
    if (projects.length === 0) return null;
    return (
      <section className="mb-16">
        <h2
          className="text-3xl font-bold text-center mb-12"
          style={{ color: accentColor }}
        >
          Projects
        </h2>
        <div className="space-y-12 max-w-4xl mx-auto">
          {projects.map((proj) => (
            <div key={proj.id}>
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {proj.name}
                  </h3>
                  {proj.description && (
                    <p className="text-gray-700 mt-2">{proj.description}</p>
                  )}
                  {proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {proj.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-sm rounded-full text-white"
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
                <span className="text-sm text-gray-500 ml-8 whitespace-nowrap">
                  {proj.startDate} – {proj.current ? 'Present' : proj.endDate}
                </span>
              </div>
              {proj.highlights.length > 0 && (
                <ul className="mt-4 space-y-2 text-gray-700 pl-6">
                  {proj.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start">
                      <span
                        className="mr-3 mt-1 text-lg"
                        style={{ color: accentColor }}
                      >
                        ▸
                      </span>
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
      <section className="mb-16">
        <h2
          className="text-3xl font-bold text-center mb-12"
          style={{ color: accentColor }}
        >
          Skills
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {skills.map((skill) => (
            <div key={skill.id} className="text-center">
              <div className="font-medium text-gray-800 mb-3">{skill.name}</div>
              <div className="flex justify-center text-2xl" style={{ color: accentColor }}>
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
          <section key={section.id} className="mb-16">
            <h2
              className="text-3xl font-bold text-center mb-10"
              style={{ color: accentColor }}
            >
              {section.title}
            </h2>
            <ul className="space-y-3 text-gray-700 max-w-3xl mx-auto pl-6">
              {section.items.map((item, i) => (
                <li key={i} className="flex items-start">
                  <span
                    className="mr-3 mt-1 text-lg"
                    style={{ color: accentColor }}
                  >
                    ▸
                  </span>
                  <span>{item}</span>
                </li>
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
    <div className="max-w-5xl mx-auto px-8 py-12">
      {sectionOrder.map((sectionId) => {
        if (hiddenSections.includes(sectionId)) return null;
        const renderer = sectionRenderers[sectionId];
        return renderer ? renderer() : null;
      })}
    </div>
  );
};

export default CreativeFlowTemplate;