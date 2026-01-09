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
  } = data;

  const renderHeading = () => (
    <header className="text-center py-20 bg-gradient-to-b from-gray-50 to-white">
      <h1
        className="text-7xl font-bold mb-6 tracking-tight"
        style={{ color: accentColor }}
      >
        {heading.name || "Your Name"}
      </h1>
      <h2 className="text-4xl font-light text-gray-700 mb-12">
        {heading.title || "Creative Professional"}
      </h2>

      <div className="flex flex-wrap justify-center gap-12 text-4xl mb-10">
        {heading.email && (
          <div>
            <a
              href={`mailto:${heading.email}`}
              style={{ color: accentColor }}
              className="hover:scale-110 transition print:hidden"
            >
              ✉
            </a>
            <span
              className="hidden print:inline text-sm"
              style={{ color: accentColor }}
            >
              {heading.email}
            </span>
          </div>
        )}
        {heading.linkedin && (
          <div>
            <a
              href={`https://${heading.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="print:hidden hover:scale-110 transition"
              style={{ color: accentColor }}
            >
              💼
            </a>
            <span
              className="hidden print:inline text-sm"
              style={{ color: accentColor }}
            >
              https://{heading.linkedin}
            </span>
          </div>
        )}
        {heading.github && (
          <div>
            <a
              href={`https://${heading.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="print:hidden hover:scale-110 transition"
              style={{ color: accentColor }}
            >
              🐙
            </a>
            <span
              className="hidden print:inline text-sm"
              style={{ color: accentColor }}
            >
              https://{heading.github}
            </span>
          </div>
        )}
        {heading.website && (
          <div>
            <a
              href={
                heading.website.startsWith("http")
                  ? heading.website
                  : `https://${heading.website}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="print:hidden hover:scale-110 transition"
              style={{ color: accentColor }}
            >
              🌐
            </a>
            <span
              className="hidden print:inline text-sm"
              style={{ color: accentColor }}
            >
              {heading.website.startsWith("http")
                ? heading.website
                : `https://${heading.website}`}
            </span>
          </div>
        )}
      </div>

      <div className="text-lg text-gray-600">
        {heading.location && <span>📍 {heading.location}</span>}
      </div>
    </header>
  );

  // Summary: NO title, clean centered paragraph
  const renderSummary = () => {
    if (!summary) return null;
    return (
      <section className="mb-24 px-8">
        <p className="text-2xl leading-relaxed text-gray-700 text-center max-w-5xl mx-auto whitespace-pre-wrap">
          {summary}
        </p>
      </section>
    );
  };

  const renderProjects = () => {
    if (projects.length === 0) return null;
    return (
      <section className="mb-24">
        <h2
          className="text-5xl font-bold text-center mb-20"
          style={{ color: accentColor }}
        >
          Featured Work
        </h2>
        <div className="space-y-28 max-w-4xl mx-auto px-8">
          {projects.map((proj) => (
            <article key={proj.id} className="text-center">
              <h3 className="text-4xl font-bold mb-8 text-gray-900">
                {proj.name}
              </h3>

              <p className="text-2xl text-gray-700 mb-12 leading-relaxed max-w-4xl mx-auto">
                {proj.description}
              </p>

              {proj.technologies.length > 0 && (
                <div className="flex flex-wrap justify-center gap-5 mb-12">
                  {proj.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-8 py-4 text-xl font-medium rounded-full text-white shadow-xl"
                      style={{ backgroundColor: accentColor }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {proj.link && (
                <div className="mb-12">
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-12 py-6 text-2xl font-bold rounded-full shadow-2xl hover:shadow-xl transition"
                    style={{ backgroundColor: accentColor, color: "white" }}
                  >
                    View Live Project →
                  </a>
                  <span
                    className="hidden print:block mt-6 text-xl"
                    style={{ color: accentColor }}
                  >
                    {proj.link}
                  </span>
                </div>
              )}

              {proj.highlights.length > 0 && (
                <ul className="space-y-6 text-left max-w-3xl mx-auto text-xl text-gray-700">
                  {proj.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start">
                      <span
                        className="mr-6 text-4xl"
                        style={{ color: accentColor }}
                      >
                        ✦
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              <p className="text-lg text-gray-500 mt-16 whitespace-nowrap">
                {proj.startDate} – {proj.current ? "Present" : proj.endDate}
              </p>
            </article>
          ))}
        </div>
      </section>
    );
  };

  const renderSkills = () => {
    if (skills.length === 0) return null;
    return (
      <section className="mb-24 py-20 bg-gray-50">
        <h2
          className="text-5xl font-bold text-center mb-16"
          style={{ color: accentColor }}
        >
          Skills & Tools
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 max-w-5xl mx-auto px-8">
          {skills.map((skill) => (
            <div key={skill.id} className="text-center">
              <div className="text-3xl font-semibold mb-6 text-gray-800">
                {skill.name}
              </div>
              <div
                className="flex justify-center text-5xl"
                style={{ color: accentColor }}
              >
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
  };

  const renderExperience = () => {
    if (experience.length === 0) return null;
    return (
      <section className="mb-24 px-8">
        <h2
          className="text-5xl font-bold text-center mb-16"
          style={{ color: accentColor }}
        >
          Experience
        </h2>
        <div className="space-y-16 max-w-4xl mx-auto">
          {experience.map((exp) => (
            <div key={exp.id} className="text-center">
              <h3 className="text-3xl font-semibold text-gray-900">
                {exp.position}
              </h3>
              <p className="text-2xl italic text-gray-700 mt-3">
                {exp.company} • {exp.location}
              </p>
              <p className="text-xl text-gray-500 mt-2 whitespace-nowrap">
                {exp.startDate} – {exp.current ? "Present" : exp.endDate}
              </p>
              <ul className="mt-10 space-y-5 text-xl text-gray-700 max-w-3xl mx-auto">
                {exp.description.map((bullet, i) => (
                  <li key={i} className="flex items-start justify-center">
                    <span
                      className="mr-6 text-3xl"
                      style={{ color: accentColor }}
                    >
                      ▹
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderEducation = () => {
    if (education.length === 0) return null;
    return (
      <section className="mb-24 px-8">
        <h2
          className="text-5xl font-bold text-center mb-16"
          style={{ color: accentColor }}
        >
          Education
        </h2>
        <div className="space-y-12 max-w-3xl mx-auto text-center">
          {education.map((edu) => (
            <div key={edu.id}>
              <h3 className="text-3xl font-semibold text-gray-900">
                {edu.school}
              </h3>
              <p className="text-2xl text-gray-700 mt-4">
                {edu.degree} in {edu.field}
                {edu.gpa && ` • GPA: ${edu.gpa}`}
              </p>
              <p className="text-xl text-gray-500 mt-3 whitespace-nowrap">
                {edu.startDate} – {edu.current ? "Present" : edu.endDate}
              </p>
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
          <section key={section.id} className="mb-24 px-8">
            <h2
              className="text-5xl font-bold text-center mb-16"
              style={{ color: accentColor }}
            >
              {section.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {section.items.map((item, i) => (
                <div
                  key={i}
                  className="text-center p-10 bg-white rounded-3xl shadow-2xl"
                >
                  <p className="text-xl text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </>
    );
  };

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
    <div className="min-h-screen bg-white">
      {sectionOrder.map((sectionId) => {
        if (hiddenSections.includes(sectionId)) return null;
        const renderer = sectionRenderers[sectionId];
        return renderer ? renderer() : null;
      })}
    </div>
  );
};

export default PortfolioTemplate;
