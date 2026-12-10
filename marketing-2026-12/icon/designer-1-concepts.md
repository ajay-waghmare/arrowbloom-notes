# Arrow Bloom: icon concepts, designer 1 ("the bloom is the hero")

All three put one large five-petal bloom (round or pointed petals, gold core, white glint) at the centre and make an
arrow part of it. Backgrounds are full-bleed, deep garden-colour radial gradients with a faint dot grid (the board),
so no concept is "dark line arrows on a white square". All shapes are paths, rects and linear/radial gradients
(vector-drawable safe). The Play icon keeps the art inside the central 80%. The adaptive foreground scales the same
art to 86%, so it sits well inside the 66 safe circle. Rebuild with `node build.js`; `render.sh` renders the PNGs.
Proof sheet: `test-sheet.png`.

## d1c1 · Arrow Blossom (Sakura)
- **Idea:** a pale blossom with pointed petals; each petal carries a pink arrow pointing outward from the gold core, the moment every arrow escapes and the flower opens.
- **Why people tap it:** a big, soft white flower on a rich raspberry-pink background looks like a calm "pretty" game, and the five outward arrows hint at a puzzle. It is the most distinctive silhouette (a plumeria-like outline) and stands apart from blue, red and dark icons in a list.
- **Palette:** background #F47BA6 → #C8387A → #8C1A4E (radial); petals #FF8DB4 → #FFC2D6 → #FFF1F6 → #FFFFFF; petal edge #D2477A; seams #EE9DBB; arrows #E0588A; core #FFF0B8 → #FFC94D → #F29A00, rim #D98A00; dots #FFFFFF at 13%.
- **Risks:** five arrows radiating from a centre can read as an "expand / spread" symbol, or at a glance as a star. At 32 px the arrows blur into petal veins, so only "pink flower" comes through. Pink on pink has less contrast than the other two concepts. The pointed petals are a new shape: the in-game bloom has round petals.

## d1c2 · First Bloom (Lagoon)
- **Idea:** the game's own round-petal bloom, with one bold gold arrow rising out of its heart and turning right along a bent path, as if the flower just opened and the arrow is sliding out.
- **Why people tap it:** it says "arrows + flowers + puzzle" best of the three. The bent arrow matches the real mechanic (lines on a grid that slide along their own path), and pink and gold on saturated blue give the most contrast at 48 px on light and dark wallpapers. It is also the closest to what players see in the game.
- **Palette:** background #5C9BFF → #2563EB → #163C9E (radial; Lagoon accent #2563EB); petals #F2477E → #FF7FA6 → #FFB3CA → #FFC9D9; petal edge #C93468; arrow #FFE07A → #FFB000 with edge #B86E00; core as d1c1; dots #FFFFFF at 14%; shadow #0A1F5C.
- **Risks:** on its own the L-shaped arrow looks like a "forward / redirect" UI glyph. Blue is the most common colour in a Play search list, so it relies on the pink and gold to stand out. The arrow pulls the eye away from the bloom: if the bloom must be the clear hero, shorten the arrow.

## d1c3 · Arrow in Bloom (Orchard sunset)
- **Idea:** a green arrow climbs a bent path like a stem, and its triangular head becomes the flower's calyx, so the arrow ends in a bloom: in the game, a flower opens where each arrow leaves.
- **Why people tap it:** a warm, glowing sunset orange is rare among puzzle icons and draws the eye. A flower on a stem is understood at once by every age (16 to 70), and the "garden" feeling is strongest of the three.
- **Palette:** background #FFD27A → #F5923A → #C2501A (radial; Orchard accent #B85A12); petals #E83A78 → #FF6F9E → #FFAFC7 → #FFC6D7; petal edge #C02D62; stem arrow #1F6E43 → #3FA068 with edge #0F4A2B; core as d1c1; dots #FFFFFF at 16%; shadow #9A2E08.
- **Risks:** the L-shaped stem can read as an "enter / return" key or an "upload" arrow. The composition is tall, so the flower is a little smaller than in d1c1. Green on orange is busy at 32 px. The arrow points into the flower, not out of it, which is the opposite of the game (arrows leave the board).

## Recommendation
d1c2 reads best at 48 px and is truest to the game; d1c1 is the most ownable silhouette. A/B test the two in a Play
store listing experiment (custom store listing or icon test) once 1.1.0 is in production.
