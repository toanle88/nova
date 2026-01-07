// src/components/editors/ExperienceEditor.tsx
import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type  DragStartEvent,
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
import type { ExperienceItem } from '../../types/resume';

function SortableExperienceCard({
  exp,
  isEditing,
  onToggleEdit,
  onOpenDeleteModal,
}: {
  exp: ExperienceItem;
  isEditing: boolean;
  onToggleEdit: () => void;
  onOpenDeleteModal: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: exp.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const { updateSection } = useResumeStore();

  const handleUpdate = (field: keyof ExperienceItem, value: any) => {
    updateSection('experience', resumeData.experience.map((item) =>
      item.id === exp.id ? { ...item, [field]: value } : item
    ));
  };

  const handleAddBullet = () => {
    updateSection('experience', resumeData.experience.map((item) =>
      item.id === exp.id
        ? { ...item, description: [...item.description, ''] }
        : item
    ));
  };

  const handleUpdateBullet = (index: number, value: string) => {
    updateSection('experience', resumeData.experience.map((item) =>
      item.id === exp.id
        ? {
            ...item,
            description: item.description.map((b, i) => (i === index ? value : b)),
          }
        : item
    ));
  };

  const handleRemoveBullet = (index: number) => {
    updateSection('experience', resumeData.experience.map((item) =>
      item.id === exp.id
        ? { ...item, description: item.description.filter((_, i) => i !== index) }
        : item
    ));
  };

  const { resumeData } = useResumeStore();

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`card border transition-shadow ${
        isEditing
          ? 'border-primary shadow-xl bg-base-100'
          : 'border-base-300 bg-base-200 shadow-sm hover:shadow-md'
      }`}
    >
      <div className="card-body p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-base-300/50">
          <div className="flex items-start gap-4">
            {/* Drag Handle */}
            <div
              {...attributes}
              {...listeners}
              className="mt-1.5 text-base-content/40 hover:text-base-content/80 cursor-grab active:cursor-grabbing select-none"
              aria-label="Drag to reorder"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>

            <div>
              <h4 className="text-lg font-bold text-base-content">
                {exp.position || <span className="opacity-50 italic">Position title</span>}
              </h4>
              <p className="text-base-content/70">
                {exp.company || <span className="opacity-50 italic">Company</span>}
                {exp.location && ` • ${exp.location}`}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onToggleEdit}
              className={`btn btn-sm ${isEditing ? 'btn-primary' : 'btn-ghost'}`}
            >
              {isEditing ? 'Done' : 'Edit'}
            </button>
            <button onClick={onOpenDeleteModal} className="btn btn-sm btn-error btn-outline">
              Delete
            </button>
          </div>
        </div>

        {/* Editing Form */}
        {isEditing && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label"><span className="label-text font-medium">Position</span></label>
                <input
                  type="text"
                  value={exp.position}
                  onChange={(e) => handleUpdate('position', e.target.value)}
                  className="input input-bordered w-full"
                  placeholder="Senior Frontend Developer"
                />
              </div>
              <div>
                <label className="label"><span className="label-text font-medium">Company</span></label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => handleUpdate('company', e.target.value)}
                  className="input input-bordered w-full"
                  placeholder="Tech Corp"
                />
              </div>
              <div>
                <label className="label"><span className="label-text font-medium">Location</span></label>
                <input
                  type="text"
                  value={exp.location}
                  onChange={(e) => handleUpdate('location', e.target.value)}
                  className="input input-bordered w-full"
                  placeholder="Remote"
                />
              </div>
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="label"><span className="label-text font-medium">Start Date</span></label>
                  <input
                    type="month"
                    value={exp.startDate}
                    onChange={(e) => handleUpdate('startDate', e.target.value)}
                    className="input input-bordered w-full"
                  />
                </div>
                <div className="flex-1">
                  <label className="label"><span className="label-text font-medium">End Date</span></label>
                  <input
                    type="month"
                    value={exp.current ? '' : exp.endDate}
                    onChange={(e) => handleUpdate('endDate', e.target.value)}
                    disabled={exp.current}
                    className="input input-bordered w-full"
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="label cursor-pointer justify-start gap-3">
                  <input
                    type="checkbox"
                    checked={exp.current}
                    onChange={(e) => handleUpdate('current', e.target.checked)}
                    className="checkbox checkbox-primary"
                  />
                  <span className="label-text font-medium">I currently work here</span>
                </label>
              </div>
            </div>

            {/* Bullets */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h5 className="font-semibold">Achievements & Responsibilities</h5>
                <button onClick={handleAddBullet} className="btn btn-sm btn-outline">
                  + Add Bullet
                </button>
              </div>
              <div className="space-y-3">
                {exp.description.map((bullet, index) => (
                  <div key={index} className="flex gap-3 items-start group">
                    <span className="mt-2 text-base-content/40 select-none">•</span>
                    <textarea
                      value={bullet}
                      onChange={(e) => handleUpdateBullet(index, e.target.value)}
                      className="textarea textarea-bordered flex-1 resize-none"
                      rows={2}
                      placeholder="Led migration to modern stack..."
                    />
                    <button
                      onClick={() => handleRemoveBullet(index)}
                      className="btn btn-ghost btn-xs text-error opacity-0 group-hover:opacity-100 transition"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Preview Bullets */}
        {!isEditing && exp.description.some(b => b.trim()) && (
          <div className="mt-5">
            <ul className="list-disc list-inside space-y-1 text-base-content/80">
              {exp.description.filter(b => b.trim()).map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExperienceEditor() {
  const { resumeData, updateSection, addExperience, removeExperience } = useResumeStore();
  const { experience } = resumeData;

  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);
  const [activeDragId, setActiveDragId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveDragId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragId(null);

    if (!over || active.id === over.id) return;

    const oldIndex = experience.findIndex((item) => item.id === active.id);
    const newIndex = experience.findIndex((item) => item.id === over.id);

    updateSection('experience', arrayMove(experience, oldIndex, newIndex));
  };

  const activeItem = experience.find((item) => item.id === activeDragId);

  const handleAddNew = () => {
    const newExp: ExperienceItem = {
      id: uuidv4(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: true,
      description: [''],
    };
    addExperience(newExp);
    setEditingId(newExp.id);
  };

  const openDeleteModal = (id: string) => {
    setDeleteCandidateId(id);
    const modal = document.getElementById('delete_experience_modal') as HTMLDialogElement;
    modal?.showModal();
  };

  const confirmDelete = () => {
    if (deleteCandidateId) removeExperience(deleteCandidateId);
    setDeleteCandidateId(null);
    const modal = document.getElementById('delete_experience_modal') as HTMLDialogElement;
    modal?.close();
  };

  const closeModal = () => {
    setDeleteCandidateId(null);
    const modal = document.getElementById('delete_experience_modal') as HTMLDialogElement;
    modal?.close();
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between sticky top-0 bg-base-100 py-4 border-b border-base-300 -mx-6 px-6 z-10">
        <h3 className="text-xl font-bold">Work Experience</h3>
        <button onClick={handleAddNew} className="btn btn-primary btn-sm">
          + Add Experience
        </button>
      </div>

      {experience.length === 0 ? (
        <div className="text-center py-16 bg-base-200 rounded-xl">
          <div className="text-6xl opacity-30 mb-4">💼</div>
          <p className="text-lg text-base-content/60 mb-6">No work experience added yet</p>
          <button onClick={handleAddNew} className="btn btn-primary">
            Add Your First Experience
          </button>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={experience.map((e) => e.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-6">
              {experience.map((exp) => (
                <SortableExperienceCard
                  key={exp.id}
                  exp={exp}
                  isEditing={editingId === exp.id}
                  onToggleEdit={() => setEditingId(editingId === exp.id ? null : exp.id)}
                  onOpenDeleteModal={() => openDeleteModal(exp.id)}
                />
              ))}
            </div>
          </SortableContext>

          {/* Lightweight Drag Overlay */}
          <DragOverlay>
            {activeItem ? (
              <div className="card bg-base-200 border border-base-300 shadow-2xl opacity-90 cursor-grabbing">
                <div className="card-body p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6" />
                    <div>
                      <h4 className="font-bold text-lg">{activeItem.position || 'Position'}</h4>
                      <p>{activeItem.company || 'Company'}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}

      {/* Delete Modal */}
      <dialog id="delete_experience_modal" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg text-error">Delete Experience?</h3>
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
        <span><strong>Drag to reorder:</strong> Click and hold the ☰ handle on the left.</span>
      </div>
    </div>
  );
}