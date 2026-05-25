# Effus UI

Design tokens (CSS variables) and Vue components

## Usage

```bash
npm install effus-ui
```

```ts
// main.ts
import 'effus-ui/dist/theme.css'
```

```vue
<script setup>
import { Button, Card, Input } from 'effus-ui'
</script>

<template>
  <Button variant="primary">Click me</Button>
</template>
```

## Components

| Component | Description |
|-----------|-------------|
| `Button` | Variants: default, destructive, outline, secondary, ghost, link, active, outlined |
| `Card` / `CardContent` / `CardDescription` / `CardFooter` / `CardHeader` / `CardTitle` | Card layout |
| `Checkbox` / `CheckboxGroup` | Checkbox input |
| `Container` | Responsive container (sm/default/lg/xl/full) |
| `Header` | Heading levels 1–6 |
| `Hero` | Hero section |
| `Input` | Text input |
| `InputGroup` | Input with pre/post addons |
| `Label` | Form label |
| `LeftDrawer` | Sliding side panel |
| `Navbar` | Top navigation bar |
| `RadioButton` / `RadioGroup` | Radio input |
| `Select` | Custom select dropdown |
| `Table` | Data table with striped rows |
| `Tabs` | Tab navigation |

## Theming

CSS custom properties for light and dark mode:

```css
:root {
  --background: #ffffff;
  --foreground: #1a1a1a;
  --primary: #333333;
  --border: #e5e5e5;
  /* ... */
}

.dark {
  --background: #0a0a0a;
  --foreground: #ededed;
  --primary: oklch(60% 0.15 260);
  --border: #262626;
  /* ... */
}
```

Toggle dark mode by adding/removing `.dark` class on `<html>`.

## Development

```bash
# local
npm install
npm run dev        # opens playground at localhost:5173

# docker
docker compose up  # same with hot reload inside container

# build
npm run build      # produces dist/
```
