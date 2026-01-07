// src/components/editors/ProjectsEditor.tsx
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
import type { ProjectItem } from '../../types/resume';

function SortableProjectCard({
  project,
  isEditing,
  onToggleEdit,
  onOpenDeleteModal,
}: {
  project: ProjectItem;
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
  } = useSortable({ id: project.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const { updateSection } = useResumeStore();

  const handleUpdate = (field: keyof ProjectItem, value: any) => {
    updateSection('projects', resumeData.projects.map((item) =>
      item.id === project.id ? { ...item, [field]: value } : item
    ));
  };

  const handleUpdateTech = (index: number, value: string) => {
    const newTech = [...project.technologies];
    newTech[index] = value;
    handleUpdate('technologies', newTech);
  };

  const handleAddTech = () => {
    handleUpdate('technologies', [...project.technologies, '']);
  };

  const handleRemoveTech = (index: number) => {
    handleUpdate('technologies', project.technologies.filter((_, i) => i !== index));
  };

  const handleAddHighlight = () => {
    handleUpdate('highlights', [...project.highlights, '']);
  };

  const handleUpdateHighlight = (index: number, value: string) => {
    const newHighlights = [...project.highlights];
    newHighlights[index] = value;
    handleUpdate('highlights', newHighlights);
  };

  const handleRemoveHighlight = (index: number) => {
    handleUpdate('highlights', project.highlights.filter((_, i) => i !== index));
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
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-base-300/50">
          <div className="flex items-start gap-4">
            <div
              {...attributes}
              {...listeners}
              className="mt-1.5 text-base-content/40 hover:text-base-content/80 cursor-grab active:cursor-grabbing select-none"
              aria-label="Drag to reorder"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>

            <div>
              <h4 className="text-lg font-bold text-base-content">
                {project.name || <span className="opacity-50 italic">Project name</span>}
              </h4>
              {project.description && (
                <p className="text-base-content/70 mt-1">{project.description}</p>
              )}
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

        {isEditing && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="label"><span className="label-text font-medium">Project Name</span></label>
                <input
                  type="text"
                  value={project.name}
                  onChange={(e) => handleUpdate('name', e.target.value)}
                  className="input input-bordered w-full"
                  placeholder="Nova Resume Builder"
                />
              </div>

              <div className="md:col-span-2">
                <label className="label"><span className="label-text font-medium">Short Description</span></label>
                <textarea
                  value={project.description}
                  onChange={(e) => handleUpdate('description', e.target.value)}
                  className="textarea textarea-bordered w-full"
                  rows={2}
                  placeholder="A modern, fast resume builder with live preview..."
                />
              </div>

              <div>
                <label className="label"><span className="label-text font-medium">Project Link (GitHub / Live Demo)</span></label>
                <input
                  type="url"
                  value={project.link || ''}
                  onChange={(e) => handleUpdate('link', e.target.value)}
                  className="input input-bordered w-full"
                  placeholder="https://github.com/username/project"
                />
              </div>

              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="label"><span className="label-text font-medium">Start Date</span></label>
                  <input
                    type="month"
                    value={project.startDate}
                    onChange={(e) => handleUpdate('startDate', e.target.value)}
                    className="input input-bordered w-full"
                  />
                </div>
                <div className="flex-1">
                  <label className="label"><span className="label-text font-medium">End Date</span></label>
                  <input
                    type="month"
                    value={project.current ? '' : project.endDate}
                    onChange={(e) => handleUpdate('endDate', e.target.value)}
                    disabled={project.current}
                    className="input input-bordered w-full"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="label cursor-pointer justify-start gap-3">
                  <input
                    type="checkbox"
                    checked={project.current}
                    onChange={(e) => handleUpdate('current', e.target.checked)}
                    className="checkbox checkbox-primary"
                  />
                  <span className="label-text font-medium">Ongoing project</span>
                </label>
              </div>
            </div>

            {/* Technologies */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h5 className="font-semibold">Technologies Used</h5>
                <button onClick={handleAddTech} className="btn btn-sm btn-outline">
                  + Add Tech
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <div key={index} className="flex items-center gap-2 bg-base-300 rounded-full px-4 py-2">
                    <input
                      type="text"
                      value={tech}
                      onChange={(e) => handleUpdateTech(index, e.target.value)}
                      className="input input-xs input-ghost w-32 text-center"
                      placeholder="React"
                    />
                    <button
                      onClick={() => handleRemoveTech(index)}
                      className="text-error hover:text-error/80"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h5 className="font-semibold">Key Features & Achievements</h5>
                <button onClick={handleAddHighlight} className="btn btn-sm btn-outline">
                  + Add Highlight
                </button>
              </div>
              <div className="space-y-3">
                {project.highlights.map((highlight, index) => (
                  <div key={index} className="flex gap-3 items-start group">
                    <span className="mt-2 text-base-content/40 select-none">•</span>
                    <textarea
                      value={highlight}
                      onChange={(e) => handleUpdateHighlight(index, e.target.value)}
                      className="textarea textarea-bordered flex-1 resize-none"
                      rows={2}
                      placeholder="Implemented drag-and-drop reordering with dnd-kit..."
                    />
                    <button
                      onClick={() => handleRemoveHighlight(index)}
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

        {/* Preview when not editing */}
        {!isEditing && (
          <div className="mt-5 space-y-3">
            {project.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.technologies.filter(t => t.trim()).map((tech, i) => (
                  <span key={i} className="badge badge-primary badge-lg">{tech}</span>
                ))}
              </div>
            )}
            {project.highlights.some(h => h.trim()) && (
              <ul className="list-disc list-inside space-y-1 text-base-content/80">
                {project.highlights.filter(h => h.trim()).map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectsEditor() {
  const { resumeData, updateSection } = useResumeStore();
  const { projects } = resumeData;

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

    const oldIndex = projects.findIndex((item) => item.id === active.id);
    const newIndex = projects.findIndex((item) => item.id === over.id);
    updateSection('projects', arrayMove(projects, oldIndex, newIndex));
  };

  const activeItem = projects.find((item) => item.id === activeDragId);

  const handleAddNew = () => {
    const newProject: ProjectItem = {
      id: uuidv4(),
      name: '',
      description: '',
      technologies: [],
      link: '',
      startDate: '',
      endDate: '',
      current: true,
      highlights: [''],
    };
    updateSection('projects', [...projects, newProject]);
    setEditingId(newProject.id);
  };

  const removeProject = (id: string) => {
    updateSection('projects', projects.filter(item => item.id !== id));
  };

  const openDeleteModal = (id: string) => {
    setDeleteCandidateId(id);
    const modal = document.getElementById('delete_project_modal') as HTMLDialogElement;
    modal?.showModal();
  };

  const confirmDelete = () => {
    if (deleteCandidateId) removeProject(deleteCandidateId);
    setDeleteCandidateId(null);
    const modal = document.getElementById('delete_project_modal') as HTMLDialogElement;
    modal?.close();
  };

  const closeModal = () => {
    setDeleteCandidateId(null);
    const modal = document.getElementById('delete_project_modal') as HTMLDialogElement;
    modal?.close();
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between sticky top-0 bg-base-100 py-4 border-b border-base-300 -mx-6 px-6 z-10">
        <h3 className="text-xl font-bold">Projects</h3>
        <button onClick={handleAddNew} className="btn btn-primary btn-sm">
          + Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-16 bg-base-200 rounded-xl">
          <div className="text-6xl opacity-30 mb-4">🚀</div>
          <p className="text-lg text-base-content/60 mb-6">No projects added yet</p>
          <button onClick={handleAddNew} className="btn btn-primary">
            Add Your First Project
          </button>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={projects.map((p) => p.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-6">
              {projects.map((project) => (
                <SortableProjectCard
                  key={project.id}
                  project={project}
                  isEditing={editingId === project.id}
                  onToggleEdit={() => setEditingId(editingId === project.id ? null : project.id)}
                  onOpenDeleteModal={() => openDeleteModal(project.id)}
                />
              ))}
            </div>
          </SortableContext>

          <DragOverlay>
            {activeItem ? (
              <div className="card bg-base-200 border border-base-300 shadow-2xl opacity-90 cursor-grabbing">
                <div className="card-body p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6" />
                    <div>
                      <h4 className="font-bold text-lg">{activeItem.name || 'Project'}</h4>
                      <p>{activeItem.description || 'Description'}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}

      <dialog id="delete_project_modal" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg text-error">Delete Project?</h3>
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
        <span><strong>Drag to reorder:</strong> Use the ☰ handle to prioritize your best projects first.</span>
      </div>
    </div>
  );
}