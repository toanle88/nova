# ARCHITECTURE.md: Nova Architecture Guide

## Tech Stack
- **Framework**: React 19 (Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + DaisyUI
- **State Management**: Zustand
- **Drag & Drop**: @dnd-kit
- **Validation**: Zod
- **Testing**: Vitest + Testing Library

## Directory Map
```text
src/
├── components/     # Reusable UI and Editor components
│   ├── editors/    # Section-specific editor forms
│   └── ui/         # Base UI elements
├── templates/      # Resume layout templates
├── store/          # Zustand store for resume data
├── schemas/        # Zod validation schemas
├── types/          # TypeScript interfaces/types
├── data/           # Default data and constants
└── test/           # Test setup and mocks
```

## Design Patterns
- **Store-Driven UI**: Entire application state is managed in a central store.
- **Template Pattern**: Standardized props for resume templates to ensure interoperability.
- **Atomic Components**: Small, focused components for high reusability.
