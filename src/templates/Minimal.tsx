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
    fontSize = 1.0,
    verticalSpacing = 1.0,
  } = data;

  // All sizes in pt units, scaled by fontSize
  const styles = {
    headerName: {
      fontSize: `${42 * fontSize}pt`,
      color: accentColor,
    },
    headerTitle: {
      fontSize: `${20 * fontSize}pt`,
    },
    contactInfo: {
      fontSize: `${11 * fontSize}pt`,
    },
    sectionHeading: {
      fontSize: `${20 * fontSize}pt`,
      color: accentColor,
    },
    subsectionHeading: {
      fontSize: `${18 * fontSize}pt`,
    },
    bodyText: {
      fontSize: `${12 * fontSize}pt`,
    },
    smallText: {
      fontSize: `${10 * fontSize}pt`,
    },
    techBadge: {
      fontSize: `${10 * fontSize}pt`,
    },
    starRating: {
      fontSize: `${16 * fontSize}pt`,
      color: accentColor,
    },
  };

  const sectionHeadingClass =
    "font-bold border-b border-gray-200 pb-[calc(8pt*var(--vs))] mb-[calc(20pt*var(--vs))] tracking-wide";

  // Strong print fix: forces Chrome to respect fontSize scaling
  const printStyles = `
    @media print {
      @page {
        size: A4 portrait;
        margin: 1cm;
      }
      body {
        zoom: ${fontSize * 100}%;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }
  `;

  const renderHeading = () => (
    <header key="heading" className={`text-center mb-[calc(36pt*var(--vs))]`}>
      <div style={styles.headerName} className="font-bold tracking-tight">
        {heading.name || 'Your Name'}
      </div>
      <div style={styles.headerTitle} className="mt-[calc(12pt*var(--vs))] text-gray-600">
        {heading.title || 'Professional Title'}
      </div>
      <div
        style={styles.contactInfo}
        className={`flex flex-wrap justify-center gap-x-6 gap-y-[calc(6pt*var(--vs))] mt-[calc(16pt*var(--vs))] text-gray-600`}
      >
        {heading.email && <div>{heading.email}</div>}
        {heading.phone && <div>{heading.phone}</div>}
        {heading.location && <div>{heading.location}</div>}
        {heading.linkedin && (
          <div>
            <a href={`https://${heading.linkedin}`} className="link print:hidden" style={{ color: accentColor }}>
              {heading.linkedin}
            </a>
            <div className="hidden print:inline" style={{ color: accentColor }}>
              {heading.linkedin}
            </div>
          </div>
        )}
        {heading.github && (
          <div>
            <a href={`https://${heading.github}`} className="link print:hidden" style={{ color: accentColor }}>
              {heading.github}
            </a>
            <div className="hidden print:inline" style={{ color: accentColor }}>
              {heading.github}
            </div>
          </div>
        )}
        {heading.website && (
          <div>
            <a
              href={heading.website.startsWith('http') ? heading.website : `https://${heading.website}`}
              className="link print:hidden"
              style={{ color: accentColor }}
            >
              {heading.website}
            </a>
            <div className="hidden print:inline" style={{ color: accentColor }}>
              {heading.website}
            </div>
          </div>
        )}
      </div>
    </header>
  );

  const renderSummary = () => (
    <section key="summary" className={`mb-[calc(28pt*var(--vs))]`}>
      <div style={styles.bodyText} className="text-gray-700 leading-relaxed whitespace-pre-wrap">
        {summary}
      </div>
    </section>
  );

  const renderExperience = () => (
    <section key="experience" className={`mb-[calc(28pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Experience
      </div>
      <div className={`space-y-[calc(20pt*var(--vs))]`}>
        {experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between items-start">
              <div>
                <div style={styles.subsectionHeading} className="font-semibold text-gray-900">
                  {exp.position}
                </div>
                <div style={styles.bodyText} className="text-gray-600 mt-[calc(4pt*var(--vs))]">
                  {exp.company}
                  {exp.location && ` • ${exp.location}`}
                </div>
              </div>
              <div style={styles.smallText} className="text-gray-500 whitespace-nowrap">
                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
              </div>
            </div>
            <ul className={`list-disc pl-5 mt-[calc(8pt*var(--vs))] space-y-[calc(4pt*var(--vs))] text-gray-700`}>
              {exp.description.map((bullet, i) => (
                <li key={i} style={styles.bodyText}>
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
    <section key="education" className={`mb-[calc(28pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Education
      </div>
      <div className={`space-y-[calc(20pt*var(--vs))]`}>
        {education.map((edu) => (
          <div key={edu.id}>
            <div className="flex justify-between items-start">
              <div>
                <div style={styles.subsectionHeading} className="font-semibold text-gray-900">
                  {edu.school}
                </div>
                <div style={styles.bodyText} className="text-gray-600 mt-[calc(4pt*var(--vs))]">
                  {edu.degree} in {edu.field}
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                </div>
              </div>
              <div style={styles.smallText} className="text-gray-500 whitespace-nowrap">
                {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
              </div>
            </div>
            {edu.description.length > 0 && (
              <ul className={`list-disc pl-5 mt-[calc(8pt*var(--vs))] space-y-[calc(4pt*var(--vs))] text-gray-700`}>
                {edu.description.map((bullet, i) => (
                  <li key={i} style={styles.bodyText}>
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
    <section key="projects" className={`mb-[calc(28pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Projects
      </div>
      <div className={`space-y-[calc(20pt*var(--vs))]`}>
        {projects.map((proj) => (
          <div key={proj.id}>
            <div className="flex justify-between items-start">
              <div>
                <div style={styles.subsectionHeading} className="font-semibold text-gray-900">
                  {proj.name}
                </div>
                <div style={styles.bodyText} className="text-gray-700 mt-[calc(4pt*var(--vs))]">
                  {proj.description}
                </div>
                {proj.technologies.length > 0 && (
                  <div className={`flex flex-wrap gap-2 mt-[calc(8pt*var(--vs))]`}>
                    {proj.technologies.map((tech, i) => (
                      <span
                        key={i}
                        style={{
                          backgroundColor: accentColor,
                          fontSize: styles.techBadge.fontSize,
                        }}
                        className="px-3 py-1 rounded-full text-white text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                {proj.link && (
                  <a
                    href={proj.link}
                    style={{ color: accentColor, ...styles.bodyText }}
                    className="mt-[calc(8pt*var(--vs))] inline-block font-medium"
                  >
                    View Project →
                  </a>
                )}
              </div>
              <div style={styles.smallText} className="text-gray-500 whitespace-nowrap">
                {proj.startDate} – {proj.current ? 'Present' : proj.endDate}
              </div>
            </div>
            {proj.highlights.length > 0 && (
              <ul className={`list-disc pl-5 mt-[calc(8pt*var(--vs))] space-y-[calc(4pt*var(--vs))] text-gray-700`}>
                {proj.highlights.map((highlight, i) => (
                  <li key={i} style={styles.bodyText}>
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
    <section key="skills" className={`mb-[calc(28pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Skills
      </div>
      <div className={`grid grid-cols-3 gap-x-[calc(16pt*var(--vs))] gap-y-[calc(12pt*var(--vs))]`}>
        {skills.map((skill) => (
          <div key={skill.id} className="flex items-center justify-between">
            <span style={styles.bodyText} className="font-medium text-gray-800">
              {skill.name}
            </span>
            <div style={styles.starRating} className="flex">
              {Array.from({ length: 5 }, (_, i) => (
                skill.level ? <span key={i} className="mx-0.5">
                  {i < skill.level ? '★' : '☆'}
                </span> : null
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderCustomSections = () => (
    <div key="customSections">
      {customSections.map((section) => (
        <section key={section.id} className={`mb-[calc(28pt*var(--vs))]`}>
          <div className={sectionHeadingClass} style={styles.sectionHeading}>
            {section.title}
          </div>
          <ul className={`list-disc pl-5 space-y-[calc(4pt*var(--vs))] text-gray-700`}>
            {section.items.map((item, i) => (
              <li key={i} style={styles.bodyText}>
                {item}
              </li>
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
      <style dangerouslySetInnerHTML={{ __html: printStyles }} />

      <div style={{ "--vs": verticalSpacing } as React.CSSProperties}>
        {sectionOrder.map((sectionId) => {
          if (hiddenSections.includes(sectionId)) return null;
          return sectionRenderers[sectionId]?.() ?? null;
        })}
      </div>
    </>
  );
};

export default MinimalTemplate;