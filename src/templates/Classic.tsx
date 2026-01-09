// src/templates/Classic.tsx
import React, { type JSX } from "react";
import type { ResumeData } from "../types/resume";

const ClassicTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
      color: accentColor,
      fontSize: `${48 * fontSize}pt`,
    },
    headerTitle: {
      fontSize: `${18 * fontSize}pt`,
    },
    contactInfo: {
      fontSize: `${11 * fontSize}pt`,
    },
    sectionHeading: {
      fontSize: `${20 * fontSize}pt`,
      color: accentColor,
    },
    subsectionHeading: {
      fontSize: `${14 * fontSize}pt`,
    },
    bodyText: {
      fontSize: `${11 * fontSize}pt`,
    },
    smallText: {
      fontSize: `${10 * fontSize}pt`,
    },
    techBadge: {
      fontSize: `${10 * fontSize}pt`,
    },
  };

  const sectionHeadingClass =
    "font-bold border-b-2 border-gray-300 pb-[calc(8pt*var(--vs))] mb-[calc(6pt*var(--vs))] tracking-wide";

  // Strong print fix: forces Chrome to respect your fontSize scaling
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
    <header key="heading" className={`text-center mb-[calc(24pt*var(--vs))]`}>
      <div style={styles.headerName} className="font-bold tracking-tight">
        {heading.name || "Your Name"}
      </div>
      <div style={styles.headerTitle} className="mt-[calc(12pt*var(--vs))] text-gray-700">
        {heading.title}
      </div>
      <div
        style={styles.contactInfo}
        className={`flex flex-wrap justify-center gap-x-6 gap-y-[calc(6pt*var(--vs))] mt-[calc(8pt*var(--vs))] text-gray-600`}
      >
        {heading.email && <div>{heading.email}</div>}
        {heading.phone && <div>{heading.phone}</div>}
        {heading.location && <div>{heading.location}</div>}
        {heading.linkedin && (
          <div>
            <a href={`https://${heading.linkedin}`} className="link print:hidden">
              {heading.linkedin}
            </a>
            <div className="hidden print:inline link">{heading.linkedin}</div>
          </div>
        )}
        {heading.github && (
          <div>
            <a href={`https://${heading.github}`} className="link print:hidden">
              {heading.github}
            </a>
            <div className="hidden print:inline link">{heading.github}</div>
          </div>
        )}
        {heading.website && (
          <div>
            <a href={`https://${heading.website}`} className="link print:hidden">
              {heading.website}
            </a>
            <div className="hidden print:inline link">{heading.website}</div>
          </div>
        )}
      </div>
    </header>
  );

  const renderSummary = () => (
    <section key="summary" className={`mb-[calc(18pt*var(--vs))]`}>
      <div style={styles.bodyText} className="text-gray-700 leading-relaxed whitespace-pre-wrap">
        {summary}
      </div>
    </section>
  );

  const renderExperience = () => (
    <section key="experience" className={`mb-[calc(18pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Experience
      </div>
      <div className={`space-y-[calc(16pt*var(--vs))]`}>
        {experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between items-baseline">
              <div>
                <div style={styles.subsectionHeading} className="font-bold">
                  {exp.position}
                </div>
                <div style={styles.bodyText} className="text-gray-600">
                  {exp.company} • {exp.location}
                </div>
              </div>
              <div style={styles.smallText} className="text-gray-500 whitespace-nowrap">
                {exp.startDate} - {exp.current ? "Present" : exp.endDate}
              </div>
            </div>
            <ul className={`list-disc pl-6 mt-[calc(6pt*var(--vs))] space-y-[calc(3pt*var(--vs))] text-gray-700`}>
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
    <section key="education" className={`mb-[calc(18pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Education
      </div>
      <div className={`space-y-[calc(16pt*var(--vs))]`}>
        {education.map((edu) => (
          <div key={edu.id}>
            <div className="flex justify-between items-baseline">
              <div>
                <div style={styles.subsectionHeading} className="font-bold">
                  {edu.school}
                </div>
                <div style={styles.bodyText} className="text-gray-600">
                  {edu.degree} in {edu.field}
                </div>
                {edu.gpa && (
                  <div style={styles.smallText} className="text-gray-500">
                    GPA: {edu.gpa}
                  </div>
                )}
              </div>
              <div style={styles.smallText} className="text-gray-500 whitespace-nowrap">
                {edu.startDate} - {edu.current ? "Present" : edu.endDate}
              </div>
            </div>
            <ul className={`list-disc pl-6 mt-[calc(6pt*var(--vs))] space-y-[calc(3pt*var(--vs))] text-gray-700`}>
              {edu.description.map((bullet, i) => (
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

  const renderProjects = () => (
    <section key="projects" className={`mb-[calc(18pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Projects
      </div>
      <div className={`space-y-[calc(16pt*var(--vs))]`}>
        {projects.map((proj) => (
          <div key={proj.id}>
            <div className="flex justify-between items-baseline">
              <div>
                <div style={styles.subsectionHeading} className="font-bold">
                  {proj.name}
                </div>
                <div style={styles.bodyText} className="text-gray-600">
                  {proj.description}
                </div>
                <div className={`flex flex-wrap gap-2 mt-[calc(4pt*var(--vs))]`}>
                  {proj.technologies.map((tech, i) => (
                    <div
                      key={i}
                      style={{
                        backgroundColor: accentColor,
                        fontSize: styles.techBadge.fontSize,
                      }}
                      className="px-3 py-1 rounded text-white"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
              <div style={styles.smallText} className="text-gray-500 whitespace-nowrap">
                {proj.startDate} - {proj.current ? "Present" : proj.endDate}
              </div>
            </div>
            <ul className={`list-disc pl-6 mt-[calc(6pt*var(--vs))] space-y-[calc(3pt*var(--vs))] text-gray-700`}>
              {proj.highlights.map((highlight, i) => (
                <li key={i} style={styles.bodyText}>
                  {highlight}
                </li>
              ))}
            </ul>
            {proj.link && (
              <a href={proj.link} style={styles.bodyText} className="link mt-[calc(6pt*var(--vs))] block">
                View Project
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  const renderSkills = () => (
    <section key="skills" className={`mb-[calc(18pt*var(--vs))]`}>
      <div className={sectionHeadingClass} style={styles.sectionHeading}>
        Skills
      </div>
      <div className={`grid grid-cols-3 gap-[calc(12pt*var(--vs))]`}>
        {skills.map((skill) => (
          <div key={skill.id} className={`space-y-[calc(4pt*var(--vs))]`}>
            <div className="flex justify-between" style={styles.smallText}>
              <div className="font-medium">{skill.name}</div>
              {skill.level ? <div className="text-gray-500">{levelLabels[skill.level - 1]}</div> : null}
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
        <section key={section.id} className={`mb-[calc(18pt*var(--vs))]`}>
          <div className={sectionHeadingClass} style={styles.sectionHeading}>
            {section.title}
          </div>
          <ul className={`list-disc pl-6 space-y-[calc(3pt*var(--vs))] text-gray-700`}>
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
      {/* Forces Chrome to respect fontSize changes in print/PDF */}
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

export default ClassicTemplate;