# PERFORMANCE.md: Nova Performance Targets

## Goals
- **Lighthouse Score**: 90+ across all categories.
- **First Contentful Paint (FCP)**: < 1.0s.
- **Interactive Time (TTI)**: < 2.0s.
- **Bundle Size**: < 200KB (gzipped).

## Optimization Strategy
1. **Asset Management**: Optimize and compress all template-related assets.
2. **Component Loading**: Use React code-splitting for heavy editors or preview components if necessary.
3. **State Management**: Efficient updates via `zustand` to minimize unnecessary re-renders.
4. **CSS Efficiency**: Leverage Tailwind CSS for utility-first styling and minimal CSS output.

## Benchmarks
- [x] Initial load time validation.
- [ ] Large resume data performance audit.
- [ ] PDF generation memory usage profiling.
