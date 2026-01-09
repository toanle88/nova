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
    fontSize = 1.0,
    verticalSpacing = 1.0,
  } = data;

  // All sizes in pt units, scaled by fontSize
  const styles = {
    headerName: {
      fontSize: `${48 * fontSize}pt`,
      color: accentColor,
    },
    headerTitle: {
      fontSize: `${24 * fontSize}pt`,
    },
    contactInfo: {
      fontSize: `${12 * fontSize}pt`,
    },
    sectionHeading: {
      fontSize: `${28 * fontSize}pt`,
      color: accentColor,
    },
    subsectionHeading: {
      fontSize: `${20 * fontSize}pt`,
    },
    bodyText: {
      fontSize: `${13 * fontSize}pt`,
    },
    smallText: {
      fontSize: `${11 * fontSize}pt`,
    },
    techBadge: {
      fontSize: `${11 * fontSize}pt`,
    },
    starRating: {
      fontSize: `${20 * fontSize}pt`,
      color: accentColor,
    },
  };

  const cardClass = 'p-[calc(24pt*var(--vs))] bg-white rounded-xl shadow-sm border border-gray-100';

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
      .shadow-sm {
        box-shadow: none !important;
      }
    }
  `;

  const renderHeading = () => (
    <header key="heading" className={`${cardClass} text-center mb-[calc(32pt*var(--vs))] border-b-4`} style={{ borderColor: accentColor }}>
      <div style={styles.headerName} className="font-bold">
        {heading.name || 'Your Name'}
      </div>
      <div style={styles.headerTitle} className="mt-[calc(12pt*var(--vs))] text-gray-700">
        {heading.title || 'Professional Title'}
      </div>
      <div
        style={styles.contactInfo}
        className={`grid grid-cols-1 sm:grid-cols-3 gap-[calc(16pt*var(--vs))] mt-[calc(24pt*var(--vs))] text-gray-600`}
      >
        {heading.email && <div className="text-center">{heading.email}</div>}
        {heading.phone && <div className="text-center">{heading.phone}</div>}
        {heading.location && <div className="text-center">{heading.location}</div>}
        {heading.linkedin && (
          <div className="text-center">
            <a href={`https://${heading.linkedin}`} className="link print:hidden" style={{ color: accentColor }}>
              {heading.linkedin}
            </a>
            <div className="hidden print:inline" style={{ color: accentColor }}>
              {heading.linkedin}
            </div>
          </div>
        )}
        {heading.github && (
          <div className="text-center">
            <a href={`https://${heading.github}`} className="link print:hidden" style={{ color: accentColor }}>
              {heading.github}
            </a>
            <div className="hidden print:inline" style={{ color: accentColor }}>
              {heading.github}
            </div>
          </div>
        )}
        {heading.website && (
          <div className="text-center">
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
    <section key="summary" className={`${cardClass} mb-[calc(32pt*var(--vs))]`}>
      <div style={styles.bodyText} className="text-gray-700 leading-relaxed whitespace-pre-wrap">
        {summary}
      </div>
    </section>
  );

  const renderExperience = () => (
    <section key="experience" className={`mb-[calc(40pt*var(--vs))]`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(24pt*var(--vs))]">
        Experience
      </div>
      <div className={`space-y-[calc(24pt*var(--vs))]`}>
        {experience.map((exp) => (
          <div key={exp.id} className={cardClass}>
            <div className="flex justify-between items-start mb-[calc(12pt*var(--vs))]">
              <div>
                <div style={styles.subsectionHeading} className="font-semibold text-gray-900">
                  {exp.position}
                </div>
                <div style={styles.bodyText} className="text-gray-600 mt-[calc(4pt*var(--vs))]">
                  {exp.company} • {exp.location}
                </div>
              </div>
              <div style={styles.smallText} className="text-gray-500 whitespace-nowrap">
                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
              </div>
            </div>
            <ul className={`space-y-[calc(8pt*var(--vs))] text-gray-700`}>
              {exp.description.map((bullet, i) => (
                <li key={i} style={styles.bodyText} className="flex items-start">
                  <span className="mr-3 mt-0.5" style={{ color: accentColor }}>•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );

  const renderEducation = () => (
    <section key="education" className={`mb-[calc(40pt*var(--vs))]`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(24pt*var(--vs))]">
        Education
      </div>
      <div className={`space-y-[calc(24pt*var(--vs))]`}>
        {education.map((edu) => (
          <div key={edu.id} className={cardClass}>
            <div className="flex justify-between items-start mb-[calc(12pt*var(--vs))]">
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
              <ul className={`space-y-[calc(8pt*var(--vs))] text-gray-700 mt-[calc(12pt*var(--vs))]`}>
                {edu.description.map((bullet, i) => (
                  <li key={i} style={styles.bodyText} className="flex items-start">
                    <span className="mr-3 mt-0.5" style={{ color: accentColor }}>•</span>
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

  const renderProjects = () => (
    <section key="projects" className={`mb-[calc(40pt*var(--vs))]`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(24pt*var(--vs))]">
        Projects
      </div>
      <div className={`space-y-[calc(24pt*var(--vs))]`}>
        {projects.map((proj) => (
          <div key={proj.id} className={cardClass}>
            <div className="flex justify-between items-start mb-[calc(12pt*var(--vs))]">
              <div className="flex-1">
                <div style={styles.subsectionHeading} className="font-semibold text-gray-900">
                  {proj.name}
                </div>
                {proj.description && (
                  <div style={styles.bodyText} className="text-gray-700 mt-[calc(8pt*var(--vs))]">
                    {proj.description}
                  </div>
                )}
                {proj.technologies.length > 0 && (
                  <div className={`flex flex-wrap gap-2 mt-[calc(12pt*var(--vs))]`}>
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
                    className="mt-[calc(16pt*var(--vs))] inline-block font-medium"
                  >
                    View Project →
                  </a>
                )}
              </div>
              <div style={styles.smallText} className="text-gray-500 ml-6 whitespace-nowrap">
                {proj.startDate} – {proj.current ? 'Present' : proj.endDate}
              </div>
            </div>
            {proj.highlights.length > 0 && (
              <ul className={`space-y-[calc(8pt*var(--vs))] text-gray-700 mt-[calc(16pt*var(--vs))]`}>
                {proj.highlights.map((highlight, i) => (
                  <li key={i} style={styles.bodyText} className="flex items-start">
                    <span className="mr-3 mt-0.5" style={{ color: accentColor }}>•</span>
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

  const renderSkills = () => (
    <section key="skills" className={`mb-[calc(40pt*var(--vs))]`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(24pt*var(--vs))]">
        Skills
      </div>
      <div className={`${cardClass} grid grid-cols-3  gap-[calc(24pt*var(--vs))]`}>
        {skills.map((skill) => (
          <div key={skill.id} className="text-center">
            <div style={styles.bodyText} className="font-medium text-gray-800 mb-[calc(12pt*var(--vs))]">
              {skill.name}
            </div>
            <div style={styles.starRating} className="flex justify-center">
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
        <section key={section.id} className={`mb-[calc(40pt*var(--vs))]`}>
          <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(24pt*var(--vs))]">
            {section.title}
          </div>
          <div className={cardClass}>
            <ul className={`space-y-[calc(12pt*var(--vs))] text-gray-700`}>
              {section.items.map((item, i) => (
                <li key={i} style={styles.bodyText} className="flex items-start">
                  <span className="mr-3 mt-0.5" style={{ color: accentColor }}>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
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

      <div className="max-w-4xl mx-auto px-6 py-8" style={{ "--vs": verticalSpacing } as React.CSSProperties}>
        {sectionOrder.map((sectionId) => {
          if (hiddenSections.includes(sectionId)) return null;
          return sectionRenderers[sectionId]?.() ?? null;
        })}
      </div>
    </>
  );
};

export default CompactModernTemplate;