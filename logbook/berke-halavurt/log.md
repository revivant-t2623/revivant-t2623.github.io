# Logbook: Berke Halavurt

Newest entries first. Commit hashes are from cs491-revivant. Work-package numbers are from `docs/04-work-breakdown.md`: mine is WP5, the web app in `client/`, and I introduce the demo. Meeting details are on the [meetings page](/meetings/).

## 2026-12-20 - Rehearsal and final script
- Joined the evening rehearsal on Google Meet, then worked on my lines in the speech script.
- In the final speech script my parts are the demo environment, the first half of the live flow (account, project, upload, job status), the stack and the dataset, what the survey told us, and now and next: about 4.3 minutes in total.
- With Dilara, turned the reconstruction results into short spoken sentences: 138 of 141 frames placed by COLMAP, 33.8 dB PSNR on frames held out from training, and an 80-second phone video turned into a scene in about half an hour.

## 2026-12-19 - Speaker split
- Got my parts in the first speaker split for the 21 Dec demo, including introducing the demo, and started on my speaker notes.

## 2026-12-17 - Analysis and Requirements Report: my sections
- Wrote my three parts of the [Analysis and Requirements Report](/deliverables/T2623_Analysis_and_Requirements_Report.pdf):
  - 4.1.2 Standards (ported from the PSD and updated)
  - 4.5 Ethics and Professional Responsibilities (ported from the PSD and expanded)
  - 4.6 Planning for New Knowledge and Learning Strategies (new). I collected everyone's paragraph for 4.6.4 Individual learning and compiled the section.

## 2026-12-16 - Weekly meeting
- Joined the 19:30 meeting. The one-command setup failed on some machines, so the demo runs on Furkan K.'s NVIDIA machine and the setup is fixed after exams.

## 2026-12-15 - Third instructor meeting and report split
- Joined the meeting with the course instructor at 22:00. Main points for the demo: keep to 20 minutes (about 17 for presentation and demo, 3 for questions); the demo is about a third of the team grade.
- In the report split right after, I took Standards, Ethics and the learning section. Review pairs: Muhammet Furkan and Gökay review my parts.

## 2026-12-09 - Weekly meeting
- Joined the weekly meeting. The demo date was fixed for Mon 21 Dec, 15:40–16:00, with the presentation ready by Sat 19 Dec and rehearsals on Sun 20 Dec.

## 2026-12-06 - Client skeleton (WP5)
- Chose the client framework: compared React, Vue 3, Svelte 5, Angular and no framework, and recorded the decision in ADR-006 in the decision log.
- Set up `client/` with React 19, Vite 7, TypeScript 5.9 and React Router 8. ([c506e64](https://github.com/revivant-t2623/cs491-revivant/commit/c506e64), [PR #46](https://github.com/revivant-t2623/cs491-revivant/pull/46))
- Every server call goes through `src/api/`. A mock API with the WP3 response shapes and error codes runs by default, so the client could be built before the backend was ready; `VITE_API_MODE=real` switches to the backend on port 8000.
- First screens: sign-in, register with a short privacy notice, project list, new project and a basic project page.
- The sign-in token is kept in `sessionStorage`, so it is cleared when the tab closes and a shared computer does not stay signed in.
- Later client work (upload, viewer, notes, the mockup UI) was built on this skeleton; the API layer, the mock/real switch and the token handling are still the ones from this commit.
- Joined the team meeting the same morning.

## 2026-11-28 - Work split for the demo
- Joined the meeting where we split the demo work into five packages. Mine is WP5, the web app (`/client`): upload, job status, embedding the viewer, notes UI and the generation panel.

## 2026-11-22 - Project Specification Document
- Wrote section 3, Feasibility Discussions, for the PSD (submitted 23 Nov), starting with the market and competitive analysis and the target users.

## 2026-11-18 - Instructor meeting
- Joined the meeting with our course instructor. Feedback from the Innovation Expert: the technical side was clear, the scope was not defined yet. Grading weighs the consistency of the documents and, above all, the final presentation and demo.

## 2026-11-04 - Interview tasks
- From the 29 Oct task list, my part was asking my family what current systems are missing, and asking people I know who went through the earthquake.
- Through my family I reached someone at the municipality to ask about the construction side. They showed me the Gaziantep municipality's complaint records, but nothing in them was relevant to our use case. Shared the update with the team in the group chat.

## 2026-10-29 - Weekly meeting
- Joined the meeting on demand evidence and took the interview task above.

## 2026-10-22 - Innovation Expert presentation
- Presented the technical challenges and feasibility part to our Innovation Expert, Ateş Akaydın (TaleWorlds), on Zoom.
- Fixed where my slide was placed in the deck before the presentation.

## 2026-10-21 - Presentation split
- In the weekly meeting we split the expert presentation; I took technical challenges and feasibility.

## 2026-10-16 - Proposals
- Put together and uploaded the final version of the project proposal.
- With Furkan K., showed the proposals to our supervisor Uğur Hoca.
- Joined the 14 Oct weekly meeting where this was planned.

## 2026-10-08 - First meetings
- Joined the supervisor meeting in EA403 in the morning.
- Took notes in the evening meeting with the course instructor, together with Gökay, and wrote them up the next morning: the earthquake-reconstruction idea was liked most, the autism-visit idea needs experts, a game engine from scratch is too big, and we were encouraged to contact institutions like AFAD. Dilara turned our notes into the minutes.
- Joined the first team meeting on 7 Oct.
