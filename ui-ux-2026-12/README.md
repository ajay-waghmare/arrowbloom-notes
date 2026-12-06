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
