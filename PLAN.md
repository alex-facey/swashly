## MVP

Type my name, pick a style, and Swashly writes the signature out stroke by stroke so I can see the order and direction of every stroke. I trace it on a canvas with a faint copy underneath that fades as I get better. Then I write it on my own and get a score for how close I was. The score is worked out stroke by stroke, so the page colours the parts where I drifted. Instead of picking a style, I can write my name a few times by hand and Swashly offers simpler versions of my own handwriting, with a slider that cuts the wiggles down. Every attempt is saved, so I can see my score and how consistent I am over the days. I can download the final signature as a transparent PNG or SVG. It runs in the browser with a mouse, a trackpad, a finger or a pen. Everything is free: no accounts, no paid services.

Pitch: **Design your signature, then make it muscle memory.**

## How it works

1. Record every pen stroke as a list of points (x, y, time).
2. Resample: turn every stroke into the same number of evenly spaced points, so the data doesn't depend on how fast I drew.
3. Normalize: move and scale the signature to a standard position and size, so it doesn't matter where on the canvas I wrote it or how big.
4. Compare with DTW (dynamic time warping): it lines up matching parts of two strokes even when one was drawn faster or slower, then adds up how far apart the matched points are.
5. The distance at each point becomes the heatmap colour, and the total becomes the score.

Steps 2 to 5 run in Python. The page only records, draws and shows results.

## Stack

- React with TypeScript and Vite (the page), with a canvas that records pen strokes using Pointer Events
- Python and Flask (the API)
- NumPy (the stroke maths)
- SQLite (signatures and attempts)
- Recharts (the progress graph)
- A single-stroke font (letters stored as pen paths in drawing order; the Hershey fonts are the first choice, licence checked in step 3)
- pytest, Vitest and GitHub Actions (tests run on every push)
- Vercel (the page) and Render (Flask), both free tiers
- Design skill for the coding agent: Anthropic's `frontend-design`

## Look

A page that feels like paper and ink and not like a form: the canvas is the main thing, the controls stay out of the way, and the pen animation is smooth. The real look comes from my inspiration photos in step 1, and every step builds its parts of the page to match that design. Starting ideas: warm off-white paper, ink-black strokes, one accent colour for the target, a heatmap that works for colour-blind people, and a pen that visibly writes when a signature is replayed.

## Things to know

- **Fonts:** normal fonts store letter outlines, so they can't be written out stroke by stroke. Single-stroke fonts store each letter as a pen path in drawing order, which is what the animation and the scoring need. Their licences differ, so I check the licence before adding one and keep the licence file in the repo.
- **Stroke count:** if my attempt has a different number of strokes than the target (I lifted the pen somewhere else), Swashly joins all strokes into one path and says so, so there is still a score.
- **Shape, not speed:** DTW ignores timing on purpose, so the score measures shape. Rhythm and speed could come later.
- **Mouse and trackpad:** no pressure, and it feels different from a pen. I test with a finger on my phone too.
- **Privacy:** a signature is personal. No accounts, a random ID kept in the browser, and a "Delete my data" button. Test data is made up or my own, never anyone else's signature.
- **Free hosting:** Render's free tier sleeps when nobody uses it, so the first request after a while is slow. The page shows a loading message instead of looking broken.

## Steps

10 steps. Steps can have substeps, listed as a checklist under the step. "(I code)" means I write that file myself.

- [ ] Step 1: Setup and design (repo, tools, the look I approve, and an empty page that talks to an empty API)
  - [ ] Claim the name: GitHub repo `swashly`, a WHOIS check on swashly.com and swashly.app, a CIPO and USPTO search for SWASHLY
  - [ ] venv, requirements.txt, folders, .gitignore
  - [ ] Vite, React and TypeScript page (made with `npm create vite@latest web -- --template react-ts`), Flask API, the page calls `/health`
  - [ ] GitHub Actions runs pytest and Vitest on every push
  - [ ] AI installs the design skill itself by running `npx -y skills add anthropics/skills --skill frontend-design --agent codex` (`--agent claude-code` in Claude Code), then I start a new session if it doesn't show up in the skills list
  - [ ] I put inspiration screenshots in `inspo/`; AI describes the look back to me
  - [ ] HTML mockup of the main screen that I approve first
  - [ ] Tests, doc
- [ ] Step 2: Record and replay strokes (draw on the canvas, and Swashly remembers every stroke and can replay it)
  - [ ] `recorder.ts` turns pointer events into strokes: x, y, time, and where the pen lifts (I code)
  - [ ] The stroke format, written as TypeScript types: a signature is a list of strokes, a stroke is a list of points
  - [ ] `replay.ts` draws a saved signature stroke by stroke, with a speed control
  - [ ] Works with mouse, trackpad and touch, and stays sharp on high-resolution screens
  - [ ] Tests, doc
- [ ] Step 3: Signatures from a name (type a name, get a few styles, watch one being written)
  - [ ] Add a single-stroke font and its licence file (licence checked first)
  - [ ] `fonts.py` turns a name into strokes in the font's drawing order
  - [ ] Styles: slant, spacing, size, and an optional underline or flourish stroke; 3 or 4 presets
  - [ ] `/signatures` returns the options for a name
  - [ ] Page shows the options and replays the one I pick
  - [ ] Check by eye: do the styles look like real signatures? If not, add fonts or tune the flourish before moving on
  - [ ] Tests, doc
- [ ] Step 4: Trace mode (trace the signature with a faint copy under my pen)
  - [ ] Faint copy of the target drawn under the canvas, with a fade slider and a hide button for writing from memory
  - [ ] Highlight the stroke I should draw next, with a dot where it starts
  - [ ] Clear and try again
  - [ ] Tests, doc
- [ ] Step 5: Score an attempt (compare my attempt with the target and get a number)
  - [ ] `resample.py`: every stroke to the same number of evenly spaced points (I code)
  - [ ] `normalize.py`: move and scale a signature to a standard position and size (I code)
  - [ ] `dtw.py`: dynamic time warping between two strokes, returns the distance and which points matched which (I code)
  - [ ] `score.py` runs the pieces on a whole signature and turns the distance into a score from 0 to 100
  - [ ] Handle an attempt with a different number of strokes
  - [ ] `/score` endpoint, and the score shown after each attempt
  - [ ] Tests, doc (small examples I can work out on paper)
- [ ] Step 6: Score check (the go or no-go: can the score tell my signature from other things?)
  - [ ] Button that saves my attempts as JSON files
  - [ ] Record 15 attempts at my signature and 15 of other things (other names, a rushed version, scribbles)
  - [ ] `score_check.py` picks random pairs and reports how often two attempts at the same signature score closer than an attempt at a different one
  - [ ] Decide: go, fix, or backup
  - [ ] Tests, doc
- [ ] Step 7: Heatmap (show exactly where I drifted)
  - [ ] `score.py` also returns the distance at every point of my attempt
  - [ ] Colour my attempt on the canvas from close to far, with a legend and colours that work for colour-blind people
  - [ ] Replay my attempt next to the target, with the heatmap on
  - [ ] Tests, doc
- [ ] Step 8: My own handwriting (write my name a few times and get versions of my own hand)
  - [ ] "Write your name 3 times" screen
  - [ ] `own.py` picks the most typical attempt: the one closest to the other two
  - [ ] `simplify.py`: Ramer-Douglas-Peucker removes points that don't change the shape (I code)
  - [ ] Smoothing so the result doesn't look jagged
  - [ ] Simplify slider, with the result shown live
  - [ ] Save the chosen version as my target and use it in trace mode
  - [ ] Tests, doc
- [ ] Step 9: History and progress (every attempt saved, a graph, a streak)
  - [ ] `db.py` saves signatures and attempts in SQLite
  - [ ] A random ID kept in the browser, no accounts
  - [ ] List of attempts and a score-over-time graph
  - [ ] Consistency line: how close my last few attempts are to each other
  - [ ] Daily practice streak
  - [ ] The faint copy fades by itself as my scores go up
  - [ ] "Delete my data" button
  - [ ] Tests, doc
- [ ] Step 10: Polish, export and release
  - [ ] Download the signature as a transparent PNG or SVG
  - [ ] Loading message for the slow first request on free hosting
  - [ ] Hover and click touches, empty states, phone layout (tested with my finger)
  - [ ] Keyboard focus and text sizes checked
  - [ ] Deploy: the page on Vercel, Flask on Render
  - [ ] README with a demo GIF and the score-check table
  - [ ] GitHub release
  - [ ] Tests, doc

## Step 6: go or no-go

The score is the whole point of Swashly, so I check it before building on it. These numbers are starting targets, and I adjust them once I see real data.

- **Go:** at least 90% of random pairs come out right, meaning two attempts at the same signature score closer than an attempt at a different one, and the score ranges of the two groups barely overlap.
- **Fix, then check again:** between 75% and 90%. Spend at most two days on the number of resampled points, how I normalize size, and how I handle the start and end of strokes.
- **Backup plan:** still under 90% after that. Compare the direction the pen is travelling (the turning angle at each point) instead of raw positions. It doesn't care about size or position at all. Steps 7 to 10 stay the same.

## File split

Each file has one job. When a step finishes, I comment the files that step created or changed.

```
swashly/
  swashly/
    core/
      resample.py
      normalize.py
      dtw.py
      score.py
      simplify.py
      own.py
      fonts.py
      db.py
    checks/
      score_check.py
    data/
      fonts/
    api.py
  web/
    src/
      lib/
        recorder.ts
        replay.ts
  tests/
  docs/
  inspo/
  .github/workflows/tests.yml
  PLAN.md, learningLog.md, README.md, requirements.txt, .env
```

| File | Its one job | Step | I code |
|---|---|---|---|
| `web/src/lib/recorder.ts` | Turns pointer events into strokes | 2 | yes |
| `web/src/lib/replay.ts` | Draws a signature stroke by stroke | 2 | |
| `core/fonts.py` | Turns a name into strokes from a single-stroke font | 3 | |
| `core/resample.py` | Gives every stroke the same number of evenly spaced points | 5 | yes |
| `core/normalize.py` | Moves and scales a signature to a standard position and size | 5 | yes |
| `core/dtw.py` | Matches two strokes point by point and measures the distance | 5 | yes |
| `core/score.py` | Scores a whole attempt and gives the distance at each point | 5, then 7 | |
| `checks/score_check.py` | Measures whether the score can tell signatures apart | 6 | |
| `core/simplify.py` | Removes points that don't change the shape (Ramer-Douglas-Peucker) | 8 | yes |
| `core/own.py` | Picks the most typical of my attempts | 8 | |
| `core/db.py` | Saves and loads signatures and attempts from SQLite | 9 | |
| `api.py` | The bridge: gives the page signatures, scores and history | 1, then grows each step | |
| `web/src/` | The page: canvas, trace mode, heatmap, graph | 1, then grows each step | |
| `tests/` | One test file per core file (e.g. `test_dtw.py`) | each step | |

`core/` is plain Python and never touches Flask, so it can be tested on its own. `api.py` is the only file that knows about the web. `recorder.ts` keeps its logic apart from the browser events so it can be tested too.

## How I'm using AI

- Build the project plan and AGENTS.md
- Explain each new concept before the code
- Write the failing tests and empty function shells for the files I code, then review what I wrote
- Write the rest of the code (without comments)
- Review the comments I add
- Write a doc for each step, plus tests for the core logic

For every step:
1. AI explains the new concepts in simple English.
2. For the files marked "I code", AI gives me the function names, what goes in and out, and the tests. I write the code until the tests pass. AI only gives the smallest hint when I'm stuck, and reviews my code after.
3. AI writes the rest of the step, with no comments.
4. I add comments in my own words. My own files I comment fully. For the rest I use a short guide (10 spots at most). AI reviews them once.
5. I run the manual test checklist and the pytest and Vitest tests.
6. Understanding check: I explain the step in a short paragraph, then answer 2 quiz questions.
7. I write my rough notes in `learningLog.md`.
8. I do the git add, commit and push myself. AI tells me when to commit and gives an example message.
9. AI opens the PR and merges it, only after my OK each time. No AI attribution anywhere.

The goal is that I can explain every file in this project without notes, and that I wrote the core of the scoring myself.

## Ideas after the MVP

- Score speed and rhythm as well as shape
- Fewer pen lifts: join strokes that start where the last one ended
- Print the faint copy to practise on paper
- Compare an attempt with my best one so far
- More fonts and flourish styles
