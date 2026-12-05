# poetic-ui

- Verify: `bun run typecheck && bun test && bun run check:quality` (typecheck covers `src` and `workbench`).
- Workbench: `bun run dev`. `#/` is the overview (`workbench/Overview.tsx`, first example of every page); `#/<slug>` is a component page.
- Add a component page: create `workbench/demos/<slug>/meta.ts` (`title`, `group` from `GROUPS` in `workbench/registry.ts`, `description`) and one `NN-example-name.tsx` per example with a default-export component. Files are picked up by `import.meta.glob`; no list to update.
- Demos import from `@poetic/ui` (Vite alias to `src/index.ts`) so the Code tab shows copy-pasteable consumer code. Each example owns its state.
- Pixel icons: `tools/pixel/pixel.py` (uv script) snaps/edits/exports pixel-art grids; self-check `tools/pixel/test_pixel.py`; usage in `ICONS.md`. `bun run pixel` serves every editable icon grid in `tools/pixel/trace/`; the workbench shows it at `#/pixel-editor`. An icon is Done only once its exported SVG is committed (read from git); never commit pack SVGs on the user's behalf to mark them done.
