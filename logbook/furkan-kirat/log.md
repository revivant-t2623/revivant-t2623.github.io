# Logbook: Furkan Kırat

Newest entries first. Commit hashes are from cs491-revivant. Work-package numbers (WP1 and so on) are from `docs/04-work-breakdown.md`: mine is WP1, the reconstruction pipeline in `worker/`.

## 2026-12-19 - Demo machine and run guide
- The demo runs on my computer, so I run it.
- Wrote `RUN.md`: copy-paste commands for every way to run Revivant (Docker with GPU, fake worker, mock, native). (`b494de7`, `967335a`)

## 2026-12-12 - Analysis and Requirements Report
- Wrote my parts of the report:
  - 3.1 Overview (architecture, ported from the PSD §1.2)
  - 3.5.5 UI Mockups (new)
  - 4.1.1 Constraints (ported from PSD §1.3.2 and §1.3.3)
  - 4.6.4 Individual learning (my own)

## 2026-12-09 - Real pipeline joins the demo slice
- Found that coverage and the viewer's "up" direction were in different coordinate frames. Export and coverage now use one documented viewer frame, and "up" is estimated from the cameras' level right axes. (`2102848`, `8b18557`, ADR-018)
- Coverage is now computed by default, since the viewer shows it. (`c192971`)
- First run of the real worker inside the GPU compose stack: every job failed after 0.2 s because the runner resolved the venv's symlinked interpreter. Fixed on `server/worker-python-venv`. Both problems are in the challenge log.
- Wrote the demo runbook with the commands, results of P1.6/P2.1, and which code to run. (`f8eb96f`, `0b30375`)

## 2026-12-07 - Merged everything into main
- As agreed in Sunday's meeting, merged the open PRs into `main`: the worker stack (WP1, PRs #1-#11) and the server, viewer, generation and client stacks. (`4a3ed72`, `fc28618`, `b1427af`, `300933f`, `a15f0fe`)

## 2026-12-02 - Coverage, tuning and the demo scene
- Coverage stage: how many camera frustums see each gaussian. (`418f7d1`, P2.6)
- Demo evidence figures and the training curve in the report. (`e7ac7bd`, P2.5)
- Tuned for the 8 GB GPU: results for training steps against gaussian cap. (`45828bc`, P1.7)
- `--settings` override for manual runs, and documented the precomputed demo scene and its settings. (`a7ae3f6`, `13da9e2`, P2.4)

## 2026-12-01 - Pipeline end to end on the real room
- COLMAP stage. (`c383e84`, P1.3)
- Train stage wrapping the gsplat example trainer. (`9dd719b`, P1.4)
- Export stage: PLY to the 32-byte `.splat`. (`35e3f19`, P1.5)
- GPU environment Dockerfile and verify script, with gsplat built without 3DGUT/2DGS. (`60bae0b`, `cd10e55`, P0.3)
- Verified preprocess, COLMAP and gsplat on the `room_full` capture. (`09483a3`, P0.1, P0.4)
- Wrote down the capture constraints (same room, one session, one phone) and what was waiting on a person. (`10af971`, `88b6e19`) Filled in the capture notes; consent is internal-only. (`b1d27bf`)
- Ran the real worker on broken inputs, one per error code, and fixed the three cases that failed: wrong error code for unrelated photos, progress jumping to 100%, trainer processes left alive after stopping. (`282c3cd`, P2.2; challenge log) Also removes COLMAP's `database.db` after a successful job. (`f815f45`)

## 2026-11-30 - Worker skeleton and preprocess
- Job runner skeleton: reads the job JSON, writes `status.json`, uses the error codes, resumes after a stop. (`d39d201`, P1.1)
- Preprocess stage: frame extraction and filtering. (`6d25db6`, P1.2)
- Assigned the owners in the work breakdown. (`5b16f1b`)

## 2026-11-28 - Work split for the demo
- In the Saturday meeting we split the implementation into five parts. I took **WP1, the reconstruction pipeline** (frame extraction and filtering, COLMAP, gsplat training, `.ply`/`.splat` export and a compressed copy, coverage).
- My first task: record a room dataset (100+ photos or a slow video) for everyone to use.
- Added the project docs and shared contracts to the repo. (`d0ffb3d`)

## 2026-11-18 - Instructor meeting
- Recorded the second instructor meeting and wrote a summary from the transcript, so the PSD briefing is written down.

## 2026-11-04 - Demand evidence
- Brought MyHeritage Deep Nostalgia (animates old family photos with AI, over 100M users) as evidence that people want this.
- My task from 29 Oct was online market-demand research; this was the result.

## 2026-10-22 - Innovation Expert presentation
- Emailed the Innovation Expert, Ateş Akaydın, and sent the Zoom link.
- Presented the market research and competitors part, together with Gökay. The expert's main criticism was proof of market demand, which became the next task.
- Filled in and uploaded the Project Information Form on 23 Oct.

## 2026-10-14 - Autism proposal
- Took the autism proposal and reported what I found:
  - the reconstruction would have to be close to flawless, since visual glitches could trigger the children
  - the ethical checks would be a lot more work
  - on mobile the splats would need compressing from about 1-2 GB to about 50 MB, which costs realism
- With Berke, showed the proposals to Uğur Hoca on 16 Oct.

## 2026-10-07 to 2026-10-08 - First meetings
- Joined the first team meeting (7 Oct), the supervisor meeting and the course instructor meeting (8 Oct).
- With Muhammet Furkan, explained the project ideas at the instructor meeting.

## 2026-09 - Reading
- Read some of the papers Uğur Hoca recommended on Gaussian Splatting.

## 2026-08-03 - Joined the team
- Joined the group chat. We started talking about ideas and the tech stack.
