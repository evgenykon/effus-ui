# Effus UI

Design tokens (CSS variables) and Vue components.

## Project Structure

- **src/theme/index.css**: CSS custom properties (light/dark) + utility classes
- **src/components/**: Vue SFC components (no scripts/tests/config outside src/)
- **src/index.ts**: Package entry — re-exports all components, imports theme CSS
- **dev/**: Vite playground for component development

## Conventions

- Components use scoped styles and CSS variables (`var(--foreground)`, etc.)
- No Tailwind classes in components — only custom utility classes from theme CSS
- Component props use TypeScript interfaces with `defineProps`/`withDefaults`
- Two-way binding via `modelValue`/`update:modelValue` convention
- File names: PascalCase `.vue` (matching the export name)

## Build

```bash
npm run build    # produces dist/index.js + dist/index.cjs + dist/effus-ui.css
```

## Development

```bash
npm run dev              # Vite playground with HMR at localhost:5173
docker compose up        # same inside Docker
```

## Theming

- Toggle dark mode by adding/removing `.dark` class on `<html>`
- All colors defined as CSS custom properties in `:root` and `.dark`
- Consumers must import `dist/effus-ui.css`
