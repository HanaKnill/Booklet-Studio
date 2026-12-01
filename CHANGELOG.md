## 7.2.0 — Document architecture and storage

- Add portable .booklet files, explicit Save and Save as, and legacy JSON imports.
- Add bounded local recovery history and restore as a copy.
- Merge library backups without replacing existing content.
- Extract document generation and storage helpers; preserve existing rendering and imposition.
- Native file links are session-only; unsupported browsers download copies.

## 7.1.3 — Workspace visibility
- Clear Preview and canvas layout modes on returning to My notebooks.
- Prevent layout styles from overriding hidden workspaces on screen.
- Preserve the 7.1.2 print engine and gym starter.

## 7.1.2 — Print export and gym starter
- Isolate print output from preview UI, including Preview-only mode.
- Show expected PDF count and paper/duplex instructions.
- Update fitness starter to four weeks, new exercises, movement quality guide and assessment. Existing saved notebooks unchanged.

# Version 7.1.1 — Editing and saving

- Contextual element type conversion with undo, compatible content and appearance transfer.
- Swap positions within the same list; copy, paste and reset appearance.
- Named editable exports and clearer import, backup and autosave terminology.
- Existing storage keys, schema and printing engine retained.
- Direct file saving, library merge and recovery history deferred.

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
