# Revivant · team T2623 website

Served by GitHub Pages at https://revivant-t2623.github.io

| Path | What |
|---|---|
| `/` (`index.html`) | Project overview |
| `/todo/` (`todo/index.html`) | Task list per person and week. Edit the `GROUPS` array. Paste a Firebase config to share ticks live. |
| `/meetings/` (`meetings/index.html`) | Meeting notes, rendered from Markdown in `meetings/notes/` |
| `/logbook/` (`logbook/index.html`) | One logbook per member, each rendered from `logbook/<name>/log.md` |
| `/deliverables/` (`deliverables/index.html`) | Submitted course documents as PDFs (IDs, emails and signatures blacked out) |
| `/tech-stack/` (`tech-stack/index.html`) | Tech stack, codebase breakdown, and Docker image sizes |

## Adding a logbook entry
Add a `## YYYY-MM-DD - short title` heading at the top of `logbook/<your-name>/log.md` with a few bullet points under it, then push.

## Editing meeting notes
Edit them on the page itself: click "editor sign in" at the bottom of `/meetings/`, sign in with Google,
then use "Edit page text", "+ Add meeting" or "Edit this meeting". Notes are Markdown and are stored in
the Firebase Realtime Database under `meetings/`; who may save is set in the database rules.

The files in `meetings/notes/` are the original notes. The page shows them only until the first save,
which copies them into the database; after that the database is what the page shows.

## Local preview
`python3 -m http.server 8000` from the repo root, then open http://localhost:8000
(the meetings page uses `fetch`, so opening the file directly won't load notes).
