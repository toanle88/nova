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
    fontSize = 1.0,
    verticalSpacing = 1.0,
  } = data;

  // All sizes in pt units, scaled by fontSize
  const styles = {
    headerName: {
      fontSize: `${60 * fontSize}pt`,
      color: accentColor,
    },
    headerTitle: {
      fontSize: `${36 * fontSize}pt`,
    },
    contactInfo: {
      fontSize: `${12 * fontSize}pt`,
    },
    sectionHeading: {
      fontSize: `${36 * fontSize}pt`,
      color: accentColor,
    },
    subsectionHeading: {
      fontSize: `${24 * fontSize}pt`,
    },
    bodyText: {
      fontSize: `${14 * fontSize}pt`,
    },
    smallText: {
      fontSize: `${11 * fontSize}pt`,
    },
    techBadge: {
      fontSize: `${12 * fontSize}pt`,
    },
    starRating: {
      fontSize: `${28 * fontSize}pt`,
      color: accentColor,
    },
    timelineDot: {
      width: `${16 * fontSize}pt`,
      height: `${16 * fontSize}pt`,
    },
  };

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
    <header key="heading" className={`text-center mb-[calc(64pt*var(--vs))] pt-[calc(32pt*var(--vs))]`}>
      <div style={styles.headerName} className="font-light tracking-tight">
        {heading.name || 'Your Name'}
      </div>
      <div style={styles.headerTitle} className="mt-[calc(16pt*var(--vs))] font-normal text-gray-700">
        {heading.title || 'Professional Title'}
      </div>
      <div
        style={styles.contactInfo}
        className={`flex flex-wrap justify-center gap-x-8 gap-y-[calc(8pt*var(--vs))] mt-[calc(40pt*var(--vs))] text-gray-600`}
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
    <section key="summary" className={`mb-[calc(48pt*var(--vs))]`}>
      <div style={styles.bodyText} className="leading-relaxed text-gray-700 whitespace-pre-wrap max-w-3xl mx-auto">
        {summary}
      </div>
    </section>
  );

  const renderExperience = () => (
    <section key="experience" className={`mb-[calc(64pt*var(--vs))]`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(48pt*var(--vs))]">
        Experience
      </div>
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical timeline line */}
        <div
          className="absolute left-8 top-0 bottom-0 w-0.5"
          style={{ backgroundColor: accentColor + '40' }}
        />
        {experience.map((exp) => (
          <div key={exp.id} className={`relative flex items-start mb-[calc(48pt*var(--vs))]`}>
            {/* Timeline dot */}
            <div
              className="absolute left-8 -translate-x-1/2 rounded-full border-4 border-white shadow-md z-10"
              style={{ ...styles.timelineDot, backgroundColor: accentColor }}
            />
            <div className="ml-16 flex-1">
              <div className="flex justify-between items-baseline mb-[calc(8pt*var(--vs))]">
                <div style={styles.subsectionHeading} className="font-semibold text-gray-900">
                  {exp.position}
                </div>
                <div style={styles.smallText} className="text-gray-500 whitespace-nowrap">
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </div>
              </div>
              <div style={styles.bodyText} className="text-gray-600 mb-[calc(12pt*var(--vs))]">
                {exp.company} • {exp.location}
              </div>
              <ul className={`space-y-[calc(8pt*var(--vs))] text-gray-700`}>
                {exp.description.map((bullet, i) => (
                  <li key={i} style={styles.bodyText} className="flex items-start">
                    <span className="mr-3 mt-0.5 text-lg" style={{ color: accentColor }}>▸</span>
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

  const renderEducation = () => (
    <section key="education" className={`mb-[calc(64pt*var(--vs))]`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(48pt*var(--vs))]">
        Education
      </div>
      <div className="relative max-w-4xl mx-auto">
        <div
          className="absolute left-8 top-0 bottom-0 w-0.5"
          style={{ backgroundColor: accentColor + '40' }}
        />
        {education.map((edu) => (
          <div key={edu.id} className={`relative flex items-start mb-[calc(48pt*var(--vs))]`}>
            <div
              className="absolute left-8 -translate-x-1/2 rounded-full border-4 border-white shadow-md z-10"
              style={{ ...styles.timelineDot, backgroundColor: accentColor }}
            />
            <div className="ml-16 flex-1">
              <div className="flex justify-between items-baseline mb-[calc(8pt*var(--vs))]">
                <div style={styles.subsectionHeading} className="font-semibold text-gray-900">
                  {edu.school}
                </div>
                <div style={styles.smallText} className="text-gray-500 whitespace-nowrap">
                  {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                </div>
              </div>
              <div style={styles.bodyText} className="text-gray-600">
                {edu.degree} in {edu.field}
                {edu.gpa && ` • GPA: ${edu.gpa}`}
              </div>
              {edu.description.length > 0 && (
                <ul className={`mt-[calc(12pt*var(--vs))] space-y-[calc(8pt*var(--vs))] text-gray-700`}>
                  {edu.description.map((bullet, i) => (
                    <li key={i} style={styles.bodyText} className="flex items-start">
                      <span className="mr-3 mt-0.5 text-lg" style={{ color: accentColor }}>▸</span>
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

  const renderProjects = () => (
    <section key="projects" className={`mb-[calc(64pt*var(--vs))]`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(48pt*var(--vs))]">
        Projects
      </div>
      <div className={`space-y-[calc(48pt*var(--vs))] max-w-4xl mx-auto`}>
        {projects.map((proj) => (
          <div key={proj.id}>
            <div className="flex justify-between items-start mb-[calc(16pt*var(--vs))]">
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
                        className="px-3 py-1 rounded-full text-white"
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
              <div style={styles.smallText} className="text-gray-500 ml-8 whitespace-nowrap">
                {proj.startDate} – {proj.current ? 'Present' : proj.endDate}
              </div>
            </div>
            {proj.highlights.length > 0 && (
              <ul className={`mt-[calc(16pt*var(--vs))] space-y-[calc(8pt*var(--vs))] text-gray-700 pl-6`}>
                {proj.highlights.map((highlight, i) => (
                  <li key={i} style={styles.bodyText} className="flex items-start">
                    <span className="mr-3 mt-0.5 text-lg" style={{ color: accentColor }}>▸</span>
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
    <section key="skills" className={`mb-[calc(64pt*var(--vs))]`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(48pt*var(--vs))]">
        Skills
      </div>
      <div className={`grid grid-cols-3  gap-[calc(32pt*var(--vs))] max-w-4xl mx-auto`}>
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
        <section key={section.id} className={`mb-[calc(64pt*var(--vs))]`}>
          <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(40pt*var(--vs))]">
            {section.title}
          </div>
          <ul className={`space-y-[calc(12pt*var(--vs))] text-gray-700 max-w-3xl mx-auto pl-6`}>
            {section.items.map((item, i) => (
              <li key={i} style={styles.bodyText} className="flex items-start">
                <span className="mr-3 mt-0.5 text-lg" style={{ color: accentColor }}>▸</span>
                <span>{item}</span>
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

      <div className="max-w-5xl mx-auto px-8 py-12" style={{ "--vs": verticalSpacing } as React.CSSProperties}>
        {sectionOrder.map((sectionId) => {
          if (hiddenSections.includes(sectionId)) return null;
          return sectionRenderers[sectionId]?.() ?? null;
        })}
      </div>
    </>
  );
};

export default CreativeFlowTemplate;