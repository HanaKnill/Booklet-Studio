# Changelog

## Unreleased
- Extract original v6 inline CSS and JavaScript into separate files.
- No intentional feature or data schema changes.
- Add documentation and manual regression checklist.

## 6.0.0
- Multi-notebook library, reusable templates and styles, new stationery blocks. Development release; interactive verification incomplete.

## 6.1.0 — Visual editing
- Editable table cells, row and column controls.
- Per-block appearance, duplication, drag reordering and two-column block layouts.
- Existing project schema and storage keys retained.

## 6.2
- Project-scoped undo/redo (60 checkpoints, consecutive typing coalesced).
- Local save success/failure indicator; existing saved library remains recovery source.
- Visual insertion library and linked-page count.
- One new block per side-by-side column; legacy multi-block columns remain intact.
- History is session-only; project/library exports remain the durable backup.
- Global style defaults retained. No formal browser regression testing.

## 7.0
- Canvas-centered design workspace, click an element to select and show contextual inspector.
- Double-click text and table cells to edit on the page; Enter (or Cmd/Ctrl+Enter for multiline) or blur saves, Escape cancels.
- Contextual move, copy, delete and insert controls; existing element-specific inspector retained.
- Existing project format and print rendering retained.
- Prototype: visual resize handles, true inline rich text and direct nested element selection are future work. No formal browser regression testing.

## 7.1.0 — Intelligent composition
- Added three-column rows alongside existing two-column and full-width elements.
- Added visual insertion, canvas reorder handles, draggable column dividers, and zoom.
- Added physical unit controls and flexible ruled/grid/dot-grid heights.
- Preserved existing column data, project storage, undo system and imposition algorithm.
- Added roadmap, design principles and research notes. Browser verification deferred.
