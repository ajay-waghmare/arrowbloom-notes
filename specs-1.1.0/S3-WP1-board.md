# S3 · WP-1: the living board

> **For Gemini**
> - **Design:** Arrow Bloom design PDF v3, approved by Ajay on 6 Dec 2026. Pages 9 (F2, F3), 18 (board and blocked screens) and 26 (build changes).
> - **Decision:** D8, a neutral sightline.
> - **Branch:** `feat/v1.1-engagement-upgrade`. Build after S2.
> - **Size:** L.

## 1. Why

The board is the hero. Every tap should feel good, and progress should be visible:

- Each escaped arrow leaves a flower behind.
- A pressed arrow lifts and shows the path it will take.
- A blocked arrow shows clearly what stopped it, without words.
- Big boards can be zoomed, so they stay readable at any age.

This spec gives `ArrowCanvas` the B look and these behaviours. It also gives other screens two non-interactive boards:
- the cleared board as a little garden, for the celebration trophy;
- a static preview, for Home.

Flows and decisions it delivers: F2 (look, press, release, clear), F3 (the blocked tap), D8. It also covers Section E WP-1: pinch-zoom and pan, the press-down ray preview, and the petal scatter.

## 2. Scope

**In**
- Arrow geometry and colours in B.
- Garden-tinted dots.
- Persistent blooms.
- Arrow states: rest, press, hint, blocked and escape.
- The neutral sightline.
- Pinch zoom with pan, and the reset pill.
- The clear cascade.
- `ClearedGardenBoard` and `BoardPreview`.
- Tap marker for the hero board.
- Performance.

**Out**
- The board card, the board shake and the chips: S5.
- Hero board behaviour on Home: S4.
- Celebration layout: S7.
- Sounds: S2. S3 only calls `vm.onArrowPressed`.

**Files you own**
- `ui/components/ArrowCanvas.kt`, which you may split into:
  - `ui/board/BoardGeometry.kt`
  - `ui/board/BoardPainter.kt`
  - `ui/board/BoardZoom.kt`
  - `ui/board/ClearedGardenBoard.kt`
  - `ui/board/BoardPreview.kt`

**Files you touch**
- `ui/GameViewModel.kt`:
  - `onArrowPressed`;
  - the clear delay;
  - starting the bloom swell at the last escape.
- `ui/theme/Color.kt`: add `Stem #8CC7A1` and `Leaf #5DAF80`.

**From S1:** `LocalGardenTheme` (accent, dot), `LocalReduceMotion` and `RoundAction`'s styling, which the zoom pill reuses.

## 3. The design

Images: `img/board.png` shows press, blooms and dots; `img/stuck.png` shows blocked and hint; `img/outcome.png` shows the trophy garden; `img/day0.png` shows the tap marker.

Measurements are in cells: `k` = cell size in px. The source is `kit.js` `board()` and `arrowShape()`.

### 3.1 Geometry

| Part | Rule |
|---|---|
| Line | width **0.15k**. Round caps and round joins. It starts at the tail cell centre, so drop today's `TAIL` overhang; the round cap gives 0.075k. There is **no dp cap**: today's 5 dp cap goes. |
| Bends | rounded, radius **0.26k**, capped at half of each segment. Built as line-to plus quad-to at each corner. |
| Head | a filled triangle. The tip sits **0.4k** ahead of the head cell centre, the base 0.03k behind it, and the half-width is **0.25k**. It is outlined in its own colour with a 0.05k round join, which softens the corners. |
| Colours | line = `ArrowStyle.strokeColor`, head = `ArrowStyle.tipTint`. INK uses `palette.ink` for both, as today. |
| Dots | on **empty playable cells only**. Not where an arrow lies, not where a bloom is, and not on cells under an active sightline. Radius `min(0.062k, 3 dp)`, colour `LocalGardenTheme.dot`. |
| Grid | only when Grid is on: today's 1 dp `GridLine` rects. |
| Max cell | keep 64 dp. |

### 3.2 Blooms: a flower stays where each arrow escaped

Every arrow with `state == ESCAPED` draws a bloom at its **head cell**. It comes from board state, so it survives restore and rotation.

The bloom has radius **r = 0.37k** and these parts:

- **Petals:** five petal ellipses at (cx, cy − 0.5r), with rx 0.37r and ry 0.54r, rotated i·72° + rot, where rot = (col·29 + row·47) mod 72.
  - Fill: a radial gradient centred at the petal's bottom, `#FF6E9D` → (0.6) `#FF97B8` → `#FFC6D8`.
  - Edge: `#EC6A96` at 50% alpha, 0.05r wide.
- **Core:** radius 0.3r, a radial gradient (centre 0.38, 0.34, radius 0.75) `#FFE899` → `#FFB21F`, with a `#E6A000` edge 0.05r wide.
- **Glint:** a white circle of radius 0.09r at (cx − 0.09r, cy − 0.1r), alpha 0.75.
- **Shadow:** `#A3204A` at 25%, offset y 0.03k, blur 0.035k. Draw it as a pre-blurred bitmap, or as an offset darker copy at 15% alpha. Never blur per frame.

Blooms are the same pink in every garden: they are the game's signature. The petal **puff** on escape uses the garden's `palette.petals`.

### 3.3 Arrow states

| State | Look | Motion | Reduce motion |
|---|---|---|---|
| Rest | as in 3.1 | none | none |
| **Press** (finger down on an arrow) | Line and head in **accent**. A halo stroke 0.5k at 13% accent along the arrow and tip. A lift shadow: an accent stroke at 20%, 0.21k wide, offset y +0.08k, drawn under the arrow. The **sightline** (3.4). | shows at once | same, no lift offset |
| **Hint** (`hintArrowId` or `guidedArrowId`) | Line and head in accent. A glow stroke 0.6k at 17% accent along the whole arrow and tip. Two rings at head + 0.1k: radius 0.52k (stroke 0.05k, alpha 0.45) and radius 0.66k (stroke 0.035k, alpha 0.22). | the rings breathe: radius ×1.0→1.08, alpha ×0.7→1, 700 ms, reversing (today's pulse timing) | static |
| **Blocked** (`blockedEvent`) | Red `AccentError`. It slides forward `freeSteps` and back, as today. Then for 600 ms it rests **0.1k back** toward its tail, with a **dashed red trace** from the tip to 0.34k before the contact point and a **half starburst** at the contact. Contact point = blocker cell centre − 0.16k along the direction. The trace is 0.06k wide, dashes 0.09k/0.11k, alpha 0.45, round caps. The starburst is 4 rays at ±52° and ±105° from the backward direction, from 0.1k to 0.27k, 0.065k wide, plus a dot of radius 0.06k. Then trace and burst fade over 200 ms. | slide: today's `bumpDurationMs`. The board shake is S5's. | No slide or shake. The arrow turns red with a red halo (0.5k at 20%) for 600 ms, with trace and burst static, then fades 150 ms. |
| **Escape** | today's slide out along the track (FastOutLinearIn, `220 + 24·reach` ms, at most 700), coloured `tipTint`. As the head crosses the edge: today's **petal puff** in garden petals. At the start, a **ripple** at the head cell: a circle from 0.3k to 0.9k, accent stroke 0.05k, alpha 0.35→0 over 350 ms. When the tail leaves the head cell, the **bloom** scales 0→1.08→1 (spring, 300 ms). | as written | The arrow fades out over 150 ms and the bloom fades in over 150 ms. No puff, no ripple. |

### 3.4 The sightline (D8: neutral)

While an arrow is pressed, draw a dashed line from tip + 0.18k straight to the **board edge**:

- **Line:** accent, 0.075k wide, dashes 0.13k/0.13k, round caps, alpha 0.8.
- **Chevron:** at edge + 0.36k beyond the edge. Two arms of 0.2k, 0.085k wide.
- **Layer:** drawn **under** arrows and blooms, above dots. It looks the same whether the path is free or blocked. It never turns red or green, and the dots along the whole line are hidden so it reads clean.
- **Cancelled:** when the finger moves beyond touch slop or a second finger lands. Then there is no tap.
- **Released over the same arrow:** this is the tap: call `onArrowTapped`.

### 3.5 Zoom and pan (F2 "Look")

- **Pinch:** zooms 1×–2.4× around the focal point. Pan works only when zoom is above 1×, clamped so the board never leaves its card.
- **Taps:** map through the inverse transform.
- **Gestures:** one gesture loop. The first finger down starts a possible press. A second finger switches to transform: the press is cancelled and no tap happens. Movement beyond slop while zoomed means pan. A finger up without either means a tap.
- **Reset pill:** when zoom is above 1.05×, show a **"1×" pill** at the top-end of the board card, 8 dp inset. It is 40 dp high, white, accent text 15 sp ExtraBold, with the chip shadow, and its touch target is 48 dp. Tapping it animates back to 1× in 250 ms (Reduce motion: instant). TalkBack label: "Reset zoom".
- **Saved state:** `BoardZoomState(scale, offset)` uses `rememberSaveable` keyed by `boardSeq`. A new board starts at 1×. Rotation keeps the zoom (S8).

### 3.6 Board clear cascade (F2 "Clear")

When the last arrow escapes:

1. After its flight ends, every bloom pulses in a wave, ordered by distance from the last arrow's head: scale 1→1.3→1 over 260 ms, starting 25 ms apart.
2. At the same time, the dots fade out over 300 ms.
3. `GameViewModel` starts `music.bloomSwell()` (S2) **at the last escape**, not in `finishBoard`.
4. Raise `COMPLETE_DELAY_MS` from 520 to **900 ms** so the cascade is seen before the celebration springs in. Reduce motion: 400 ms, with a single 150 ms brightness fade instead of the wave.

### 3.7 Boards for other screens

**`ClearedGardenBoard(board: Board, modifier, bloomRadius: Float = 0.5f, ground: Boolean = true)`**
- Non-interactive. It draws the cleared board as a little garden. Source: kit `board({stems: true})` and `img/outcome.png`.
- **Ground:** a rounded panel (16 dp corners) with the garden tint gradient.
- **Stems:** along **every** arrow's body path. Colour `Stem #8CC7A1`, width 0.13k, round caps and joins, bends with radius 0.26k.
- **Leaf:** one `Leaf #5DAF80` leaf per arrow on its **longest straight run**, only if that run is at least 1.5k long. It sits at 45% of the run, length 0.46k, alternating sides by arrow index, angled about 35° off the stem.
- **Blooms:** a bloom at each head (3.2), with radius `bloomRadius × k`.
- **Uses:** S7's trophy (on a white card, 8 dp padding) and the garden-complete bed.
- **Gestures:** none. Semantics: decorative (`clearAndSetSemantics {}`).

**`BoardPreview(board: Board, palette: GardenPalette, modifier)`**
- Static rest drawing, with no input, used by S4's garden card mini board.
- Pass a board snapshot. Draw it once into an `ImageBitmap` cached by `(board id, size)`.

**Tap marker** (`ArrowCanvas(tapMarker: GridPos?)`)
- Used by S4's hero board: a ring of radius 0.6k (accent stroke 0.04k, alpha 0.35), a filled circle of radius 0.38k (accent 16%), and a white centre dot of radius 0.12k with an accent stroke 0.05k.
- Pulses with scale 1→1.12 over 900 ms, reversing. Static with Reduce motion.

### 3.8 Performance and accessibility

**Performance**
- Build rest paths **once per board state**, in `drawWithCache`. The cache key is `boardSeq`, `remainingArrows`, the canvas size, the arrow style and the set of escaped ids.
- Overlays are drawn on top without rebuilding the cache: press, hint, blocked, flights, cascade and ripple.
- Moving arrows reuse one `Path` per flight with `rewind()`. No `List` or `Path` allocation per frame for resting arrows. Today every resting arrow allocates a list and two paths on every frame.
- Target: 60 fps on a 15-column board (the endless garden) during an escape and a cascade, on a mid-range AVD (Pixel 6a profile). Profile GPU rendering must show no frames over 16 ms during the cascade.

**Accessibility**
- Keep `a11y_board` ("Board of N by M, X arrows left") as the board's description.
- Zoom is how players with low vision or less precise fingers get bigger targets.
- Never colour alone. A blocked arrow also moves, and shows a trace, a burst and a broken heart (S5). A hint has rings, not only colour.

## 4. Today in the code (`85682bc`)

| Fact | path:line | Quoted line |
|---|---|---|
| Line is 0.13 of a cell… | `app/src/main/java/com/aweagle/arrowbloom/ui/components/ArrowCanvas.kt:69` | `private const val STROKE_PER_CELL = 0.13f` |
| …capped at 5 dp (remove the cap) | `app/src/main/java/com/aweagle/arrowbloom/ui/components/ArrowCanvas.kt:70` | `private val MAX_STROKE = 5.dp` |
| Head sizes in line widths (replace with cell-based sizes) | `app/src/main/java/com/aweagle/arrowbloom/ui/components/ArrowCanvas.kt:78` | `private const val HEAD_HALF_WIDTH = 1.4f` |
| Butt caps and miter joins (become round) | `app/src/main/java/com/aweagle/arrowbloom/ui/components/ArrowCanvas.kt:368` | `drawPath(path, color, alpha = alpha, style = Stroke(strokeWidth, cap = StrokeCap.Butt, join = StrokeJoin.Miter))` |
| Dots are grey and 0.075 of a cell | `app/src/main/java/com/aweagle/arrowbloom/ui/components/ArrowCanvas.kt:271` | `val dot = min(cell * 0.075f, MAX_DOT.toPx())` |
| Petal bursts are transient: nothing stays on the board | `app/src/main/java/com/aweagle/arrowbloom/ui/components/ArrowCanvas.kt:97` | `private class Bloom(val at: Offset, val petals: Int, var life: Float, val maxLife: Float)` |
| Taps fire on finger up, with no press state and no zoom | `app/src/main/java/com/aweagle/arrowbloom/ui/components/ArrowCanvas.kt:260` | `detectTapGestures { tap ->` |
| Every resting arrow allocates on every frame | `app/src/main/java/com/aweagle/arrowbloom/ui/components/ArrowCanvas.kt:289` | `val pts = stretch(track, -TAIL, (arrow.body.size - 1).toFloat()).map(geo::px)` |
| Escape slide timing (keep) | `app/src/main/java/com/aweagle/arrowbloom/ui/components/ArrowCanvas.kt:183` | `val duration = (220 + 24 * reach).toInt().coerceAtMost(700)` |
| Bump timing the view model waits for (keep) | `app/src/main/java/com/aweagle/arrowbloom/ui/components/ArrowCanvas.kt:66` | `fun bumpDurationMs(freeSteps: Int): Long = (280L + 70L * freeSteps).coerceAtMost(900L)` |
| Delay before the outcome (raise to 900 ms) | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:1296` | `private const val COMPLETE_DELAY_MS = 520L` |
| Arrow styles have line and head colours | `app/src/main/java/com/aweagle/arrowbloom/cosmetics/ArrowStyles.kt:16` | `val tipTint: Color,` |

## 5. Build steps

1. **Geometry** (`BoardGeometry.kt`). Write pure functions over cells:
   - `roundedPolyline(points, radius)` and `arrowHead(head, dir, k)`;
   - `sightlineEnd(head, dir, cols, rows)` and `contactPoint(blockerCell, dir, k)`;
   - `bloomRotation(col, row)` and `longestRun(body)`.

   Make them pure and unit-tested (section 8). Build into a supplied `Path` so nothing is allocated per frame.
2. **Painter** (`BoardPainter.kt`). Write `DrawScope` functions:
   - `drawDots`, `drawArrowRest`, `drawArrowPressed`, `drawHint`;
   - `drawBlockedTrace`, `drawBloom`, `drawStem`, `drawLeaf`;
   - `drawSightline`, `drawRipple`, `drawTapMarker`.

   Colours come from `GardenTheme` and `ArrowStyle`.
3. **`ArrowCanvas`.** The new signature is additive. Today's callers keep working with defaults.
   ```kotlin
   fun ArrowCanvas(board, palette, arrowStyle, escapeEvent, blockedEvent, hintArrowId, guidedArrowId = null,
                   showGrid, contentDescription, onArrowTapped,
                   modifier = Modifier, onArrowPressed: (Int?) -> Unit = {}, zoomState: BoardZoomState? = null,
                   tapMarker: GridPos? = null, interactive: Boolean = true)
   ```
   - Replace `detectTapGestures` with the gesture loop in 3.5.
   - Call `onArrowPressed(id)` on press and `onArrowPressed(null)` on release or cancel.
   - Keep the flight logic, and add the ripple, the bloom entrance and the cascade.
4. **`BoardZoom.kt`.** Add `BoardZoomState` (saveable), `Modifier.boardTransform(state)` and `BoardZoomPill(state)` (S5 places the pill).
5. **`ClearedGardenBoard` and `BoardPreview`** (3.7).
6. **View model.**
   - Add `fun onArrowPressed(id: Int?)`. On a non-null id it calls `music.pressTick()` and `feedback.tick()` (S2). It ignores input once the board is finished.
   - Move the bloom swell to the last escape (3.6), and set `COMPLETE_DELAY_MS = 900L` (400 ms with Reduce motion).
7. **Delete** the old transient-only bloom drawing. The petal puff stays, built on the same particle code.

## 6. Strings

| Key | English | Translate |
|---|---|---|
| `zoom_reset` | 1× | no (a symbol) |
| `a11y_zoom_reset` | Reset zoom | yes |

`a11y_board` already exists and is reused.

## 7. Settings, Remote Config and analytics

| Kind | Key | Notes |
|---|---|---|
| Event | `board_zoom` | Params: `level`, `max_scale` (rounded to 0.1). Sent once per board, when the zoom first goes above 1.2×. Tells us who needs bigger boards. |

No prefs and no Remote Config.

## 8. Tests

**`BoardGeometryTest`**
- The head tip is 0.4k ahead of the head centre in each of the 4 directions.
- The bend radius is capped at half of a short segment: 0.26k on a 0.4k segment gives 0.2k.
- `sightlineEnd` reaches the edge cell boundary in all 4 directions, including from a cell at the very edge.
- `contactPoint` is at the blocker centre − 0.16k.
- `bloomRotation(3, 5)` = (3·29 + 5·47) mod 72 = 322 mod 72 = **34**.
- `longestRun`:
  - an L-shaped body of runs 3 and 1 picks the run of 3;
  - a run shorter than 1.5k means no leaf;
  - a run of exactly 1.5k means a leaf.

**`ZoomMathTest`**
- Scale is clamped to [1, 2.4].
- Pan is clamped so the board never leaves the card.
- The inverse transform maps a tap at (x, y) back to the right cell at 1×, 2× and 2.4×.

**`GestureRulesTest`** (pure state machine)
- down then up within slop means a tap;
- down, then a second finger, means no tap;
- down, then a move beyond slop at 1×, means no tap and no pan;
- the same at 2× means a pan.

## 9. Prove it

Save in `evidence/1.1.0/S3/`:

- `board-rest.png`: Lagoon, 7 × 9, a few blooms. Compare with `img/board.png`.
- `board-press.png`: finger held on an arrow, sightline to the edge.
- `board-press-blocked-path.png`: an arrow whose path is blocked. The sightline looks **identical** to the free case (D8).
- `board-blocked.png`: red, bumped back, trace and burst. Compare with `img/stuck.png`.
- `board-hint.png`: glow and rings.
- `board-zoom-2x.png`: 2.4× with the 1× pill.
- `trophy.png`: `ClearedGardenBoard` for a cleared 7 × 9.
- `cascade.mp4`: the last escape, the cascade and the celebration entrance.
- `perf-endless.png`: the Profile GPU rendering bars during a cascade on a 15-column board.

Accessibility checks:
- A blocked tap is understandable with colour vision simulated as deuteranomaly (Developer options).
- Zoom works with TalkBack off and on.
- With Reduce motion on, no movement except fades.

## 10. Done when

- [ ] Every row in 3.1–3.8 is built and matches the images.
- [ ] The sightline is neutral.
- [ ] Zoom and tap mapping are correct.
- [ ] Unit tests are green (the three new classes plus the existing ones).
- [ ] Lint shows 0 errors, `AllStringsTranslatedTest` passes and the R8 release build is OK.
- [ ] The evidence is saved and shows 60 fps on the endless board.
- [ ] The journal entry is written and pushed.
- [ ] You told Ajay: "S3 ready for Claude's review".

## 11. Risks and decisions (the default in bold is approved: Ajay, 6 Dec)

| Question or risk | Decision |
|---|---|
| Lines at 0.15k get thick on tiny boards; Level 1 has 64 dp cells, so the line is 9.6 dp. | **As designed: bold and friendly on small boards. The 64 dp max cell already bounds it.** |
| A bloom on an empty cell could look like an obstacle. | **Blooms are small (radius 0.37k), sit under arrows, and arrows visibly fly over them. If testers still confuse them, Claude adds one line to How to play.** |
| `setShadowLayer` blur on paths is not hardware-accelerated below API 28. | **Do not use blur. Use the offset strokes described.** |
| TalkBack users cannot pick a single arrow on a canvas. | **Out of scope for 1.1.0, as today. Note it in the journal as a known limit.** |
| The cascade adds 380 ms before the outcome. | **Approved as the "board blooms" moment. A tap during the cascade skips straight to the celebration.** |
