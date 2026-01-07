// src/components/editors/SectionOrderEditor.tsx
import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";

import { useResumeStore } from "../../store/resumeStore";

const sectionLabels: Record<string, string> = {
  heading: "Heading (Name & Contact)",
  summary: "Professional Summary",
  experience: "Work Experience",
  education: "Education",
  projects: "Projects",
  skills: "Skills",
  customSections: "Custom Sections",
};

function SortableSectionItem({
  id,
  isHidden,
  onToggleVisibility,
}: {
  id: string;
  isHidden: boolean;
  onToggleVisibility: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between p-4 rounded-box transition-all ${
        isDragging
          ? "bg-base-300 shadow-xl z-50 opacity-90"
          : isHidden
          ? "bg-base-200 opacity-60"
          : "bg-base-200 hover:bg-base-300"
      }`}
    >
      <div className="flex items-center gap-4">
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-base-content/50 hover:text-base-content"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </div>
        <span className="font-medium">{sectionLabels[id] || id}</span>
      </div>

      <label className="label cursor-pointer gap-3">
        <span className="label-text text-sm">Show</span>
        <input
          type="checkbox"
          checked={!isHidden}
          onChange={onToggleVisibility}
          className="checkbox checkbox-primary"
        />
      </label>
    </div>
  );
}

export default function SectionOrderEditor() {
  const { resumeData, updateSectionOrder, toggleSectionVisibility } =
    useResumeStore();
  const { sectionOrder, hiddenSections } = resumeData;

  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over || active.id === over.id) return;

    const oldIndex = sectionOrder.indexOf(active.id as string);
    const newIndex = sectionOrder.indexOf(over.id as string);

    updateSectionOrder(arrayMove(sectionOrder, oldIndex, newIndex));
  };

  const activeLabel = activeId ? sectionLabels[activeId] || activeId : null;

  return (
    <div className="space-y-6">
      <div className="sticky top-0 bg-base-300 py-4 border-b border-base-300 -mx-6 px-6 z-10">
        <h3 className="text-xl font-bold">Section Order & Visibility</h3>
        <p className="text-sm text-base-content/60 mt-2">
          Drag to reorder sections. Toggle visibility as needed.
        </p>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={sectionOrder}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {sectionOrder.map((sectionId) => (
              <SortableSectionItem
                key={sectionId}
                id={sectionId}
                isHidden={hiddenSections.includes(sectionId)}
                onToggleVisibility={() => toggleSectionVisibility(sectionId)}
              />
            ))}
          </div>
        </SortableContext>

        <DragOverlay>
          {activeId ? (
            <div className="flex items-center gap-4 p-4 bg-base-300 rounded-box shadow-2xl opacity-90 cursor-grabbing">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <span className="font-medium">{activeLabel}</span>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <div className="alert alert-info mt-8">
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
        <span>Changes update the resume preview instantly!</span>
      </div>
    </div>
  );
}
