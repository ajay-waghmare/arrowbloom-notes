# Arrow Bloom: gameplay icon concepts, designer E1 ("Maze close-up")

Each icon is a crop of a live board: thick navy line arrows (butt ends, sharp corners, solid heads) on a garden-tinted
board with a few grid dots. One arrow, in a bright accent colour with a soft white halo, is the one that can leave. Our
five-petal bloom opens just past its head, and an original white cartoon hand (navy outline, gradient shading, cuff)
taps it inside two white ripple rings. Game truth: every arrow sits on the grid, none cross, and only the highlighted
arrow has a clear path. The navy arrows are blocked, so the board also shows the order of play.

Files per concept: `icon-512.svg/png` (Play, full bleed), `fg.svg`, `bg.svg`, `mono.svg` (adaptive, 108 viewBox).
SVGs use only path, circle, rect and gradients. Rebuild everything with `sh build.sh` (it runs `node gen.js` and
`node sheet.js`, then Chrome renders the PNGs). Comparison: `test-sheet.png`.

## e1c1 Lagoon Tap
- **Idea:** a Lagoon-blue arrow turns the corner and heads right toward a bloom while the finger taps it. A navy maze
  wraps around it on a warm butter-to-meadow board.
- **Why people tap it:** this is the genre's look, so puzzle fans know it at once. The warm cream and green ground
  stands apart from the many white and purple puzzle icons, and the flower promises something calmer than a plain
  logic game.
- **Palette:** board #FFEDC2 / #EFF0CC / #ACDDB8, dots #6FA67F; highlight #4C8DFF to #1D4ED8; ink #1D2A4D;
  bloom #FFE3EC / #FFA9C4 / #FF7EA6 with edge #C93A72, core #FFE08A / #FFB400 (edge #E09A00); hand #FFFFFF to #D5DCEA;
  halo and ripples #FFFFFF.
- **Risks:** at 32 to 48 px the blue sits close to the navy in value, so the white halo does most of the work. The pale
  board is softer in a search list than the orange finalist. The bloom is the smallest of the three (r 55 of 512).

## e1c2 Sakura Rise
- **Idea:** a Sakura-pink arrow climbs out of the maze straight into a pink bloom at the top, so the arrow turns into
  the flower. A navy arrow on the left waits for it to go. The board is fresh aurora mint.
- **Why people tap it:** pink and mint is a rare pair in puzzle search results and reads soft, kind and premium for
  every age. The upward climb into a flower makes the best "bloom" story of the three.
- **Palette:** board #E6F8F2 / #C6ECE2 / #8ED0C1, dots #4E9C8B; highlight #F4508A to #C2185B; ink #1D2A4D; bloom,
  hand and white as in e1c1.
- **Risks:** the hand covers part of the pink arrow, so the visible arrow is mostly its tail and head. Pink arrow next
  to a pink bloom can blur into one pink mass at 32 px. The garden is Aurora rather than Sakura: a pink board would
  swallow the pink bloom.

## e1c3 Praise Turn
- **Idea:** a praise-orange arrow turns left toward a bloom on a Lagoon-sky board. Each navy arrow is visibly blocked
  by the next, so the order of play is right there.
- **Why people tap it:** orange on blue is the strongest contrast here and the best read at 48 px. The orange ties to
  the in-game "Awesome!" praise art and the earlier Sunset Step, and blue sky looks calm and trusted.
- **Palette:** board #E4F0FF / #C4DBFB / #8DB6F0, dots #5E83C0; highlight #FFB04A to #F25A2C; ink #1D2A4D; bloom,
  hand and white as in e1c1.
- **Risks:** it is the busiest of the three (5 arrows), so at 32 px it turns to texture with an orange spot. Blue
  puzzle icons are common, so its stand-out comes from the orange only. The bloom sits at the left edge of the safe
  zone.

## Shared notes
- The hand is drawn from scratch for Arrow Bloom: an original white hand with a navy outline, knuckle creases and a cuff.
  Genre habits (arrows, tap hand, ripples) are used, but the palette, the bloom and the thick, few-arrow board are ours.
- No text, badges or claims. Nothing shown that the game does not do (the bloom opens where an arrow leaves).
- Mono (themed) icon: the highlighted arrow from the fingertip to its head, the bloom silhouette and the hand outline.
  At 48 px it reads as "tap, arrow, flower"; the hand outline is the weakest part.
- Compared with Sunset Step (d2c3): these tell the gameplay story better (maze, tap, escape, bloom), but they are
  busier and read less boldly at 32 px. e1c3 comes closest on boldness.
