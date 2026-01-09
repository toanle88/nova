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
      fontSize: `${13 * fontSize}pt`,
    },
    sectionHeading: {
      fontSize: `${28 * fontSize}pt`,
      color: accentColor,
    },
    subsectionHeading: {
      fontSize: `${22 * fontSize}pt`,
    },
    bodyText: {
      fontSize: `${14 * fontSize}pt`,
    },
    smallText: {
      fontSize: `${12 * fontSize}pt`,
    },
    techBadge: {
      fontSize: `${11 * fontSize}pt`,
    },
  };

  const sectionHeadingClass =
    "font-serif font-bold pb-[calc(12pt*var(--vs))] mb-[calc(32pt*var(--vs))] border-b-2 tracking-wide";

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
    <header key="heading" className={`text-center mb-[calc(64pt*var(--vs))] pb-[calc(40pt*var(--vs))] border-b-2 border-gray-300`}>
      <div style={styles.headerName} className="font-serif">
        {heading.name || 'Your Name'}
      </div>
      <div style={styles.headerTitle} className="mt-[calc(16pt*var(--vs))] italic text-gray-700">
        {heading.title || 'Academic Title'}
      </div>
      <div
        style={styles.contactInfo}
        className={`mt-[calc(32pt*var(--vs))] space-y-[calc(8pt*var(--vs))] text-gray-700`}
      >
        {heading.email && <div>{heading.email}</div>}
        {heading.phone && <div>{heading.phone}</div>}
        {heading.location && <div>{heading.location}</div>}
        <div className={`flex flex-wrap justify-center gap-x-8 gap-y-[calc(8pt*var(--vs))]`}>
          {heading.linkedin && (
            <div>
              <a href={`https://${heading.linkedin}`} className="link print:hidden" style={{ color: accentColor }}>
                {heading.linkedin}
              </a>
              <div className="hidden print:inline" style={{ color: accentColor }}>
                https://{heading.linkedin}
              </div>
            </div>
          )}
          {heading.github && (
            <div>
              <a href={`https://${heading.github}`} className="link print:hidden" style={{ color: accentColor }}>
                {heading.github}
              </a>
              <div className="hidden print:inline" style={{ color: accentColor }}>
                https://{heading.github}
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
                {heading.website.startsWith('http') ? heading.website : `https://${heading.website}`}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );

  const renderSummary = () => (
    <section key="summary" className={`mb-[calc(48pt*var(--vs))] max-w-4xl mx-auto`}>
      <div style={styles.bodyText} className="leading-relaxed text-gray-700 whitespace-pre-wrap text-justify">
        {summary}
      </div>
    </section>
  );

  const renderEducation = () => (
    <section key="education" className={`mb-[calc(48pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={{ ...styles.sectionHeading, borderColor: accentColor }}>
        Education
      </div>
      <div className={`space-y-[calc(40pt*var(--vs))]`}>
        {education.map((edu) => (
          <div key={edu.id}>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div style={styles.subsectionHeading} className="font-serif font-semibold text-gray-900">
                  {edu.degree} in {edu.field}
                </div>
                <div style={styles.bodyText} className="italic text-gray-700 mt-[calc(4pt*var(--vs))]">
                  {edu.school}
                </div>
                {edu.gpa && (
                  <div style={styles.bodyText} className="text-gray-600 mt-[calc(4pt*var(--vs))]">
                    GPA: {edu.gpa}
                  </div>
                )}
              </div>
              <div style={styles.smallText} className="text-gray-600 whitespace-nowrap">
                {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
              </div>
            </div>
            {edu.description.length > 0 && (
              <ul className={`mt-[calc(12pt*var(--vs))] space-y-[calc(6pt*var(--vs))] text-gray-700 pl-6 list-disc`}>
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

  const renderExperience = () => (
    <section key="experience" className={`mb-[calc(48pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={{ ...styles.sectionHeading, borderColor: accentColor }}>
        Research & Professional Experience
      </div>
      <div className={`space-y-[calc(40pt*var(--vs))]`}>
        {experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div style={styles.subsectionHeading} className="font-semibold text-gray-900">
                  {exp.position}
                </div>
                <div style={styles.bodyText} className="italic text-gray-700 mt-[calc(4pt*var(--vs))]">
                  {exp.company}{exp.location && `, ${exp.location}`}
                </div>
              </div>
              <div style={styles.smallText} className="text-gray-600 whitespace-nowrap">
                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
              </div>
            </div>
            <ul className={`mt-[calc(12pt*var(--vs))] space-y-[calc(6pt*var(--vs))] text-gray-700 pl-6 list-disc`}>
              {exp.description.map((bullet, i) => (
                <li key={i} style={styles.bodyText}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );

  const renderProjects = () => (
    <section key="projects" className={`mb-[calc(48pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={{ ...styles.sectionHeading, borderColor: accentColor }}>
        Research Projects
      </div>
      <div className={`space-y-[calc(40pt*var(--vs))]`}>
        {projects.map((proj) => (
          <div key={proj.id}>
            <div style={styles.subsectionHeading} className="font-semibold text-gray-900">
              {proj.name}
            </div>
            <div style={styles.smallText} className="text-gray-600 mt-[calc(4pt*var(--vs))] italic">
              {proj.startDate} – {proj.current ? 'Present' : proj.endDate}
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
                    className="px-3 py-1 rounded text-white text-xs font-medium"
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
                className="mt-[calc(12pt*var(--vs))] inline-block"
              >
                Project Link →
              </a>
            )}
            {proj.highlights.length > 0 && (
              <ul className={`mt-[calc(12pt*var(--vs))] space-y-[calc(6pt*var(--vs))] text-gray-700 pl-6 list-disc`}>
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
    <section key="skills" className={`mb-[calc(48pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={{ ...styles.sectionHeading, borderColor: accentColor }}>
        Technical Skills
      </div>
      <div className={`grid grid-cols-2 gap-[calc(24pt*var(--vs))]`}>
        {skills.map((skill) => (
          <div key={skill.id} className={`space-y-[calc(6pt*var(--vs))]`}>
            <div className="flex justify-between" style={styles.smallText}>
              <span className="font-medium text-gray-800">{skill.name}</span>
              {skill.level ? <span className="text-gray-600">{levelLabels[skill.level - 1]}</span> : null}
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
        <section key={section.id} className={`mb-[calc(48pt*var(--vs))]`}>
          <div className={sectionHeadingClass} style={{ ...styles.sectionHeading, borderColor: accentColor }}>
            {section.title}
          </div>
          <ol className={`space-y-[calc(12pt*var(--vs))] text-gray-700 list-decimal pl-8`}>
            {section.items.map((item, i) => (
              <li key={i} style={styles.bodyText} className="pl-2">
                {item}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );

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
    <>
      <style dangerouslySetInnerHTML={{ __html: printStyles }} />

      <div className="max-w-4xl mx-auto px-10 py-12 font-serif leading-relaxed" style={{ "--vs": verticalSpacing } as React.CSSProperties}>
        {sectionOrder.map((sectionId) => {
          if (hiddenSections.includes(sectionId)) return null;
          return sectionRenderers[sectionId]?.() ?? null;
        })}
      </div>
    </>
  );
};

export default AcademicTemplate;