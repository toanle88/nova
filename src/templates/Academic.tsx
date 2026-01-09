// src/templates/Academic.tsx
import React, { type JSX } from 'react';
import type { ResumeData } from '../types/resume';

const AcademicTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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

  const sectionHeadingClass = 'text-2xl font-serif font-bold mb-6 pb-3 border-b-2 tracking-wide';

  const renderHeading = () => (
    <header className="text-center mb-16 pb-10 border-b-2 border-gray-300">
      <h1 className="text-5xl font-serif mb-4" style={{ color: accentColor }}>
        {heading.name || 'Your Name'}
      </h1>
      <h2 className="text-2xl italic text-gray-700 mb-8">
        {heading.title || 'Academic Title'}
      </h2>
      <div className="space-y-2 text-gray-700">
        {heading.email && <p>Email: {heading.email}</p>}
        {heading.phone && <p>Phone: {heading.phone}</p>}
        {heading.location && <p>Location: {heading.location}</p>}

        <div className="flex flex-wrap justify-center gap-8 mt-4 text-sm">
          {heading.linkedin && (
            <div>
              <a
                href={`https://${heading.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link print:hidden underline"
                style={{ color: accentColor }}
              >
                LinkedIn: {heading.linkedin}
              </a>
              <span className="hidden print:inline">
                LinkedIn: https://{heading.linkedin}
              </span>
            </div>
          )}
          {heading.github && (
            <div>
              <a
                href={`https://${heading.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link print:hidden underline"
                style={{ color: accentColor }}
              >
                GitHub: {heading.github}
              </a>
              <span className="hidden print:inline">
                GitHub: https://{heading.github}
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
                className="link print:hidden underline"
                style={{ color: accentColor }}
              >
                Website: {heading.website}
              </a>
              <span className="hidden print:inline">
                Website:{' '}
                {heading.website.startsWith('http')
                  ? heading.website
                  : `https://${heading.website}`}
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );

  // Summary: NO title, just clean paragraph
  const renderSummary = () => {
    if (!summary) return null;
    return (
      <section className="mb-12 max-w-4xl mx-auto">
        <p className="text-lg leading-relaxed text-gray-700 whitespace-pre-wrap text-justify">
          {summary}
        </p>
      </section>
    );
  };

  const renderEducation = () => {
    if (education.length === 0) return null;
    return (
      <section className="mb-12">
        <h2 className={sectionHeadingClass} style={{ color: accentColor, borderColor: accentColor }}>
          Education
        </h2>
        <div className="space-y-10">
          {education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-serif font-semibold text-gray-900">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="text-lg italic text-gray-700 mt-1">{edu.school}</p>
                  {edu.gpa && <p className="text-gray-600 mt-1">GPA: {edu.gpa}</p>}
                </div>
                <span className="text-gray-600 whitespace-nowrap">
                  {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                </span>
              </div>
              {edu.description.length > 0 && (
                <ul className="mt-4 space-y-2 text-gray-700 pl-6">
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

  const renderExperience = () => {
    if (experience.length === 0) return null;
    return (
      <section className="mb-12">
        <h2 className={sectionHeadingClass} style={{ color: accentColor, borderColor: accentColor }}>
          Research & Professional Experience
        </h2>
        <div className="space-y-10">
          {experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {exp.position}
                  </h3>
                  <p className="text-lg italic text-gray-700 mt-1">
                    {exp.company}{exp.location && `, ${exp.location}`}
                  </p>
                </div>
                <span className="text-gray-600 whitespace-nowrap">
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-gray-700 pl-6">
                {exp.description.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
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
        <h2 className={sectionHeadingClass} style={{ color: accentColor, borderColor: accentColor }}>
          Research Projects
        </h2>
        <div className="space-y-10">
          {projects.map((proj) => (
            <div key={proj.id}>
              <h3 className="text-xl font-semibold text-gray-900">{proj.name}</h3>
              <p className="text-gray-700 mt-2 italic whitespace-nowrap">
                {proj.startDate} – {proj.current ? 'Present' : proj.endDate}
              </p>
              {proj.description && <p className="text-gray-700 mt-3">{proj.description}</p>}
              {proj.technologies.length > 0 && (
                <p className="text-sm text-gray-600 mt-2">
                  <strong>Technologies:</strong> {proj.technologies.join(', ')}
                </p>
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
                    Project Link →
                  </a>
                  <span className="hidden print:inline" style={{ color: accentColor }}>
                    {proj.link}
                  </span>
                </div>
              )}
              {proj.highlights.length > 0 && (
                <ul className="mt-4 space-y-2 text-gray-700 pl-6">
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
        <h2 className={sectionHeadingClass} style={{ color: accentColor, borderColor: accentColor }}>
          Technical Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill) => (
            <div key={skill.id}>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-800">{skill.name}</span>
                <span className="text-sm text-gray-600">
                  {['Beginner', 'Intermediate', 'Advanced', 'Expert', 'Master'][skill.level - 1]}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded h-2">
                <div
                  className="h-2 rounded"
                  style={{ width: `${skill.level * 20}%`, backgroundColor: accentColor }}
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
            <h2 className={sectionHeadingClass} style={{ color: accentColor, borderColor: accentColor }}>
              {section.title}
            </h2>
            <ol className="space-y-4 text-gray-700 list-decimal pl-8">
              {section.items.map((item, i) => (
                <li key={i} className="pl-2">
                  {item}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </>
    );
  };

  const sectionRenderers: Record<string, () => JSX.Element | null> = {
    heading: renderHeading,
    summary: renderSummary,
    education: renderEducation,
    experience: renderExperience,
    projects: renderProjects,
    skills: renderSkills,
    customSections: renderCustomSections,
  };

  return (
    <div className="max-w-4xl mx-auto px-10 py-12 font-serif text-base leading-relaxed">
      {sectionOrder.map((sectionId) => {
        if (hiddenSections.includes(sectionId)) return null;
        const renderer = sectionRenderers[sectionId];
        return renderer ? renderer() : null;
      })}
    </div>
  );
};

export default AcademicTemplate;