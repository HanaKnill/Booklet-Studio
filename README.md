# Booklet Studio

Local-first notebook designer. Version 6.0.0 — development release.

## Run
Open `index.html` in Chrome, or open the folder in VS Code and use Live Server. No build step or dependencies. Keep all three source files together.

## Source files
- `index.html`: interface structure and entry point.
- `styles.css`: interface, page and print styles.
- `app.js`: editing, preview, project library and print imposition.

The runtime-generated style element remains in HTML because JavaScript updates it.

## Data
Export your library before switching URLs or file locations. Browser storage is separate from Git; do not commit private notebook exports.

## Checks
Run `node --check app.js` if Node is installed. See `TESTING.md` for manual regression checks.

## Visual editing (6.1)
Edit table cells directly; add/remove rows and columns. Drag the handle to reorder blocks within their current list, or use arrows. Copy duplicates a block. Open Appearance for per-block overrides. Side-by-side blocks support independent content in each column. Existing project files load without migration; new block features require 6.1 or later. Back up your library before updating.

## 6.2
- Project-scoped undo/redo (60 checkpoints, consecutive typing coalesced).
- Local save success/failure indicator; existing saved library remains recovery source.
- Visual insertion library and linked-page count.
- One new block per side-by-side column; legacy multi-block columns remain intact.
- History is session-only; project/library exports remain the durable backup.
- Global style defaults retained. No formal browser regression testing.
Run with Live Server. Export your library before replacing application files.

## 7.0
- Canvas-centered design workspace, click an element to select and show contextual inspector.
- Double-click text and table cells to edit on the page; Enter (or Cmd/Ctrl+Enter for multiline) or blur saves, Escape cancels.
- Contextual move, copy, delete and insert controls; existing element-specific inspector retained.
- Existing project format and print rendering retained.
- Prototype: visual resize handles, true inline rich text and direct nested element selection are future work. No formal browser regression testing.
Run with Live Server. Export your library before replacing application files.
