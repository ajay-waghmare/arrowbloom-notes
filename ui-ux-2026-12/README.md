# Arrow Bloom: flows, sound and UI/UX (6 Dec 2026)

Draft for Ajay's approval. Claude wrote it from the handoff checklist (sections D–F), Gemini's answers in
`10-questions-for-gemini.md` and public research. After approval, Claude writes one build spec per work package and
Gemini builds them on `feat/v1.1-engagement-upgrade`.

- **PDF:** `ArrowBloom-Flows-Sound-UIUX-2026-12-06.pdf` (25 pages, A4 landscape)
- **Contents:** research on what engages each age group, 8 principles, 11 flows, the sound and voice-praise design,
  the UI kit, 16 screen mock-ups, an all-ages checklist with the measurement plan, 11 decisions, 26 sources.
- **Source:** `src/kit.js` (the app's palette, CSS, components), `src/screens.js` (mock-ups at 1 px = 1 dp),
  `src/build.js` (the pages), `src/render.js` (Chrome headless to PDF).
- **Fonts:** `assets/fonts` holds Nunito and Inter (SIL Open Font License, latin subset).

Rebuild with Node 18+ and Google Chrome (set `CHROME` if it is not in the default place):

```
cd src
node build.js
node render.js
```

The mock-ups are illustrative. The colours, arrow styles, quest types and settings are read from the app's code;
the rest is the proposed design.

## Pictures of the 1.0.6 states (26 Dec 2026)

The 22 pictures in [`../specs-1.0.6/img/`](../specs-1.0.6/img/README.md) are drawn with the same kit, one state per
picture, for the build orders U1 to U5.

- **Source:** `src/mock106a.js` (Home, Calendar, Settings), `mock106b.js` (after a win), `mock106c.js` (sheets over
  the board), `mock106d.js` (the board) and `shared106.js` (the Level 47 board, the rim flowers, the flame).
- **Render:** `node shots106.js` writes the PNGs to `../../specs-1.0.6/img/` and reports any text that is cut, off
  screen or under 12 dp. `src/shot.js` is the helper behind it.
- **Check:** `node check106.js` compares the words of every picture with the spec text; `node states106.js` replays
  every partly cleared board to prove that the state can be reached; `node gallery106.js` writes the gallery page.
- The kit shows the design approved on 6 Dec. Where the app has moved on since (rim flowers, the icon before the
  text on white pills, the flame icon), the 1.0.6 pictures follow the app. The gallery page lists what must not be
  copied from the pictures into the app.
