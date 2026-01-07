// src/components/editors/SummaryEditor.tsx
import { useResumeStore } from "../../store/resumeStore";

export default function SummaryEditor() {
  const { resumeData, updateSection } = useResumeStore();
  const { summary } = resumeData;

  const handleChange = (value: string) => {
    updateSection("summary", value);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between sticky top-0 bg-base-300 py-4 border-b border-base-300 -mx-6 px-6 z-10">
        <h3 className="text-xl font-bold">Professional Summary</h3>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">
            Write a concise summary of your professional experience, skills, and
            career goals.
          </span>
        </label>
        <textarea
          className="textarea textarea-bordered h-64 resize-none text-base leading-relaxed"
          placeholder="e.g.&#10;&#10;Results-driven software engineer with 5+ years of experience building scalable web applications using React, TypeScript, and Node.js. Specialized in frontend architecture, performance optimization, and leading cross-functional teams. Passionate about clean code, user experience, and mentoring junior developers. Seeking to bring technical expertise and leadership to innovative projects."
          value={summary}
          onChange={(e) => handleChange(e.target.value)}
        />
      </div>

      <div className="alert alert-info shadow-lg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          className="stroke-current shrink-0 w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          ></path>
        </svg>
        <div>
          <span className="font-medium">Tip:</span> Keep it 3–5 sentences. Focus
          on what you bring to employers.
        </div>
      </div>

      <div className="text-sm text-gray-500">
        <p>• Use action verbs (e.g., Built, Led, Improved)</p>
        <p>• Highlight key achievements and skills</p>
        <p>• Tailor it to the job you're applying for</p>
      </div>
    </div>
  );
}
