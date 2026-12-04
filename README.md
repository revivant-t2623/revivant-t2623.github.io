# Revivant · team T2623 website

Served by GitHub Pages at https://revivant-t2623.github.io

| Path | What |
|---|---|
| `/` (`index.html`) | Project overview |
| `/todo/` (`todo/index.html`) | Task list per person and week. Edit the `GROUPS` array. Paste a Firebase config to share ticks live. |
| `/meetings/` (`meetings/index.html`) | Meeting notes, rendered from Markdown in `meetings/notes/` |

## Adding meeting notes
1. Copy `meetings/notes/TEMPLATE.md` to `meetings/notes/YYYY-MM-DD.md`.
2. Add an entry to `meetings/notes/index.json`:
   `{ "file": "2026-12-08.md", "date": "2026-12-08", "title": "Short title" }`

## Local preview
`python3 -m http.server 8000` from the repo root, then open http://localhost:8000
(the meetings page uses `fetch`, so opening the file directly won't load notes).
