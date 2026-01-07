// src/components/editors/HeadingEditor.tsx
import { useResumeStore } from '../../store/resumeStore';

export default function HeadingEditor() {
  const { resumeData, updateSection } = useResumeStore();
  const { heading } = resumeData;

  const handleChange = (field: keyof typeof heading, value: string) => {
    updateSection('heading', {
      ...heading,
      [field]: value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between sticky top-0 bg-base-300 py-4 border-b border-base-300 -mx-6 px-6 z-10">
        <h3 className="text-xl font-bold">Personal Information</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">
            <span className="label-text font-medium">Full Name</span>
          </label>
          <input
            type="text"
            placeholder="John Doe"
            value={heading.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-medium">Professional Title</span>
          </label>
          <input
            type="text"
            placeholder="Software Engineer"
            value={heading.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-medium">Email</span>
          </label>
          <input
            type="email"
            placeholder="john@example.com"
            value={heading.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-medium">Phone</span>
          </label>
          <input
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={heading.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-medium">Location</span>
          </label>
          <input
            type="text"
            placeholder="San Francisco, CA"
            value={heading.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-medium">LinkedIn</span>
          </label>
          <input
            type="text"
            placeholder="linkedin.com/in/johndoe"
            value={heading.linkedin}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-medium">GitHub</span>
          </label>
          <input
            type="text"
            placeholder="github.com/johndoe"
            value={heading.github}
            onChange={(e) => handleChange('github', e.target.value)}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-medium">Website</span>
          </label>
          <input
            type="text"
            placeholder="johndoe.dev"
            value={heading.website}
            onChange={(e) => handleChange('website', e.target.value)}
            className="input input-bordered w-full"
          />
        </div>
      </div>

      <div className="alert alert-info mt-6">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <span>Changes appear instantly in the preview on the left!</span>
      </div>
    </div>
  );
}