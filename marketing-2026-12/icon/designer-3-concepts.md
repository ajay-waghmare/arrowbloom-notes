# Arrow Bloom: icon concepts, designer 3 ("An ownable symbol")

Three marks simple enough to become the brand. Each concept folder holds `icon-512.svg` / `icon-512.png` (Play Store,
full-bleed 512 x 512, no mask, no text), `fg.svg` + `bg.svg` (adaptive icon, 108 x 108; the mark sits inside a
57-unit circle, well inside the 66 safe circle) and `mono.svg` (themed icon, one colour). Every SVG uses only paths,
circles, rects and userSpaceOnUse linear/radial gradients (no filters, masks, images, text, focal points or gradient
transforms), so it converts to an Android vector drawable. `build.js` regenerates every SVG and `sheet.js` the test
sheet (`node build.js && node sheet.js`, then screenshot `test-sheet.html` at 1240 x 1500).

Shared brand pieces: the 5-petal bloom (petal gradient #FF6E9D -> #FF97B8 -> #FFC6D8, edge #E25888), the gold core
(#FFE899 -> #FFB21F, rim #E6A000, white glint), arrow ink #1D2A4D, solid triangular heads and butt-ended lines.

---

## d3c1 Compass Bloom (flat)

- **Idea:** four cream arrows pointing to the four ways out of a board, crossed with four pink petals round a gold
  core: a compass rose and a flower in one symmetric mark.
- **Why people tap it:** the strongest silhouette of the three: it reads at 32 px, the pink-on-deep-green pairing
  is rare among puzzle icons (which lean blue, purple and orange), and it says "arrows go out, a flower opens" in one
  glance. Symmetric and calm, it suits all ages and scales to a splash screen, a favicon or a loading spinner.
- **Palette:** background radial #3DAE70 -> #26814F -> #175C37 (Meadow/Bamboo greens); arrows #FFF8EC; petals
  #FF6E9D / #FF97B8 / #FFC6D8 with edge #E25888; core #FFE899 -> #FFB21F, rim #E6A000; soft shadow #0B3B22.
- **Risks:** the four-way arrow cross also exists as the generic "move" cursor and a game-pad D-pad glyph, so the
  petals must stay large enough to win; the game's arrows bend and this one does not, so it is a symbol rather than a
  board; a green icon sits close to Play's own green UI.

## d3c2 Bloom Trail (flat)

- **Idea:** the game's own moment as a mark: one bold navy line arrow (sharp corner, solid head) escapes up and to the
  right out of a pink bloom, two petals drifting behind.
- **Why people tap it:** it is the most literal: anyone sees "tap an arrow, it slides out, a flower blooms"; the warm
  sunny gold stands out against blue, purple, teal and orange neighbours on both light and dark screens; the navy
  ink matches the real arrows in the screenshots, so icon and screenshots tell one story.
- **Palette:** background #FFD978 -> #FFA91A with a glow #FFF4CF; arrow #1D2A4D; petals #FF6E9D / #FF97B8 / #FFC6D8,
  edge #E25888, drifting petals #FF97B8 and #FFB3CB; core #FFE899 -> #FFB21F, rim #E6A000; shadow #C77700.
- **Risks:** a navy right-angle arrow alone resembles a "turn right" sign or the share/forward glyph, so the bloom
  must stay big; the asymmetric layout leaves the bottom-right quiet (the drifting petals fill it but blur below
  48 px); gold is common among word games; it is a dark arrow but on gold, not on white, so it stays clear of the
  genre's "dark line arrows on a white square".

## d3c3 Arrow Blossom (glossy, softly 3D)

- **Idea:** an arrow and a petal knotted into one shape: a five-point blossom whose fifth petal is a cream arrow
  shooting up, finished in the glossy candy style of top casual puzzle icons (speculars, inner shadow round the
  core, rim light, soft ground shadow, top sheen), all from our own colours and shapes.
- **Why people tap it:** the glossy finish signals "polished, satisfying game" in a search list; the rose glow on
  violet feels warm and premium; an upward arrow reads as progress and uplift; the single centred silhouette stays
  clear at 48 px and in the mono layer.
- **Palette:** background radial #8D6BE6 -> #6440C6 -> #3B2183, rose glow #FF9BBE, top sheen #FFFFFF at 22%; petals
  #FFE4EE -> #FFA5C3 -> #FF7AA6 -> #E8578A, edge #C93F72; arrow #FFFFFF -> #FFF4E2 -> #E9C99C, rim #2A1660 at 55%;
  inner shadow #B8336A; core #FFF6C8 -> #FFCF4D -> #E08A00, rim #B86E00, rim light #FFF1B8.
- **Risks:** violet is the most crowded colour among puzzle icons, so this one leans on its pink bloom to stand
  out; an upward arrow can read as "upload" or "level up" at a glance; gloss takes care to port (many gradients per
  petal in the vector drawable; the 512 PNG is the safest store asset); the four petals plus one arrow can look like
  a bow at very small sizes.

---

## Recommendation

d3c1 is the most ownable mark (it reads at 32 px and works as a logo outside the icon too). d3c3 is the strongest
store-listing tap target thanks to the gloss; d3c2 tells the game's story best. A good A/B pair for a Play Store
listing experiment: d3c1 against d3c3.
