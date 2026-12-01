Booklet Studio
Local-first notebook designer. Version 6.0.0 — development release.
Run
Open index.html in Chrome, or open the folder in VS Code and use Live Server. No build step or dependencies. Keep all three source files together.
Source files
index.html: interface structure and entry point.
styles.css: interface, page and print styles.
app.js: editing, preview, project library and print imposition.
The runtime-generated style element remains in HTML because JavaScript updates it.
Data
Export your library before switching URLs or file locations. Browser storage is separate from Git; do not commit private notebook exports.
Checks
Run node --check app.js if Node is installed. See TESTING.md for manual regression checks.