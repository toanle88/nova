import { describe, it, expect, beforeEach } from 'vitest';
import { useResumeStore } from '../store/resumeStore';

describe('resumeStore', () => {
  beforeEach(() => {
    useResumeStore.getState().reset();
  });

  it('should update section data', () => {
    const { updateSection } = useResumeStore.getState();
    updateSection('summary', 'New Summary');
    expect(useResumeStore.getState().resumeData.summary).toBe('New Summary');
  });

  it('should add and remove experience items', () => {
    const { addExperience, removeExperience } = useResumeStore.getState();
    const newItem = {
      id: '1',
      company: 'Test Co',
      position: 'Dev',
      location: 'SF',
      startDate: '2023-01',
      endDate: 'Present',
      current: true,
      description: ['Built stuff'],
    };

    addExperience(newItem);
    expect(useResumeStore.getState().resumeData.experience).toContainEqual(newItem);

    removeExperience('1');
    expect(useResumeStore.getState().resumeData.experience).not.toContainEqual(newItem);
  });

  it('should handle template changes', () => {
    const { setTemplate } = useResumeStore.getState();
    setTemplate('elegant');
    expect(useResumeStore.getState().resumeData.template).toBe('elegant');
  });

  it('should handle accent color changes', () => {
    const { setAccentColor } = useResumeStore.getState();
    setAccentColor('#FF0000');
    expect(useResumeStore.getState().resumeData.accentColor).toBe('#FF0000');
  });
});
