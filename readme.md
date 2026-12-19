# WonderLab Grade 3 Science Explorer (v2: play-first)

Vanilla JS (classic scripts, no build step). Serve the folder over HTTP (`npx serve .` or VS Code Live Server) and open `index.html`.

## Structure
- `css/styles.css` styles, animations, game and map styles
- `js/config.js` storage key, defaults · `js/state.js` save/load + daily streak
- `js/curriculum.js` syllabus · `js/labdata.js` sorting-game data (item -> group), one or two rounds per chapter
- `js/utils.js` sound, XP (one-time rewards), lookups · `js/juice.js` confetti + Sparky the mascot
- `js/readings.js` discover cards · `js/games.js` sorting game · `js/quiz.js` quiz engine (chapter, practice, lightning)
- `js/ui/nav.js` header · `ui/garden.js` adventure map · `ui/poem.js` chapter view · `ui/manager.js` spelling coach + reset
- `js/main.js` entry point

## Chapter flow (inquiry-based)
1 Predict & test (Predict -> Experiment -> Observe -> Explain, `js/inquiry.js`) -> 2 Learn it (every concept as slides with read-aloud and quick checks, plus video, `js/learn.js`) -> 3 Explore (fun facts, riddles, do-at-home experiment, `js/extras*.js` + `js/explore.js`) -> 4 Sort it -> 5 Spell it -> 6 Book practice (Exercise A/B/C) -> 7 Star challenge (2+ stars masters the chapter).
Add or edit experiments in `INQUIRY` (first item in `pred` and `claims` is the correct one).

## Activities stage (new)
Stage 6 "Activities" (`js/tasks.js`, `js/tasks2.js`, data in `js/taskdata1-3.js`) turns every textbook activity and exercise from the syllabus into a playable card, plus the "Recall without looking" check (also shown at the end of Learn). `k` in each task is the index into the chapter's `activitiesAndExercises`; finishing a card ticks the Book-work checklist. Widget types: fill, mcq, tf, word, short, match, sort, multi, order, unscramble, wordsearch, crossword, maze, balloons, obs, foodchart, weatherlog, checkin, draw, plantlabel, heartbeat, steps, brain. Add a task by adding an item to `TASKS['ch-N'].items`.

## Chapters
All 15 chapters (Units 1–7). Ch 14–15 have no video link yet: add `videoUrl`/`videoTitle` in `js/curriculum.js` and a video slide appears automatically. `js/newdata.js` holds extras, experiments and games for ch 13–15.

## Themes
`css/themes.css` + `js/theme.js`: 🎨 button in the header, 5 themes (light, cream, mint, dusk, midnight), saved in the browser. Dark mode follows the OS on first visit.

## Old flow
1 Play the sorting game → 2 Discover cards → 3 New words → 4 Star challenge (2+ stars masters the chapter).
