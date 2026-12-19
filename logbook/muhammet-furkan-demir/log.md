# Logbook - Muhammet Furkan Demir

Senior developer and WP3 lead (backend and infrastructure). Entries are based on my Git history, the team website and its meeting minutes. Project links require access to the team's GitHub repository.

## 2026-12-19 - Backend integration fixes and code freeze
- Fixed four integration issues during preparation for the demo code freeze. All four fixes are in main.
- Enforced the project-name length limit before trimming whitespace, including the precomputed-scene import path. Added regression tests for both paths. ([a8bb908](https://github.com/revivant-t2623/cs491-revivant/commit/a8bb908))
- Fixed stale scene and coverage URLs after a successful reconstruction. URLs now identify the last published job, and the API rejects superseded URLs so the viewer can reload a changed scene. Failed rebuilds preserve the previous result. ([2339c18](https://github.com/revivant-t2623/cs491-revivant/commit/2339c18))
- Made the launcher, Compose configuration and documentation explicit about GPU versus fake-worker operation. The fake worker is an opt-in for the launcher, and the modes have regression tests. ([f5d8531](https://github.com/revivant-t2623/cs491-revivant/commit/f5d8531))
- Preserved job progress and terminal worker status during finalization, while the runner holds the publish lease and commits results. Added polling, retry and publication tests. ([e11dfdb](https://github.com/revivant-t2623/cs491-revivant/commit/e11dfdb))
- Recorded the scene-refresh and temporary zero-progress issue in the [challenge log](https://github.com/revivant-t2623/cs491-revivant/blob/main/docs/08-challenge-log.md). A native smoke check with a synthetic input exposed the progress reset during a preprocessing failure.
- The team also merged the feedback round ([PR #53](https://github.com/revivant-t2623/cs491-revivant/pull/53)), which added account recovery, sharing roles, note replies and project covers to the backend alongside client and viewer updates. Those changes were authored by Furkan Kırat. My backend work that day focused on the four fixes above.
- Demo status: the vertical slice is implemented, with the full setup still to be verified across machines. Furkan Kırat's NVIDIA machine is designated for the demo, with a precomputed scene and a backup recording planned. Generation remains a standalone experiment. The 21 Dec slot is 15:40–16:00, including questions and a hard 20-minute limit.
- Built and committed my WP3 logbook on the team website, consolidating the backend Git history, meeting participation, challenges and project evidence. ([1e7cb0e](https://github.com/revivant-t2623/revivant-t2623.github.io/commit/1e7cb0ea9afc30a18ec3ea7e06a6b7c17c5c8f94))

## 2026-12-18 - Analysis and Requirements Report submitted
- Contributed to the Analysis and Requirements Report. My assigned sections were the introduction, functional requirements, pseudo requirements and new system scenarios. I wrote the scenarios used by Gökay for the use-case model.
- The report formalized my WP3 leadership with Berke Halavurt as a member and my involvement in WP4 and WP5. The backend package continues through May 2027, with real-time synchronization and fuller collaboration among the spring tasks.
- Documented my individual learning in section 4.6.4: building REST APIs with FastAPI, token-based authentication, queue serialization, Windows-specific handling of write-once media and Docker Compose service dependencies. I used technical documentation and Swagger UI to test project creation, upload, reconstruction requests, monitoring and result retrieval.
- The team finalized the report and Dilara submitted it at approximately 01:35 on 18 Dec, ahead of the 10:00 deadline. Survey interviews were still in progress, with the results to be written up from the responses.
- [Analysis and Requirements Report](../../../deliverables/T2623_Analysis_and_Requirements_Report.pdf)

## 2026-12-16 - Weekly meeting, demo setup and report
- Joined the 19:30 weekly meeting. We reviewed why the setup script failed for some of the team. The reconstruction worker's GPU image was about 30 GB, and I could not finish downloading it.
- We agreed that Furkan Kırat would roll back the recent launcher changes and run the pipeline manually on an NVIDIA machine, with a second input run if possible. The full one-command setup was scheduled for further work after exams.
- Discussed a spring deployment with one hosted GPU server handling the API and worker, so users can access Revivant through a browser.
- Reviewed the planned UI and backend improvements: collaboration, username-based sign-in and password recovery, updated notes, and clearer coverage indicators. Generation was still standalone.
- Our report first draft was due that night. My scenarios were needed by Gökay to build the use-case model.
- [Weekly meeting minutes](../../../meetings/?files#2026-12-16)

## 2026-12-15 - Instructor meeting and report split
- Attended the third course instructor meeting at 22:00 and the subsequent team meeting around 23:00.
- The instructor clarified that the Analysis and Requirements Report expands the PSD subsystems into class models and project planning. We agreed to omit dynamic models.
- We discussed a visual, evidence-led demonstration with a hard 20-minute limit. Mock-ups, Postman and recordings could be used for parts awaiting integration.
- The team assigned me the introduction, functional requirements, pseudo requirements and new use-case scenarios. Berke and I were paired for review.
- Agreed to finish the report draft by 16 Dec at 23:59 for submission on 18 Dec at 10:00.
- [Meeting minutes](../../../meetings/?files#2026-12-15)

## 2026-12-09 - Integration and demo planning
- Attended the weekly meeting to plan the remaining scope and integration after the initial work-package merges.
- The team moved the project repository into the Revivant organization and agreed to use branches and PRs for the remaining work, run tests regularly, and capture a tidy-room dataset for the demo.
- Follow-ups included preparing the Analysis and Requirements Report, collecting survey evidence and rehearsing for the 21 Dec demo.
- [Meeting minutes](../../../meetings/#2026-12-09)

## 2026-12-07 - WP3 stack merged
- The eight initial backend PRs (#28–#35) were integrated into main by Furkan Kırat. The merge preserved both the worker and server test commands and challenge-log entries.
- This brought authentication, storage, the fake worker, reconstruction queue, privacy-safe logging, annotations and one-machine setup into the shared project.
- [WP3 merge fc28618](https://github.com/revivant-t2623/cs491-revivant/commit/fc286180cfbc403f92923cd97f77c8b2edec497b) · [PR evidence](../commits/#pull-requests)

## 2026-12-06 - Integration planning
- Attended the Sunday progress meeting at 10:00. The team recorded eight open issues/PRs for my backend work as of 5 Dec.
- We agreed to merge the initial component implementations, then integrate them on main, and install the GitHub CLI for the workflow.
- The next step for WP3 was connecting the independently working API to the client and the real pipeline.
- [Meeting minutes](../../../meetings/#2026-12-06)

## 2026-12-04 - Initial WP3 implementation
- **Server foundation.** Bootstrapped FastAPI, environment settings, health endpoint, structured API errors, SQLite initialization and schema for users, projects, media, jobs, notes and viewpoints. Added Compose, a Dockerfile and skeleton tests. ([2aa1b35](https://github.com/revivant-t2623/cs491-revivant/commit/2aa1b35))
- **Authentication and ownership.** Implemented registration, salted password hashing, bearer-token login and account lookup, token expiry, and server-side authorization for project resources. Added authentication and ownership tests. ([28f3642](https://github.com/revivant-t2623/cs491-revivant/commit/28f3642))
- **Fake reconstruction worker.** Implemented the common job/status contract and generated a synthetic splat scene and coverage artifacts. Added configurable failure simulation and contract tests so WP3 and WP5 could develop without a GPU. ([72dda29](https://github.com/revivant-t2623/cs491-revivant/commit/72dda29))
- **Project CRUD and uploads.** Implemented create/list/read/rename/delete, multipart media upload, limits, collision checks, private downloads and write-once storage of the original filenames and bytes. Added project and upload tests and updated the shared API contract. ([e3ce572](https://github.com/revivant-t2623/cs491-revivant/commit/e3ce572))
- **Single-GPU job queue.** Built the database-backed queue, separate runner, worker process bridge, stage/status polling, progress/error mapping, queue positions, exclusive GPU slot, interrupted-run recovery and restart attempts. Added tests for serialization, failure, retry and artifact serving. ([acf2e04](https://github.com/revivant-t2623/cs491-revivant/commit/acf2e04))
- **Privacy-safe logging.** Added structured request/job events using IDs, stages, durations and error codes. Raw notes, prompts and other personal content stay out of logs. Introduced a request ID header and log tests. ([ab7850c](https://github.com/revivant-t2623/cs491-revivant/commit/ab7850c))
- **Notes and saved viewpoints.** Added routes for 3D notes, optional private photo references, saved camera viewpoints and deletion, with ownership and validation tests. Updated the note schema and API contract. ([2f44998](https://github.com/revivant-t2623/cs491-revivant/commit/2f44998))
- **One-machine setup.** Added a GPU Compose overlay, documented native and Docker startup, implemented an HTTP smoke check covering account isolation, upload, failure/retry and result download, and tightened storage and publishing behavior with tests. ([ac3762d](https://github.com/revivant-t2623/cs491-revivant/commit/ac3762d))
- **Technical challenge.** Windows denied hard-link creation during upload. Reworked original-file storage around staging, a recovery journal and atomic renames coordinated with the SQLite transaction. Startup preserves committed originals and removes incomplete batches. Documented the failure and tested both recovery paths.
- Evidence: [server README](https://github.com/revivant-t2623/cs491-revivant/tree/main/server), [tests](https://github.com/revivant-t2623/cs491-revivant/tree/main/server/tests) and [challenge log](https://github.com/revivant-t2623/cs491-revivant/blob/main/docs/08-challenge-log.md).

## 2026-11-28 - WP3 assigned and interfaces agreed
- Attended the implementation planning meeting and took ownership of WP3, covering the server API, authentication, projects, file storage, the single-GPU job queue, and logging.
- Agreed to develop against shared JSON contracts, a common project layout and REST interfaces to keep components independent.
- Planned to use FastAPI, SQLite and a fake worker during development. Work with WP5 on the API and WP1 on the worker handoff, reviewing changes affecting storage and permissions.
- [Meeting minutes](../../../meetings/#2026-11-28) · [Backend spec](https://github.com/revivant-t2623/cs491-revivant/blob/main/docs/specs/backend.md)

## 2026-11-23 - Project Specification Document
- Co-wrote the introduction of the PSD with Dilara, as recorded in her log. The document was submitted on 23 Nov.
- The PSD established the problem, objectives, constraints and architecture that guided the implementation split.
- [PSD deliverable](../../../deliverables/T2623_Project_Specification_Document.pdf)

## 2026-11-18 - PSD and second instructor meeting
- Attended the team meeting and second course instructor meeting. We reviewed the PSD, split the remaining work and confirmed the 23 Nov deadline.
- Discussed the final lost-place reconstruction idea, scope and feedback from the Innovation Expert, and whether market demand mattered for grading. The instructor clarified that document consistency and quality, demo evidence and user evaluation were the priorities.
- Reviewed the PSD requirements: clear architecture diagrams, privacy responsibilities, consistent testable requirements and evidence from research.
- [Meeting minutes](../../../meetings/#2026-11-18) · [Submitted meeting minutes report](../../../deliverables/T2623_Meeting_Minutes_Report_02_18_Nov.pdf)

## 2026-11-06 - AFAD follow-up
- Reached the person AFAD had forwarded me to after my initial email. They said they had no unit that could assist with this use case and suggested finding people in affected areas or contacting local aid organizations.
- Raised the question of whether we could adapt the scope if evidence of demand was difficult to establish. This informed the follow-up discussion with the instructor.
- [AFAD update in meeting minutes](../../../meetings/#2026-11-04)

## 2026-11-04 - Market research updates
- The planned in-person meeting was cancelled because of availability, so the team exchanged updates in the group chat.
- Reported that AFAD had not responded to my initial email. Follow-up action was to call AFAD or contact other organizations.
- [Meeting minutes](../../../meetings/#2026-11-04)

## 2026-10-29 - Market research and AFAD
- Attended the weekly meeting on market evidence for Revivant. We discussed memory preservation, insurance documentation, place attachment, repeat use, psychological impact and secondary use cases.
- Took the action to contact AFAD and ask whether there was a need for reconstruction from personal photographs.
- [Meeting minutes](../../../meetings/#2026-10-29)

## 2026-10-22 - Innovation Expert presentation
- Attended our presentation to Ateş Akaydın from TaleWorlds. My assigned part was the introduction, the problem and a brief overview of existing solutions.
- Discussed the expert's questions about scope, demand and intended users. We focused the project on interiors of lost places, with cultural heritage and disaster documentation as possible extensions.
- The team agreed to gather evidence of demand and refine the project scope.
- [Meeting minutes](../../../meetings/#2026-10-22)

## 2026-10-21 - Presentation preparation
- Attended the weekly meeting to finalize the presentation and division of responsibilities.
- Took the introduction covering the problem and existing solutions. The team chose the name Revivant and prepared to present the lost-places concept to the Innovation Expert.
- [Meeting minutes](../../../meetings/#2026-10-21)

## 2026-10-14 - Project proposals
- Attended the weekly meeting while the team was investigating the lost-places and autism pre-visit proposals.
- Reviewed the feasibility and ethical challenges and agreed to choose only after both proposals had been researched. Shared task was to finish proposals by 16 Oct.
- [Meeting minutes](../../../meetings/#2026-10-14)

## 2026-10-08 - Supervisor and instructor meetings
- Took part in the project-idea discussion with our supervisor and the first course instructor meeting. Furkan Kırat and I explained the ideas to the instructor.
- Discussed the feasibility of reconstructing lost places from photos, and other ideas involving pre-visit tours and game environments. AFAD's AYDES system came up as an example.
- The next step was to research and prepare short proposals for the two strongest ideas.
- [Meeting minutes](../../../meetings/#2026-10-08)

## 2026-10-07 - First team meeting
- Attended the first team meeting. We brainstormed project ideas involving Gaussian Splatting, AR/VR and reconstructed spaces, and identified potential Innovation Experts.
- The four candidate concepts were taken to our supervisor the next morning. We also planned the Project Information Form and instructor meeting.
- [Meeting minutes](../../../meetings/#2026-10-07)
