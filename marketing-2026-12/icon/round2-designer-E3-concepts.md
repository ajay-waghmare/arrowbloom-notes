# Arrow Bloom: gameplay icons, designer E3 ("bold and minimal for 48 px")

Each icon shows one tap of the game: a finger taps an arrow, the arrow slides out along its own line, and a bloom
opens on the rim where it leaves. It uses only three arrows, drawn with thick strokes, and a big hand and a big bloom, so
the scene still reads at 48 px. The highlighted arrow always has a clear path: nothing sits in front of its head, it
leaves along its own line, and the bloom sits on the rim where it exits. No two arrows cross or touch, and all of them
sit on an implied 4 x 4 grid. There is no text and there are no badges.

Files per concept: `icon-512.svg/png` (Play Store, full bleed), `fg.svg` and `bg.svg` (adaptive layers, 108 units,
key shapes inside the 66-unit safe circle) and `mono.svg` (themed icon). The SVGs use only paths, circles, rects and
linear or radial gradients, so each one converts to an Android vector drawable. The proof is in `test-sheet.png`.

## e3c1: Meadow Tap (flat and bold)

- **Idea:** a big white glove taps the white L-arrow, which turns right and leaves through the rim into a large pink
  bloom. Two navy arrows complete the maze, all on a saturated Meadow green.
- **Why people tap it:** the clearest "tap here" story of the three at 48 px: one white arrow, one white hand and one
  pink flower against flat green. Green plus pink is a rare pairing among puzzle icons, which are mostly blue or white,
  and it feels calm and friendly to every age.
- **Palette:** background #7DDCA0 to #1E8A53; arrow ink #1D2A4D; escaping arrow #FFFFFF with a #13683D drop; bloom petal
  #FF8FB1, edge #D94F80, core #FFC94D, core edge #D99000; hand #FFFFFF with #1D2A4D outline and #D7E6EE shade; cuff
  #FF8FB1; sleeve #FFB400; grid dots and ripples #FFFFFF.
- **Risks:** a white tutorial glove is a habit of the genre, so ours depends on the navy outline, the pink cuff and the
  gold sleeve to look like ours. The white arrow with a corner can read as a "turn right" sign before it reads as a
  puzzle piece. At 32 px the two ripple arcs blur into the finger.

## e3c2: Jelly Bloom (glossy, softly 3D)

- **Idea:** a raised lavender board with real depth sits on rich Dusk purple. Glossy navy arrows have bevels and
  shine, and the orange arrow escapes upward through the board's top rim, where a glossy bloom spills over the edge.
- **Why people tap it:** it has the polished, candy-like finish of top casual puzzle icons, and the board looks like a
  real game. The orange-on-purple contrast and the bloom over the edge draw the eye in a list. Purple is the least
  crowded hue among arrow-puzzle icons.
- **Palette:** background #A57BFF to #7444E0 to #4E22B0 with a white sheen; board #FFFFFF to #EDE6FF, side #B7A1F0,
  shadow #3A1590; navy arrows #22315A, extrusion #0E1630, bevel #4A5E96; escaping arrow #FF9442 to #EE4A1E, extrusion
  #B8400E, bevel #FFB47A; bloom radial #FFFFFF to #FFC2D6 to #FF7FA8, edge #E0628E, core #FFE9A3 to #FFB400; hand #FFFFFF
  to #E3E6F4 with #1D2A4D outline; cuff #FFB0C9 to #F06C98; sleeve #FFB400; ripples #F25A2C.
- **Risks:** it is the busiest of the three at 32 to 48 px, because the board, three arrows, the hand and the bloom
  compete. Glossy styles date faster than flat ones. Orange is close to the earlier finalist's colour, so the two should
  not ship side by side. The purple is richer than the house Dusk accent, #6A3FC4.

## e3c3: Moonlight Bloom (night glow)

- **Idea:** the Moonlight garden at night. Silver maze arrows sit on deep navy, the escaping arrow glows gold, and the
  bloom glows warm where it leaves the board. Each glow is a radial gradient or a stack of faint strokes, not a filter.
- **Why people tap it:** a dark tile with a warm glow stands out in Play search, where most icons are light. It looks
  calm and premium, suits an evening wind-down, and keeps the bloom as the brightest point. It uses the same layout as
  e3c1, so the two can be A/B tested as a store listing experiment.
- **Palette:** background radial #2E5491 to #183262 to #0C1A3A; stars and dots #FFFFFF and #C9D6EE; maze arrows
  #C9D6EE; escaping arrow #FFD36B to #FFB400 with a #FFC94D glow; bloom glow #FFD98A to #FFB400 fading out; bloom
  #FFFFFF to #FFC9DA to #FF86AE, edge #F06C98, core #FFF3C4 to #FFB400; hand #FFFFFF to #E1E7F5 with #0C1A3A outline;
  cuff #FF8FB1; sleeve #FFB400.
- **Risks:** it is the least like the game, which has light boards, so it needs a night garden in the screenshots to
  feel honest. It can disappear on dark home screens and in dark-mode store lists. Navy arrow ink does not appear at
  all because it would not show on navy, so the brand ink is lost. The glow is subtle below 48 px.

## Mono (themed icon), all three

Every mono icon is one colour: the escaping arrow with its corner, a five-petal bloom with a separate core, and a
pointing-hand silhouette, with gaps so that no shape merges into another. In e3c1 and e3c3 the hand taps from below
and the arrow leaves to the right. In e3c2 the hand taps from the side and the arrow leaves upward.
