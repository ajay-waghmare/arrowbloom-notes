# Arrow Bloom gameplay icons, angle E2 "Board on colour"

A cream puzzle card holding a small arrow maze sits on a bold garden colour. The tapped arrow slides out of the card
along its own path, and our five-petal bloom opens on the card's rim, in the coloured space just past the edge.
Our own cartoon hand (navy outline, a garden-coloured cuff) taps the arrow, with two soft ripple rings.

Common to all three:
- Arrow ink #1D2A4D: butt ends, sharp 90-degree corners, solid triangle heads, on a 4 x 4 grid. Each card has 5 arrows
  (4 maze arrows and the hero). No two arrows overlap, and nothing is in front of the hero's head.
- Bloom: petals #FF8FB1 shading to #FFE6EE at the centre, edge #B52B65, gold core #FFB400 / #FFE38A, white glint,
  and a soft white glow behind it.
- Card: white #FFFFFF to cream (#FFF5E8 / #FBF7EC / #FFF8EC) with a soft drop shadow in the deepest background tone.
- No text, badges or claims. Every SVG uses only paths, rects, circles, ellipses and linear or radial gradients.
- Files: `icon-512.svg/.png` (Play), `fg.svg`, `bg.svg`, `mono.svg` (adaptive and themed, viewBox 0 0 108).
  `gen.js` builds every SVG, `sheet.js` builds `test-sheet.html`, and `render.sh` / `shot-sheet.sh` make the PNGs.

## e2c1 Sunset Board
- **Idea:** a card tilted -7 degrees on a sunset-orange ground. The blue hero arrow has turned its corner and is half
  out through the right edge, heading into a big pink bloom.
- **Why people will tap it:** the warmest tile in any list, so it stands out. Blue arrow, pink bloom and orange
  ground are three contrasting hues that still read at 48 px. The corner arrow, the maze and the finger say "puzzle you
  tap" at a glance, and it pairs with the earlier Sunset Step finalist and the "Awesome!" praise art.
- **Palette:** background #FFC27A, #F86A36, #C9441A; shadow #8F2A0A; glow #FFE2B8; hero #2563EB with a white halo;
  ripple #2563EB; cuff #BFD6FF.
- **Risks:** the widest layout (card on the left, bloom on the right), so the adaptive foreground is scaled to 0.70
  and the bloom is smaller on home screens. At 32 px the maze becomes texture. Orange is shared with many casual
  games. The hero corner sits under the finger, so the "slides along its own path" idea shows mainly at 96 px and up.

## e2c2 Meadow Lift
- **Idea:** a straight card low on a rich meadow green. The navy hero arrow has travelled furthest: its head is well
  above the top edge and points straight up into a bloom crowning the icon.
- **Why people will tap it:** the clearest silhouette of the three (flower on top, board below, hand at the side).
  Pink on green is the strongest complementary contrast, so it reads best at 48 and 32 px. It is calm and garden-like,
  for ages 16 to 70. Green is rare among arrow puzzles, which tend to be white, blue or purple.
- **Palette:** background #7CD49A, #2E9E5E, #13683B; shadow #0B4A28; glow #D9F6E3; hero #1D2A4D (navy) with a white
  halo; ripple #237A4B; cuff #FFD98A.
- **Risks:** the hero is the same navy as the maze, so on the card only its position and the finger mark it out
  (it is clear once it leaves the card). The vertical stack fills the full height, and the cuff runs close to the
  bottom edge. Green can feel "utility" or "health app" unless the bloom stays big.

## e2c3 Aurora Tap
- **Idea:** a card tilted +8 degrees on aurora teal. The tap has just happened: the blue L-shaped hero has barely
  slid out through the left edge, and the bloom is opening on the rim beside it. The finger and ripple are the focus.
- **Why people will tap it:** it shows the moment of the tap (finger, ripple, first movement), which invites the
  viewer to try. Teal is fresh and rare in the genre. The full L-shaped hero, corner and all, stays visible above the
  finger, which shows the game's real mechanic best.
- **Palette:** background #5FE0CF, #14A89A, #0A6E68; shadow #044640; glow #D6FBF5; hero #2563EB with a white halo;
  ripple #2563EB; cuff #FFC1D4.
- **Risks:** blue hero on teal is the weakest hero contrast; the white halo carries it. The bloom sits on the left and
  the hand on the right, so the foreground is scaled to 0.70. The busiest card at 32 px. A mirror of c1's layout,
  so pick one of c1 or c3, not both.

## Test sheet notes
- All three read as "white puzzle card + pink flower + tapping hand" at 48 px on light and dark wallpaper. The maze
  is texture below 48 px, which is acceptable because the card, the bloom and the colour carry the read.
- Next to the earlier finalist d2c3 (one big arrow), E2 is busier but says "gameplay" far more clearly. Ranking for
  a search list: e2c2 first, then e2c1, then e2c3.
- Themed (mono) icon: card outline, hero arrow, five-petal bloom and a solid hand. It reads at 48 px. The solid hand
  is the heaviest shape there.
