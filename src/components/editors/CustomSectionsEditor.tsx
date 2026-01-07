// src/components/editors/CustomSectionsEditor.tsx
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
import type { CustomSection } from '../../types/resume';

function SortableCustomSection({
  section,
  isEditing,
  onToggleEdit,
  onOpenDeleteModal,
}: {
  section: CustomSection;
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
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const { updateSection } = useResumeStore();

  const handleUpdateTitle = (value: string) => {
    updateSection('customSections', resumeData.customSections.map((s) =>
      s.id === section.id ? { ...s, title: value } : s
    ));
  };

  const handleAddItem = () => {
    updateSection('customSections', resumeData.customSections.map((s) =>
      s.id === section.id
        ? { ...s, items: [...s.items, ''] }
        : s
    ));
  };

  const handleUpdateItem = (index: number, value: string) => {
    updateSection('customSections', resumeData.customSections.map((s) =>
      s.id === section.id
        ? {
            ...s,
            items: s.items.map((item, i) => (i === index ? value : item)),
          }
        : s
    ));
  };

  const handleRemoveItem = (index: number) => {
    updateSection('customSections', resumeData.customSections.map((s) =>
      s.id === section.id
        ? { ...s, items: s.items.filter((_, i) => i !== index) }
        : s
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
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-base-300/50">
          <div className="flex items-center gap-4 flex-1">
            <div
              {...attributes}
              {...listeners}
              className="text-base-content/40 hover:text-base-content/80 cursor-grab active:cursor-grabbing select-none"
              aria-label="Drag to reorder"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>

            {isEditing ? (
              <input
                type="text"
                value={section.title}
                onChange={(e) => handleUpdateTitle(e.target.value)}
                className="input input-bordered font-bold text-lg w-full max-w-md"
                placeholder="Section Title (e.g. Certifications, Awards)"
              />
            ) : (
              <h4 className="text-lg font-bold text-base-content">
                {section.title || <span className="opacity-50 italic">Untitled Section</span>}
              </h4>
            )}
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

        {isEditing && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h5 className="font-semibold">Content Items</h5>
              <button onClick={handleAddItem} className="btn btn-sm btn-outline">
                + Add Item
              </button>
            </div>
            <div className="space-y-3">
              {section.items.map((item, index) => (
                <div key={index} className="flex gap-3 items-start group">
                  <span className="mt-2 text-base-content/40 select-none">•</span>
                  <textarea
                    value={item}
                    onChange={(e) => handleUpdateItem(index, e.target.value)}
                    className="textarea textarea-bordered flex-1 resize-none"
                    rows={2}
                    placeholder="e.g. AWS Certified Solutions Architect (2024)"
                  />
                  <button
                    onClick={() => handleRemoveItem(index)}
                    className="btn btn-ghost btn-xs text-error opacity-0 group-hover:opacity-100 transition"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {!isEditing && section.items.some(i => i.trim()) && (
          <ul className="list-disc list-inside mt-5 space-y-1 text-base-content/80">
            {section.items.filter(i => i.trim()).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function CustomSectionsEditor() {
  const { resumeData, updateSection } = useResumeStore();
  const { customSections } = resumeData;

  const [editingId, setEditingId] = useState<string | null>(null);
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

    const oldIndex = customSections.findIndex((s) => s.id === active.id);
    const newIndex = customSections.findIndex((s) => s.id === over.id);
    updateSection('customSections', arrayMove(customSections, oldIndex, newIndex));
  };

  const activeSection = customSections.find((s) => s.id === activeDragId);

  const handleAddNew = () => {
    const newSection: CustomSection = {
      id: uuidv4(),
      title: 'New Section',
      items: [''],
    };
    updateSection('customSections', [...customSections, newSection]);
    setEditingId(newSection.id);
  };

  const removeSection = (id: string) => {
    updateSection('customSections', customSections.filter((s) => s.id !== id));
  };

  const openDeleteModal = (id: string) => {
    setDeleteCandidateId(id);
    const modal = document.getElementById('delete_custom_modal') as HTMLDialogElement;
    modal?.showModal();
  };

  const confirmDelete = () => {
    if (deleteCandidateId) removeSection(deleteCandidateId);
    setDeleteCandidateId(null);
    const modal = document.getElementById('delete_custom_modal') as HTMLDialogElement;
    modal?.close();
  };

  const closeModal = () => {
    setDeleteCandidateId(null);
    const modal = document.getElementById('delete_custom_modal') as HTMLDialogElement;
    modal?.close();
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between sticky top-0 bg-base-100 py-4 border-b border-base-300 -mx-6 px-6 z-10">
        <h3 className="text-xl font-bold">Custom Sections</h3>
        <button onClick={handleAddNew} className="btn btn-primary btn-sm">
          + Add Section
        </button>
      </div>

      {customSections.length === 0 ? (
        <div className="text-center py-16 bg-base-200 rounded-xl">
          <div className="text-6xl opacity-30 mb-4">➕</div>
          <p className="text-lg text-base-content/60 mb-6">No custom sections added yet</p>
          <button onClick={handleAddNew} className="btn btn-primary">
            Create Your First Custom Section
          </button>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={customSections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-6">
              {customSections.map((section) => (
                <SortableCustomSection
                  key={section.id}
                  section={section}
                  isEditing={editingId === section.id}
                  onToggleEdit={() => setEditingId(editingId === section.id ? null : section.id)}
                  onOpenDeleteModal={() => openDeleteModal(section.id)}
                />
              ))}
            </div>
          </SortableContext>

          <DragOverlay>
            {activeSection ? (
              <div className="card bg-base-200 border border-base-300 shadow-2xl opacity-90 cursor-grabbing">
                <div className="card-body p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-6 h-6" />
                    <h4 className="font-bold text-lg">{activeSection.title || 'Custom Section'}</h4>
                  </div>
                </div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}

      <dialog id="delete_custom_modal" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg text-error">Delete Custom Section?</h3>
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
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <span>Use custom sections for Certifications, Awards, Publications, Volunteer Work, or anything else!</span>
      </div>
    </div>
  );
}