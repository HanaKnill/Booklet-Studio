# Booklet Studio

Local-first notebook designer. Version 7.1.3 — development release.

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

## 7.1 — Intelligent composition
- Insert ordinary elements as full-width rows, or choose Two-column row / Three-column row. New slots accept one element each; existing multiple-element columns are retained.
- Hover or select a canvas element to reveal its drag handle and insertion button. Drop the handle onto another element to reorder; arrow controls remain available.
- Drag column dividers to resize adjacent slots. Numeric width controls remain in the inspector.
- Open Physical dimensions for ruled, grid, dot-grid, image and spacer elements. Enter millimetres or inches; the original pixel controls remain for compatibility. Enable Fill remaining page space on top-level ruled/grid/dot elements. Multiple flexible elements share the remaining height.
- Canvas zoom changes the editing view only. The existing print imposition engine is unchanged.
- Project schema and storage keys remain compatible with v7.0 for loading older notebooks. New three-column rows and flexible sizing require 7.1; do not downgrade an edited project without a backup.
- JavaScript syntax validated; browser interactions and physical output not verified. Export your library before upgrading.

## 7.1.1 — Editing and saving
Select an element, expand **Element actions** in its inspector, choose a new type and click **Change type**. The position and compatible appearance are preserved; content and dimensions transfer only where meaningful. A confirmation protects potentially destructive conversions. Undo restores the previous element during the session. Column elements use the same menu inside the row inspector. Swap works within the current list; appearance can be copied and pasted between elements or reset to global defaults.

Edits autosave to the current browser and address. **Export editable notebook** downloads a named JSON copy; **Import notebook** creates a new notebook from a copy. **Back up entire library** saves all notebooks, page templates and styles. Restoring a library replaces the existing library after confirmation. **Print / PDF** is for finished output, not editable data. The storage key and project schema remain unchanged. Direct disk saving and recovery snapshots are planned, not implemented.

## 7.1.2
Print / PDF now isolates print output and displays a print guide. New fitness notebooks use the four-week gym log starter reconstructed from the supplied PDF. Existing notebooks are not overwritten.

## 7.1.3
Fix workspace visibility when returning from Preview or Design to My notebooks. Print isolation and saved project format unchanged.
