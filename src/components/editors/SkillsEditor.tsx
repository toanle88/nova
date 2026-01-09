// src/components/editors/SkillsEditor.tsx
import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  DragOverlay,
  TouchSensor,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import { useResumeStore } from '../../store/resumeStore';
import { v4 as uuidv4 } from 'uuid';
import type { SkillItem } from '../../types/resume';

function SortableSkillItem({
  skill,
  onOpenDeleteModal,
}: {
  skill: SkillItem;
  onOpenDeleteModal: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: skill.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const { updateSection, resumeData } = useResumeStore();

  const handleUpdate = (field: 'name' | 'level', value: string | number | undefined) => {
    updateSection('skills', resumeData.skills.map((s) =>
      s.id === skill.id ? { ...s, [field]: value } : s
    ));
  };

  const levelLabels = ['No Level', 'Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert'];

  // Current level value: treat undefined or 0 as "no level" → index 0
  const currentLevelIndex = skill.level == null || skill.level === 0 ? 0 : skill.level;

  const toggleLevel = (lvl: number) => {
    // If clicking the currently selected level → turn it off (set to undefined)
    if (skill.level === lvl) {
      handleUpdate('level', undefined);
    } else {
      handleUpdate('level', lvl);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-4 p-4 bg-base-200 rounded-box hover:bg-base-300 transition-colors group"
    >
      {/* Drag Handle */}
      <div
        {...attributes}
        {...listeners}
        className="text-base-content/40 hover:text-base-content/80 cursor-grab active:cursor-grabbing select-none"
        aria-label="Drag to reorder"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </div>

      {/* Skill Name */}
      <input
        type="text"
        value={skill.name}
        onChange={(e) => handleUpdate('name', e.target.value)}
        className="input input-bordered flex-1 max-w-xs"
        placeholder="e.g. React"
      />

      {/* Proficiency Level */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-base-content/60 hidden sm:block">Level:</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4, 5].map((lvl) => (
            <button
              key={lvl}
              onClick={() => toggleLevel(lvl)}
              className={`w-8 h-8 rounded-full transition-all flex items-center justify-center text-sm font-medium ${
                currentLevelIndex === lvl
                  ? lvl === 0
                    ? 'bg-base-300 ring-2 ring-base-content/30 text-base-content/60'
                    : 'bg-primary text-primary-content'
                  : 'bg-base-300 hover:bg-base-100'
              }`}
              title={levelLabels[lvl]}
            >
              {lvl === 0 ? '−' : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Delete Button */}
      <button
        onClick={onOpenDeleteModal}
        className="btn btn-ghost btn-xs text-error opacity-0 group-hover:opacity-100 transition"
      >
        ×
      </button>
    </div>
  );
}

export default function SkillsEditor() {
  const { resumeData, updateSection } = useResumeStore();
  const { skills } = resumeData;

  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);
  const [activeDragId, setActiveDragId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveDragId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragId(null);
    if (!over || active.id === over.id) return;

    const oldIndex = skills.findIndex((s) => s.id === active.id);
    const newIndex = skills.findIndex((s) => s.id === over.id);
    updateSection('skills', arrayMove(skills, oldIndex, newIndex));
  };

  const activeSkill = skills.find((s) => s.id === activeDragId);

  const handleAddNew = () => {
    const newSkill: SkillItem = {
      id: uuidv4(),
      name: '',
      level: undefined, // Start with no level
    };
    updateSection('skills', [...skills, newSkill]);
  };

  const removeSkill = (id: string) => {
    updateSection('skills', skills.filter((s) => s.id !== id));
  };

  const openDeleteModal = (id: string) => {
    setDeleteCandidateId(id);
    const modal = document.getElementById('delete_skill_modal') as HTMLDialogElement;
    modal?.showModal();
  };

  const confirmDelete = () => {
    if (deleteCandidateId) removeSkill(deleteCandidateId);
    setDeleteCandidateId(null);
    const modal = document.getElementById('delete_skill_modal') as HTMLDialogElement;
    modal?.close();
  };

  const closeModal = () => {
    setDeleteCandidateId(null);
    const modal = document.getElementById('delete_skill_modal') as HTMLDialogElement;
    modal?.close();
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between sticky top-0 bg-base-300 py-4 border-b border-base-300 -mx-6 px-6 z-10">
        <h3 className="text-xl font-bold">Skills</h3>
        <button onClick={handleAddNew} className="btn btn-primary btn-sm">
          + Add Skill
        </button>
      </div>

      {skills.length === 0 ? (
        <div className="text-center py-16 bg-base-200 rounded-xl">
          <div className="text-6xl opacity-30 mb-4">🛠️</div>
          <p className="text-lg text-base-content/60 mb-6">No skills added yet</p>
          <button onClick={handleAddNew} className="btn btn-primary">
            Add Your First Skill
          </button>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={skills.map((s) => s.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-3">
              {skills.map((skill) => (
                <SortableSkillItem
                  key={skill.id}
                  skill={skill}
                  onOpenDeleteModal={() => openDeleteModal(skill.id)}
                />
              ))}
            </div>
          </SortableContext>

          <DragOverlay>
            {activeSkill ? (
              <div className="flex items-center gap-4 p-4 bg-base-200 rounded-box shadow-2xl opacity-90 cursor-grabbing">
                <div className="w-5 h-5" />
                <span className="font-medium">{activeSkill.name || 'Skill'}</span>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}

      {/* Delete Modal */}
      <dialog id="delete_skill_modal" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg text-error">Delete Skill?</h3>
          <p className="py-4">This action cannot be undone.</p>
          <div className="modal-action">
            <button onClick={closeModal} className="btn btn-ghost">Cancel</button>
            <button onClick={confirmDelete} className="btn btn-error">Delete</button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>

      <div className="alert alert-info mt-8">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <div>
          <span className="font-medium">Tip:</span> Click the buttons to set proficiency level.
          The "−" button means <strong>No Level</strong>. Click a selected level again to remove it.
          Drag using the ☰ handle to reorder.
        </div>
      </div>
    </div>
  );
}