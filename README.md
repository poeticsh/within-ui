# @poetic/ui

Shared React 19 + Tailwind CSS v4 component library built on `@ui-sdk/react` and `@ui-sdk/core`.

## Install

```bash
bun add github:feltwithin/poetic-ui#v0.1.0
```

Import tokens once in your app's Tailwind CSS v4 entry file.

```css
@import "@poetic/ui/tokens.css";
@import "tailwindcss";
```

`@poetic/ui/tokens.css` includes `@source "../";` so Tailwind v4 scans component classes automatically.

## Display font

`--poetic-font-display` uses `'Recoleta', Georgia, 'Times New Roman', serif`. Recoleta font files are not distributed with this package. Load your own licensed font files in your app's CSS if you use Recoleta, or override `--poetic-font-display`.

## Local development across projects

```bash
# In poetic-ui
bun link
bun run build

# In a consuming project
bun link @poetic/ui
```

After adding or updating components, run `bun run typecheck && bun test && bun run build`, commit `dist/`, tag a release, and update the tag in consuming projects.
