# Logbook: Gökay Nuray

## 2026-12-18 - From scenarios to a use-case model
- I used Muhammet Furkan’s scenarios for the use-case model in our Analysis and Requirements Report.
- The team submitted the report at 01:35. Section 4.6.4 describes how I learned to use Spark. I already knew Three.js and camera controls from CS465, so I focused on how movement works in a Gaussian splat scene.

## 2026-12-16 - What runs in the browser?
- We settled on running the reconstruction pipeline manually for the demo. The GPU image was about 30 GB, and a failed setup could quietly leave us running the mock worker.
- For WP4, the important distinction was what the user downloads. In the hosted version we discussed, the server would reconstruct the scene and the browser would render the finished splat file, roughly 20 MB for our example.

## 2026-12-15 - Instructor meeting and report assignments
- I recorded the instructor meeting and Furkan Kırat transcribed it.
- I took the current system, non-functional requirements, use-case model and object/class model sections. Berke and I were paired for review.

## 2026-12-09 - Embedding the viewer
- We agreed to build the remaining demo features on branches from main and test them before merging.
- Furkan Kırat turned my standalone viewer into an embeddable component. That gave the web app a way to handle picking, notes, viewpoints and coverage in the scene.

## 2026-12-06 - Preparing for integration
- I had a working viewer and one pull request open. We agreed to merge the first versions of all five components before integrating them.
- Furkan Kırat took on the merges. My standalone viewer reached main through PR #43 the following day.

## 2026-12-05 - Standalone Gaussian splat viewer
- I built a browser viewer for local .splat files with Spark, Three.js and Vite. I used Spark’s documentation and online tutorials to adapt the camera controls to splat scenes.
- I added file validation, loading progress and error messages. Switching files releases the previous mesh.
- A few distant points can make an entire room look tiny. I sampled the splat positions and trimmed the outer 10% at each end of each axis to estimate the starting camera view. The scene itself stays intact.
- I scaled WASD movement to the scene size and added orbit, pan and zoom. For files above two million splats I enabled Spark’s level of detail to limit how many splats it draws at once.
- I documented setup and checks for switching between train.splat and room.splat and recovering from an empty file.

## 2026-11-28 - Taking ownership of WP4
- We split the demo into five work packages. I took responsibility for the 3D viewer in viewer/.
- The brief covered WebGL rendering, first-person movement, saved viewpoints, notes and a way to distinguish weak or generated regions. The first milestone was opening a reconstruction and navigating it.

## 2026-11-18 - Evidence of demand
- I found an Instagram account that could help us investigate demand for revisiting lost places.
- We discussed how much evidence we needed with our instructor while preparing the Project Specification Document. The account was a lead for further research.

## 2026-10-29 - Memory and mobile constraints
- I took the research task on Gaussian splatting performance, memory use and compression for mobile devices.
- The question for the viewer was how to keep a reconstruction small enough to transfer and light enough to navigate once loaded.

## 2026-10-22 - Presenting to the Innovation Expert
- Furkan Kırat and I presented the market research and competitors to Ateş Akaydın.
- The main gap he identified was evidence of demand. We needed examples of people who wanted to revisit places they had lost.

## 2026-10-21 - Planning the market comparison
- We chose to focus the presentation on reconstructing lost places from old photographs and videos.
- Furkan Kırat and I took the market research and competitor comparison. Muhammet Furkan would introduce the problem and briefly cover existing solutions.

## 2026-10-08 - Notes from the instructor meeting
- Berke and I took notes during the evening meeting. Dilara used them to prepare the minutes.
- The instructors favored the earthquake reconstruction idea and suggested contacting organizations such as AFAD. The autism-related idea would need input from specialists.

## 2026-10-07 - First team meeting
- I joined our first online meeting. We brainstormed project ideas and prepared questions for the next morning’s supervisor meeting.
