// src/templates/Bold.tsx
import React, { type JSX } from "react";
import type { ResumeData } from "../types/resume";

const BoldTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
      fontSize: `${56 * fontSize}pt`,
      color: accentColor,
    },
    headerTitle: {
      fontSize: `${32 * fontSize}pt`,
    },
    contactInfo: {
      fontSize: `${16 * fontSize}pt`,
    },
    sectionHeading: {
      fontSize: `${28 * fontSize}pt`,
    },
    subsectionHeading: {
      fontSize: `${28 * fontSize}pt`,
    },
    companyLine: {
      fontSize: `${22 * fontSize}pt`,
    },
    bodyText: {
      fontSize: `${14 * fontSize}pt`,
    },
    dateText: {
      fontSize: `${16 * fontSize}pt`,
    },
    techBadge: {
      fontSize: `${14 * fontSize}pt`,
    },
  };

  const sectionHeadingClass =
    "font-bold border-b-4 border-black pb-[calc(12pt*var(--vs))] mb-[calc(32pt*var(--vs))] uppercase tracking-wider text-black";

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
    <header key="heading" className={`text-center mb-[calc(48pt*var(--vs))]`}>
      <div style={styles.headerName} className="font-bold uppercase tracking-tight">
        {heading.name || "Your Name"}
      </div>
      <div style={styles.headerTitle} className="mt-[calc(24pt*var(--vs))] font-bold text-black">
        {heading.title || "Professional Title"}
      </div>
      <div
        style={styles.contactInfo}
        className={`flex flex-wrap justify-center gap-x-8 gap-y-[calc(12pt*var(--vs))] mt-[calc(32pt*var(--vs))] font-medium text-black`}
      >
        {heading.email && <div>{heading.email}</div>}
        {heading.phone && <div>{heading.phone}</div>}
        {heading.location && <div>{heading.location}</div>}
        {heading.linkedin && (
          <div>
            <a
              href={`https://${heading.linkedin}`}
              className="link print:hidden"
              style={{ color: accentColor }}
            >
              {heading.linkedin}
            </a>
            <div className="hidden print:inline" style={{ color: accentColor }}>
              {heading.linkedin}
            </div>
          </div>
        )}
        {heading.github && (
          <div>
            <a
              href={`https://${heading.github}`}
              className="link print:hidden"
              style={{ color: accentColor }}
            >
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
              href={heading.website.startsWith("http") ? heading.website : `https://${heading.website}`}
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
      <div style={styles.bodyText} className="leading-relaxed text-black whitespace-pre-wrap">
        {summary}
      </div>
    </section>
  );

  const renderExperience = () => (
    <section key="experience" className={`mb-[calc(40pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Experience
      </div>
      <div className={`space-y-[calc(32pt*var(--vs))]`}>
        {experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between items-start">
              <div>
                <div style={styles.subsectionHeading} className="font-bold text-black">
                  {exp.position}
                </div>
                <div style={styles.companyLine} className="font-semibold text-black mt-[calc(6pt*var(--vs))]">
                  {exp.company}
                  {exp.location && ` • ${exp.location}`}
                </div>
              </div>
              <div style={styles.dateText} className="font-medium text-black whitespace-nowrap">
                {exp.startDate} – {exp.current ? "Present" : exp.endDate}
              </div>
            </div>
            <ul className={`list-none pl-0 mt-[calc(12pt*var(--vs))] space-y-[calc(8pt*var(--vs))]`}>
              {exp.description.map((bullet, i) => (
                <li key={i} style={styles.bodyText} className="text-black relative pl-8">
                  <span className="absolute left-0 top-0 text-3xl leading-none">•</span>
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
    <section key="education" className={`mb-[calc(40pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Education
      </div>
      <div className={`space-y-[calc(32pt*var(--vs))]`}>
        {education.map((edu) => (
          <div key={edu.id}>
            <div className="flex justify-between items-start">
              <div>
                <div style={styles.subsectionHeading} className="font-bold text-black">
                  {edu.school}
                </div>
                <div style={styles.companyLine} className="font-semibold text-black mt-[calc(6pt*var(--vs))]">
                  {edu.degree} in {edu.field}
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                </div>
              </div>
              <div style={styles.dateText} className="font-medium text-black whitespace-nowrap">
                {edu.startDate} – {edu.current ? "Present" : edu.endDate}
              </div>
            </div>
            {edu.description.length > 0 && (
              <ul className={`list-none pl-0 mt-[calc(12pt*var(--vs))] space-y-[calc(8pt*var(--vs))]`}>
                {edu.description.map((bullet, i) => (
                  <li key={i} style={styles.bodyText} className="text-black relative pl-8">
                    <span className="absolute left-0 top-0 text-3xl leading-none">•</span>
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
    <section key="projects" className={`mb-[calc(40pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Projects
      </div>
      <div className={`space-y-[calc(32pt*var(--vs))]`}>
        {projects.map((proj) => (
          <div key={proj.id}>
            <div className="flex justify-between items-start">
              <div>
                <div style={styles.subsectionHeading} className="font-bold text-black">
                  {proj.name}
                </div>
                <div style={styles.bodyText} className="text-black mt-[calc(8pt*var(--vs))]">
                  {proj.description}
                </div>
                {proj.technologies.length > 0 && (
                  <div className={`flex flex-wrap gap-3 mt-[calc(12pt*var(--vs))]`}>
                    {proj.technologies.map((tech, i) => (
                      <span
                        key={i}
                        style={{
                          backgroundColor: accentColor,
                          fontSize: styles.techBadge.fontSize,
                        }}
                        className="px-4 py-2 text-white font-bold rounded"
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
                    className="mt-[calc(12pt*var(--vs))] inline-block font-bold"
                  >
                    View Project →
                  </a>
                )}
              </div>
              <div style={styles.dateText} className="font-medium text-black whitespace-nowrap">
                {proj.startDate} – {proj.current ? "Present" : proj.endDate}
              </div>
            </div>
            {proj.highlights.length > 0 && (
              <ul className={`list-none pl-0 mt-[calc(12pt*var(--vs))] space-y-[calc(8pt*var(--vs))]`}>
                {proj.highlights.map((highlight, i) => (
                  <li key={i} style={styles.bodyText} className="text-black relative pl-8">
                    <span className="absolute left-0 top-0 text-3xl leading-none">•</span>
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
    <section key="skills" className={`mb-[calc(40pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Skills
      </div>
      <div className={`grid grid-cols-2 gap-[calc(24pt*var(--vs))]`}>
        {skills.map((skill) => (
          <div key={skill.id} className={`space-y-[calc(8pt*var(--vs))]`}>
            <div className="flex justify-between items-center">
              <span style={styles.subsectionHeading} className="font-bold text-black">
                {skill.name}
              </span>
              {skill.level ? <span style={styles.dateText} className="font-bold text-black">
                {levelLabels[skill.level - 1]}
              </span> : null}
            </div>
            {skill.level ? <progress
              style={{ color: accentColor }}
              className="progress progress-primary w-full h-5"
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
          <ul className={`list-none pl-0 space-y-[calc(12pt*var(--vs))]`}>
            {section.items.map((item, i) => (
              <li key={i} style={styles.bodyText} className="text-black relative pl-8">
                <span className="absolute left-0 top-0 text-3xl leading-none">•</span>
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

export default BoldTemplate;