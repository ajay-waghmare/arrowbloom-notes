# Arrow Bloom icon concepts, designer 2: "The escape moment"

All three show the core loop in one picture: a thick line arrow in the game's style (butt end, sharp
90-degree corner, solid triangular head) turns a corner and heads out of its board, and our five-petal
bloom opens where it leaves (the rim garden). No text or badges, and none of them is a dark line arrow
on a white square. Files per concept: `icon-512.svg/.png` (Play, full bleed), `fg.svg`, `bg.svg` and
`mono.svg` (adaptive icon, 108 x 108, art inside the 66 safe circle). Compare them on `test-sheet.png`.

Shared bloom colours: petals #FFD6E3 to #FF9DBD to #FF7FA8, edge #D94F80, core #FFD866 to #FFB400,
core edge #D98E00, white highlight. SVGs use only paths, circles, rects and gradients, so they convert to
Android vector drawables.

## d2c1 "Rim Bloom" (recommended)
- **Idea:** one cream arrow climbs, turns a sharp corner and points out of its board, and a pink bloom
  opens on the board's rim.
- **Why people will tap it:** it is the clearest of the three. At 32 px it still reads as "arrow, then
  flower". The green says calm and garden, the pink-and-gold bloom is the warm accent, and the board
  panel and two dots hint at a puzzle without clutter. It is the closest to the game's own Meadow garden.
- **Palette:** background #3EB574 to #23854F to #135634 (diagonal) with a white glow behind the bloom;
  board panel white at 12%; arrow #FFF7E8; dots white at 50%; shadow #0B3D22 at 35%.
- **Risks:** green is common on the Play Store (finance, health, Block-puzzle icons), so it stands out
  less on a green-heavy results page than d2c3. The faint board panel disappears below 48 px; nothing
  depends on it.

## d2c2 "Garden Pair"
- **Idea:** two nested arrows, white and gold, turn together and leave, and two blooms open side by side
  on the rim: the garden grows as you clear.
- **Why people will tap it:** the violet is rare in puzzle search results, and two arrows with two
  flowers say "a sequence to solve" and "your garden fills up". It looks rich and premium next to
  one-object icons.
- **Palette:** background #9C6EF2 to #6A3FC4 to #3A1E8A with a white glow; board panel white at 10%;
  arrows #FFFFFF and #FFC94D; shadow #24105E at 40%. Violet comes from the Dusk garden (#6A3FC4).
- **Risks:** it is the busiest. At 32 px the second (gold) arrow merges into the white one. Violet and
  pink can look "girly" to some players, which may narrow the 16-70 audience a little. The mono version
  has four parts and reads as a cluster at the smallest themed size.

## d2c3 "Sunset Step"
- **Idea:** one bold navy arrow (the game's real ink colour) steps up the diagonal through two sharp
  corners and meets a big pale-pink bloom at the top right, on a warm sunset orange.
- **Why people will tap it:** it stands out most. Orange with navy is the highest-contrast pair on both
  light and dark wallpapers, and it sits apart from the blues, greens and reds around it in a search
  list. The navy arrow ties it to the gameplay screenshots, and the orange echoes our praise word art
  (#FFC98A to #F25A2C).
- **Palette:** background #FFB861 to #FA813D to #DE4520 with a cream glow #FFF5DA behind the bloom;
  arrow #1D2A4D; bloom petals #FFF4F7 to #FFC6D7 to #FF93B4, edge #C2366A; dots white at 55%; shadow
  #8A2A0C at 30%.
- **Risks:** pink on orange has less contrast, so the bloom depends on its darker edge and the cream
  glow. The short foot of the two-corner arrow can read as a "J" or a boot at a glance. Orange is used by
  several word and food games, so check the live results for the main keywords before choosing.

## Notes for the decision
- Test on Play first with Store Listing Experiments (current icon against d2c1 and d2c3).
- Before shipping: export `fg.svg`, `bg.svg` and `mono.svg` through Android Studio's Vector Asset tool
  and check them on a Pixel launcher (circle) and a Samsung launcher (squircle).
- Nothing in the icons claims a feature. They show only arrows, a board, dots and blooms, all of which
  the game has.
