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
    fontSize = 1.0,
    verticalSpacing = 1.0,
  } = data;

  const levelLabels = ['Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert'];

  // All sizes in pt units, scaled by fontSize
  const styles = {
    headerName: {
      fontSize: `${52 * fontSize}pt`,
      color: accentColor,
    },
    headerTitle: {
      fontSize: `${28 * fontSize}pt`,
    },
    contactInfo: {
      fontSize: `${12 * fontSize}pt`,
    },
    sectionHeading: {
      fontSize: `${26 * fontSize}pt`,
      color: accentColor,
    },
    subsectionHeading: {
      fontSize: `${22 * fontSize}pt`,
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
  };

  const sectionHeadingClass =
    "font-bold pb-[calc(12pt*var(--vs))] mb-[calc(24pt*var(--vs))] relative after:absolute after:bottom-0 after:left-0 after:h-1 after:w-20 after:bg-current";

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
    <header key="heading" className={`text-center mb-[calc(48pt*var(--vs))] pb-[calc(32pt*var(--vs))] border-b border-gray-200`}>
      <div style={styles.headerName} className="font-bold">
        {heading.name || 'Your Name'}
      </div>
      <div style={styles.headerTitle} className="mt-[calc(16pt*var(--vs))] font-light text-gray-700">
        {heading.title || 'Professional Title'}
      </div>
      <div
        style={styles.contactInfo}
        className={`flex flex-wrap justify-center gap-x-8 gap-y-[calc(8pt*var(--vs))] mt-[calc(24pt*var(--vs))] text-gray-600`}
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
    <section key="summary" className={`mb-[calc(40pt*var(--vs))]`}>
      <div style={styles.bodyText} className="leading-relaxed text-gray-700 whitespace-pre-wrap">
        {summary}
      </div>
    </section>
  );

  const renderExperience = () => (
    <section key="experience" className={`mb-[calc(40pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Professional Experience
      </div>
      <div className={`space-y-[calc(32pt*var(--vs))]`}>
        {experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between items-start mb-[calc(12pt*var(--vs))]">
              <div>
                <div style={styles.subsectionHeading} className="font-bold text-gray-900">
                  {exp.position}
                </div>
                <div style={styles.bodyText} className="text-gray-600 mt-[calc(4pt*var(--vs))]">
                  {exp.company} • {exp.location}
                </div>
              </div>
              <div style={styles.smallText} className="font-medium text-gray-500 whitespace-nowrap">
                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
              </div>
            </div>
            <ul className={`space-y-[calc(8pt*var(--vs))] text-gray-700`}>
              {exp.description.map((bullet, i) => (
                <li key={i} style={styles.bodyText} className="flex items-start">
                  <span className="mr-3 mt-0.5" style={{ color: accentColor }}>→</span>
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
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Education
      </div>
      <div className={`space-y-[calc(28pt*var(--vs))]`}>
        {education.map((edu) => (
          <div key={edu.id}>
            <div className="flex justify-between mb-[calc(8pt*var(--vs))]">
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
              <ul className={`list-disc pl-6 mt-[calc(8pt*var(--vs))] space-y-[calc(4pt*var(--vs))] text-gray-700`}>
                {edu.description.map((bullet, i) => (
                  <li key={i} style={styles.bodyText}>{bullet}</li>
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
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Key Projects
      </div>
      <div className={`space-y-[calc(28pt*var(--vs))]`}>
        {projects.map((proj) => (
          <div key={proj.id}>
            <div className="flex justify-between mb-[calc(8pt*var(--vs))]">
              <div className="flex-1">
                <div style={styles.subsectionHeading} className="font-semibold text-gray-900">
                  {proj.name}
                </div>
                {proj.description && (
                  <div style={styles.bodyText} className="text-gray-600 mt-[calc(4pt*var(--vs))]">
                    {proj.description}
                  </div>
                )}
                {proj.technologies.length > 0 && (
                  <div className={`flex flex-wrap gap-2 mt-[calc(8pt*var(--vs))]`}>
                    {proj.technologies.map((tech, i) => (
                      <span
                        key={i}
                        style={{
                          backgroundColor: `${accentColor}20`,
                          color: accentColor,
                          border: `1px solid ${accentColor}`,
                          fontSize: styles.techBadge.fontSize,
                        }}
                        className="px-3 py-1 rounded-full text-xs font-medium"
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
                    className="mt-[calc(12pt*var(--vs))] inline-block font-medium"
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
              <ul className={`list-disc pl-6 mt-[calc(12pt*var(--vs))] space-y-[calc(4pt*var(--vs))] text-gray-700`}>
                {proj.highlights.map((highlight, i) => (
                  <li key={i} style={styles.bodyText}>{highlight}</li>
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
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Core Competencies
      </div>
      <div className={`grid grid-cols-2 gap-[calc(20pt*var(--vs))]`}>
        {skills.map((skill) => (
          <div key={skill.id} className={`space-y-[calc(6pt*var(--vs))]`}>
            <div className="flex justify-between" style={styles.smallText}>
              <span className="font-medium text-gray-800">{skill.name}</span>
              {skill.level ? <span className="text-gray-500">{levelLabels[skill.level - 1]}</span> : null}
            </div>
            {skill.level ? <progress
              style={{ color: accentColor }}
              className="progress progress-primary w-full"
              value={skill.level * 20}
              max="100"
            /> : null}
          </div>
        ))}
      </div>
    </section>
  );

  const renderCustomSections = () => (
    <div key="customSections">
      {customSections.map((section) => (
        <section key={section.id} className={`mb-[calc(40pt*var(--vs))]`}>
          <div className={sectionHeadingClass} style={styles.sectionHeading}>
            {section.title}
          </div>
          <ul className={`list-disc pl-6 space-y-[calc(6pt*var(--vs))] text-gray-700`}>
            {section.items.map((item, i) => (
              <li key={i} style={styles.bodyText}>{item}</li>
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

      <div className="max-w-4xl mx-auto px-8 py-12" style={{ "--vs": verticalSpacing } as React.CSSProperties}>
        {sectionOrder.map((sectionId) => {
          if (hiddenSections.includes(sectionId)) return null;
          return sectionRenderers[sectionId]?.() ?? null;
        })}
      </div>
    </>
  );
};

export default ExecutiveTemplate;