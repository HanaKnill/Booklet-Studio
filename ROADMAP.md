# Booklet Studio roadmap

Goal: a local-first, structured personal stationery design and generation tool. Milestones are proposals, not delivery commitments.

| Version | Focus | Scope |
|---|---|---|
| 7.1 | Intelligent composition | Layout rows, canvas insertion/reordering, column resizing, physical measurements, flexible writing areas, zoom |
| 7.1.1 | Editing and saving (implemented) | Change element type, swap within list, appearance clipboard, named exports, clear autosave and backup terminology |
| 7.1.2 | Print export fixes (implemented) | Print-only output, print guide, updated gym starter |
| 7.1.3 | Workspace visibility (implemented) | Hide inactive workspaces when returning to the library |
| 7.2 | Document architecture and storage | Separate document model, commands, layout, generation, rendering and export; portable .booklet files, direct local file access where supported, recovery snapshots, version history, non-destructive library import |
| 7.3 | Reusable design | Replace element from library, saved elements and sections, linked pages, instance overrides, style inheritance |
| 8.0 | Dynamic notebooks | Dates, calendars, variables, repeat rules and notebook recipes |
| 8.1 | Paper laboratory | Dimensionally accurate ruled, dot, graph, knitting, isometric and music paper |
| 8.2 | Creative expression | Cover composer, typography, image cropping, borders and style gallery |
| 9.0 | Print studio | Dedicated PDF generation, binding formats, calibration and test sheets |
| 9.1 | Personal workspace | Search, collections, snapshots, portable backups, optional offline installation |

Maintain a usable notebook editor after each release. Keep the current printing workflow until a replacement is verified. Prioritize reversible changes and backward-compatible loading. Formal automated browser testing remains deferred at the user's request; use brief hands-on checks before promoting development to main.
