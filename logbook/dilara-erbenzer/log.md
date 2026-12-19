# Logbook: Dilara Erbenzer

Newest entries first. Issue numbers refer to the cs491-revivant repo. Commit hashes are from cs491-revivant (project) or revivant-t2623.github.io (website).

## 2026-12-19 - Demo slides, speaker split, UI redo
- The demo is **Mon 21 Dec, 15:40-16:00**. Each team gets 20 minutes: about 5 for the presentation, 5-10 for the demo and 1-3 for questions. The slides are due tonight (23:59).
- Built the demo deck (16 slides) around the course rubric: elevator speech and innovation wheel, the problem, architecture, work packages and plan, status board, risk health card, demo setup, end-to-end flow, pipeline, the generation experiment, how we work, the team, things that broke, and what works now and what comes in spring.
- Split the slides between the five of us and sent the order to the group. The demo itself runs in the middle of the talk.
- Survey: the short demo questionnaire (age group, emotional tie to a lost place, sense of realism and presence, comfort of the controls, telling generated from real, would they use it, most impressive moment, what is missing, overall score) is out and I did one interview myself. With only 4-5 minutes per speaker, interview clips stay out of the demo, and the deck has no survey slide. The results get written up from the real responses once we have them all.
- Wrote an 8-page speech script for the deck, to edit together.
- Asked Furkan K. to rebuild the web app UI from his wireframes (he sent about 40 screens) and told him to also add the planned features that were still missing, like adding people to a project. Swapping in a different library for macOS was left until after the demo because it is too risky now.
- Generation is **not** in the app yet. It runs standalone (SAM + Stable Diffusion inpainting), so the demo shows it as a separate experiment. I'm running that experiment today.
- Agreed to record a backup screen video of the whole flow on Google Meet on Sunday evening.
- Reminded Furkan K. and Muhammet Furkan to add their logbook entries. They are not needed before the demo but count for the individual grade at the end of the term.
- Left the old merged branches alone for now. Cleaning them up comes after the demo.

## 2026-12-18 - Report submitted
- Submitted the Analysis and Requirements Report at about 01:35, well before the 10:00 deadline. It is on the deliverables page (IDs and emails blacked out).
- Our supervisor, Uğur Hoca, said he wished we had shown him the report before submitting. Next time he gets it first.
- Reminded everyone to do their survey interviews today.

## 2026-12-17 - Report: last stretch
- Checked every section after midnight. Furkan K. sent the list of what was still open: cover page, empty template sections, mixed table numbering, the "Dynamic Models" heading, the glossary, a section numbering jump from 4.1 to 4.3, and survey placeholders.
- Reminded everyone to write their paragraph in 4.6.4 (what each person had to learn). Gökay's was still missing, so I asked him for it that night.
- Sent the short demo survey (realism, sense of presence, controls, real versus generated, would you use it for your own lost place) and asked everyone to interview a few people and record a short clip.
- Finished the last parts and uploaded the report overnight.

## 2026-12-16 - Report writing day, demo setup problems
- Weekly meeting at 19:30. The main problem: starting the whole stack with the setup script failed for some of us, and the worker's GPU image is about 30 GB.
- Decision: Furkan K. rolls back the last three commits and runs the pipeline by hand. The demo runs on a machine with an NVIDIA GPU (Furkan K.'s, Gökay's or Muhammet Furkan's), and we fix the one-command setup in the break after exams.
- Wrote down the production vision for spring: one hosted server with a GPU runs the API and the worker, so users only open a URL and nobody downloads 30 GB.
- Wrote my list for the demo web app: add the logo and more content, redo the notes interface, collaboration, "forgot password", usernames and username login, and make the "barely covered" areas readable. Also an export option, and a simple placeholder for generation.
- Shared another group's old report (T2325) as an example, then asked everyone to write into the shared report document that night.
- Wrote my own sections: risks and alternatives, project plan (goals, work packages, Gantt) and teamwork.
- Furkan K. made the 11 UI mockups for the appendix and Muhammet Furkan wrote the scenarios so Gökay could do the use-case model.

## 2026-12-15 - Third instructor meeting and report split
- Instructor meeting at 22:00. What we took from it:
  - The Analysis and Requirements Report is the first step of the design phase. Dynamic models are not needed.
  - Use more graphs and visuals in the presentation.
  - Keep to the 20 minutes for the demo, including questions. It can be mock-ups, Postman or a recording for the parts that are not connected yet.
  - The demo is worth about a third of the grade.
  - The instructor liked that all our meeting notes are on the public site and said we should mention it.
- Gökay recorded the meeting and Furkan K. transcribed it.
- Held a short team meeting right after and split the report between five people, as copy-over parts from the specification or new writing. Review pairs stay: Furkan K. with me, Muhammet Furkan with Berke, Gökay with Berke. My parts: risks, project plan, teamwork.
- Reminded everyone: report draft by Wednesday 23:59, weekly meeting on Wednesday.

## 2026-12-14 - Quiet day
- Spent it on course registration for next term. Nothing for the project.

## 2026-12-13 - Team website, demo date, survey plan
- Rebuilt a lot of the team site:
  - task ticks shared through Firebase (`4e38e2e`)
  - logbooks, deliverables, this diary, editable meeting notes and the logo (`93387c5`)
  - sign-in from the nav (`3b688bf`)
- Deadlines on the site: instructor meeting, report draft, survey and demo time (`5d1f649`).
- Wrote up all meeting notes from 7 Oct to 9 Dec from our group chat (`184db8f`).
- Uploaded the four deliverables, with student IDs and signatures blacked out on the public copies.
- Announced the demo: Mon 21 Dec, 15:40-16:00. Plan: meet in person Friday, presentation ready Saturday night, rehearsal Sunday.
- Wrote the draft survey for the demo (realism, sense of presence, controls, telling generated from real content, would you use it) and asked everyone to record a few short interviews this week.

## 2026-12-12 - Analysis and Requirements Report
- Set up the report document and added everyone by personal email so edits aren't anonymous.
- Asked everyone to read the report guideline before Tuesday's instructor meeting. Writing has to be done by Wednesday night because of the Automata exam on Friday.

## 2026-12-09 - Weekly meeting, repo moved
- Ran the weekly meeting on how we finish the demo.
- Moved the project repo into the team's GitHub organisation and added everyone.

## 2026-12-07 - Generation spike, first full pass
- Set up the generation environment: pinned SAM and inpainting models, VRAM and time check. (#19, `8ac503c`)
- Wrote the experiment plan and the run-record format. (#12, `a005ee5`)
- Click-to-mask with SAM. (#13, `f6e24a4`)
- Prompt-guided inpainting with recorded settings. (#14, `5c5b69d`)
- Multi-view consistency experiment. (#15, `54d7f05`)
- Go/no-go checklist and findings template. (#16, `6881702`)
- Opened the PRs for all of it.
- Booked the third instructor meeting for Tue 15 Dec 22:00, two days before the report is due.

## 2026-12-04 - Checking progress
- Checked who had opened issues and PRs. From now on everyone opens an issue before each PR and moves cards to "In review" when done.
- Added the demo tasks to the team task list (`2b3eeb3`) and the meeting notes so far (`66514e6`).
- Re-sent the GitHub invite to Muhammet Furkan.

## 2026-12-02 - Generation work starts
- Worked on the generation part locally, issue by issue: environment and pinned models first, then the experiment plan.
- Checked in on the rest of the team's progress before the weekend meeting.

## 2026-11-28 - Work split for the demo
- Ran the Saturday meeting where we split the implementation into five parts. I took **generation** (SAM + diffusion inpainting).
- Pinned the demo requirements from the course page so everyone knows what we have to show.
- Moved the weekly meeting to Saturdays for implementation progress.

## 2026-11-23 - Project Specification Document submitted
- Wrote the introduction with Muhammet Furkan.
- On the submission morning I fixed the formatting and references and submitted the PSD at 10:00.

## 2026-11-18 - PSD start and instructor meeting
- Opened the PSD document and shared the guideline and the new deadline (23 Nov).
- Asked that the content is written by us, not generated, after the presentation turned out generic.
- Second instructor meeting at 22:00 (notes on the meetings page).

## 2026-11-11 - Midterm week
- Midterm week, so no separate team meeting. We all attended the CS491 seminar.
- Followed up on the interview tasks from 29 Oct (Berke's municipality contact, AFAD's answer) so the findings would be ready for the PSD.

## 2026-11-04 - Demand evidence
- Asked everyone to finish their 29 Oct tasks before our meeting. Moved the meeting to in person after the seminar, then cancelled it when half the team couldn't stay, and asked for updates in the chat instead.
- Collected the updates: MyHeritage Deep Nostalgia (100M+ users) from Furkan K. as demand evidence, Berke's municipality contact, and AFAD's reply via Muhammet Furkan (no unit that could help; aid organisations in the region focus on physical help).

## 2026-10-31 - Website and task list
- Created the team website repo and the first task list page (`01cffa2`, `36daa6f`, `e3e7192`).
- Set up the GitHub organisation and invited everyone.
- Booked the instructor meeting for Wed 18 Nov 22:00.

## 2026-10-29 - Market research meeting
- Ran the weekly meeting (moved to Thursday).
- Brought in research on reminiscence therapy and VR for dementia care, insurance documentation of lost property, and place attachment and home-loss grief.
- Wrote down the open points: psychological impact, repeat use, extra inputs (archives, maps), which use cases are primary.
- My tasks:
  - ask my father about a museum use case
  - find someone at the municipality for the construction side
  - ask a psychiatrist who worked in the earthquake region

## 2026-10-25 - Market research task
- Asked everyone to collect evidence of demand for our primary and secondary use cases before Wednesday: articles, posts, anything, with a link and a short summary.

## 2026-10-23 - Repository and forms
- Created the cs491-revivant repository (`e5fd59f`) and the GitHub project board.
- Sent the project and student details to the Innovation Expert and uploaded the Project Information Form and Assessment of Innovation Form.

## 2026-10-22 - Innovation Expert presentation
- Presented my part: our solution and what makes it different. I finished my slides the night before.
- Joined from my phone because my laptop wasn't with me, and lost internet for a while.
- Afterwards we talked through the feedback: our focus is the inside of homes that are gone, which nobody models. Heritage and disaster work are secondary.

## 2026-10-21 - Presentation prep and the name
- Split the presentation in the weekly meeting.
- Proposed the name **Revivant** in place of the placeholder "Remnant". It sounds close to it and means bringing something back to life.

## 2026-10-19 - Picking the idea
- Wasn't well this week, so I asked the team to meet without me, pick the idea and contact the expert. The poll went 4-0 for lost places.

## 2026-10-14 - Expert
- Asked Uğur Hoca about our Innovation Expert. He wrote to one and later assigned Ateş Akaydın.

## 2026-10-10 - Proposals
- Split the research for the two proposals between pairs and opened a poll for who takes which.
- Shared the short proposal outline (based on the PSD template), the proposal documents and Uğur Hoca's Gaussian Splatting reading list.
- I researched both ideas and merged everyone's input into the documents.

## 2026-10-06 to 2026-10-08 - First meetings
- Organised our first team meeting (7 Oct), the supervisor meeting in EA403 (8 Oct morning) and the course instructor meeting (8 Oct evening).
- Opened the shared Drive folder for forms and deliverables.
- Listed the deliverable deadlines and Innovation Expert candidates.
- Wrote up our four project ideas and the research question for each.
- Turned Berke's and Gökay's notes into the minutes.

## 2026-09-30 - Weekly slot
- Collected everyone's schedules and set a regular meeting time: Wednesdays after the CS491 seminar, online or near the department.

## 2026-09-22 to 2026-09-29 - Supervisor
- Talked to Uğur Güdükbay. He liked the Gaussian Splatting direction and became our supervisor.
- Shared what everyone should read before we meet him: the Gaussian Splatting technique, the gsplat library, splats in game rendering and modelling specific domains, and the paper he sent.

## 2026-08-03 - Team
- Created the group chat, welcomed Furkan K. and started talking about ideas and the tech stack (Vulkan vs OpenGL).
