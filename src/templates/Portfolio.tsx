// src/templates/Portfolio.tsx
import React, { type JSX } from "react";
import type { ResumeData } from "../types/resume";

const PortfolioTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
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
      fontSize: `${72 * fontSize}pt`,
      color: accentColor,
    },
    headerTitle: {
      fontSize: `${48 * fontSize}pt`,
    },
    contactInfo: {
      fontSize: `${24 * fontSize}pt`,
    },
    sectionHeading: {
      fontSize: `${60 * fontSize}pt`,
      color: accentColor,
    },
    projectName: {
      fontSize: `${48 * fontSize}pt`,
    },
    bodyText: {
      fontSize: `${24 * fontSize}pt`,
    },
    smallText: {
      fontSize: `${18 * fontSize}pt`,
    },
    techBadge: {
      fontSize: `${24 * fontSize}pt`,
    },
    buttonText: {
      fontSize: `${32 * fontSize}pt`,
    },
    starRating: {
      fontSize: `${56 * fontSize}pt`,
      color: accentColor,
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
    <header key="heading" className={`text-center py-[calc(80pt*var(--vs))] bg-gradient-to-b from-gray-50 to-white`}>
      <div style={styles.headerName} className="font-bold tracking-tight">
        {heading.name || "Your Name"}
      </div>
      <div style={styles.headerTitle} className="mt-[calc(24pt*var(--vs))] font-light text-gray-700">
        {heading.title || "Creative Professional"}
      </div>

      <div
        style={styles.contactInfo}
        className={`flex flex-wrap justify-center gap-x-12 gap-y-[calc(16pt*var(--vs))] mt-[calc(60pt*var(--vs))]`}
      >
        {heading.email && (
          <div>
            <a href={`mailto:${heading.email}`} className="link print:hidden" style={{ color: accentColor }}>
              {heading.email}
            </a>
            <div className="hidden print:inline" style={{ color: accentColor }}>
              {heading.email}
            </div>
          </div>
        )}
        {heading.location && <div className="text-gray-600">{heading.location}</div>}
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
              href={heading.website.startsWith("http") ? heading.website : `https://${heading.website}`}
              className="link print:hidden"
              style={{ color: accentColor }}
            >
              {heading.website}
            </a>
            <div className="hidden print:inline" style={{ color: accentColor }}>
              {heading.website.startsWith("http") ? heading.website : `https://${heading.website}`}
            </div>
          </div>
        )}
      </div>
    </header>
  );

  const renderSummary = () => (
    <section key="summary" className={`mb-[calc(96pt*var(--vs))] px-8`}>
      <div style={styles.bodyText} className="leading-relaxed text-gray-700 text-center max-w-5xl mx-auto whitespace-pre-wrap">
        {summary}
      </div>
    </section>
  );

  const renderProjects = () => (
    <section key="projects" className={`mb-[calc(96pt*var(--vs))]`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(80pt*var(--vs))]">
        Featured Work
      </div>
      <div className={`space-y-[calc(112pt*var(--vs))] max-w-4xl mx-auto px-8`}>
        {projects.map((proj) => (
          <article key={proj.id} className="text-center">
            <div style={styles.projectName} className="font-bold text-gray-900 mb-[calc(32pt*var(--vs))]">
              {proj.name}
            </div>

            <div style={styles.bodyText} className="text-gray-700 mb-[calc(48pt*var(--vs))] leading-relaxed max-w-4xl mx-auto">
              {proj.description}
            </div>

            {proj.technologies.length > 0 && (
              <div className={`flex flex-wrap justify-center gap-5 mb-[calc(48pt*var(--vs))]`}>
                {proj.technologies.map((tech, i) => (
                  <span
                    key={i}
                    style={{
                      backgroundColor: accentColor,
                      fontSize: styles.techBadge.fontSize,
                    }}
                    className="px-8 py-4 font-medium rounded-full text-white shadow-xl"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {proj.link && (
              <div className={`mb-[calc(48pt*var(--vs))]`}>
                <a
                  href={proj.link}
                  style={{ backgroundColor: accentColor }}
                  className="inline-block px-12 py-6 rounded-full shadow-2xl hover:shadow-xl transition text-white font-bold"
                >
                  <span style={styles.buttonText}>View Live Project →</span>
                </a>
                <div className="hidden print:block mt-[calc(24pt*var(--vs))]" style={{ color: accentColor }}>
                  {proj.link}
                </div>
              </div>
            )}

            {proj.highlights.length > 0 && (
              <ul className={`space-y-[calc(24pt*var(--vs))] text-left max-w-3xl mx-auto text-gray-700`}>
                {proj.highlights.map((highlight, i) => (
                  <li key={i} style={styles.bodyText} className="flex items-start">
                    <span className="mr-6 text-4xl" style={{ color: accentColor }}>✦</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            )}

            <div style={styles.smallText} className="text-gray-500 mt-[calc(64pt*var(--vs))] whitespace-nowrap">
              {proj.startDate} – {proj.current ? "Present" : proj.endDate}
            </div>
          </article>
        ))}
      </div>
    </section>
  );

  const renderSkills = () => (
    <section key="skills" className={`mb-[calc(96pt*var(--vs))] py-[calc(80pt*var(--vs))] bg-gray-50`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(64pt*var(--vs))]">
        Skills & Tools
      </div>
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-[calc(48pt*var(--vs))] max-w-5xl mx-auto px-8`}>
        {skills.map((skill) => (
          <div key={skill.id} className="text-center">
            <div style={styles.bodyText} className="font-semibold mb-[calc(24pt*var(--vs))] text-gray-800">
              {skill.name}
            </div>
            <div style={styles.starRating} className="flex justify-center">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className="mx-1">
                  {i < skill.level ? "★" : "☆"}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderExperience = () => (
    <section key="experience" className={`mb-[calc(96pt*var(--vs))] px-8`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(64pt*var(--vs))]">
        Experience
      </div>
      <div className={`space-y-[calc(64pt*var(--vs))] max-w-4xl mx-auto`}>
        {experience.map((exp) => (
          <div key={exp.id} className="text-center">
            <div style={styles.projectName} className="font-semibold text-gray-900">
              {exp.position}
            </div>
            <div style={styles.bodyText} className="italic text-gray-700 mt-[calc(12pt*var(--vs))]">
              {exp.company} • {exp.location}
            </div>
            <div style={styles.smallText} className="text-gray-500 mt-[calc(8pt*var(--vs))] whitespace-nowrap">
              {exp.startDate} – {exp.current ? "Present" : exp.endDate}
            </div>
            <ul className={`mt-[calc(40pt*var(--vs))] space-y-[calc(20pt*var(--vs))] text-gray-700 max-w-3xl mx-auto`}>
              {exp.description.map((bullet, i) => (
                <li key={i} style={styles.bodyText} className="flex items-start justify-center">
                  <span className="mr-6 text-3xl" style={{ color: accentColor }}>▹</span>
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
    <section key="education" className={`mb-[calc(96pt*var(--vs))] px-8`}>
      <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(64pt*var(--vs))]">
        Education
      </div>
      <div className={`space-y-[calc(48pt*var(--vs))] max-w-3xl mx-auto text-center`}>
        {education.map((edu) => (
          <div key={edu.id}>
            <div style={styles.projectName} className="font-semibold text-gray-900">
              {edu.school}
            </div>
            <div style={styles.bodyText} className="text-gray-700 mt-[calc(16pt*var(--vs))]">
              {edu.degree} in {edu.field}
              {edu.gpa && ` • GPA: ${edu.gpa}`}
            </div>
            <div style={styles.smallText} className="text-gray-500 mt-[calc(12pt*var(--vs))] whitespace-nowrap">
              {edu.startDate} – {edu.current ? "Present" : edu.endDate}
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderCustomSections = () => (
    <div key="customSections">
      {customSections.map((section) => (
        <section key={section.id} className={`mb-[calc(96pt*var(--vs))] px-8`}>
          <div style={styles.sectionHeading} className="font-bold text-center mb-[calc(64pt*var(--vs))]">
            {section.title}
          </div>
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-[calc(48pt*var(--vs))] max-w-5xl mx-auto`}>
            {section.items.map((item, i) => (
              <div
                key={i}
                className="text-center p-[calc(40pt*var(--vs))] bg-white rounded-3xl shadow-2xl"
              >
                <div style={styles.bodyText} className="text-gray-700">{item}</div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );

  const sectionRenderers: Record<string, () => JSX.Element | null> = {
    heading: renderHeading,
    summary: renderSummary,
    projects: renderProjects,
    skills: renderSkills,
    experience: renderExperience,
    education: renderEducation,
    customSections: renderCustomSections,
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: printStyles }} />

      <div className="min-h-screen bg-white" style={{ "--vs": verticalSpacing } as React.CSSProperties}>
        {sectionOrder.map((sectionId) => {
          if (hiddenSections.includes(sectionId)) return null;
          return sectionRenderers[sectionId]?.() ?? null;
        })}
      </div>
    </>
  );
};

export default PortfolioTemplate;