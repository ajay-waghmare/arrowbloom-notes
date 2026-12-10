# Arrow Bloom 1.1.0: Play promo video storyboard (30 s)

Replaces the 1.0.1 video (13 s, 1.0.1 screens). Real 1.1.0 footage only, at real speed: no mock-ups, no
speed-ups, nothing the build does not do.

## Format and why

- **Landscape 16:9, 1920 x 1080, 30 or 60 fps, H.264 + AAC, about 30 s.**
- Play shows the promo video in the landscape slot at the top of the listing, over the feature graphic, and
  it often starts **muted**. Play's help asks for landscape video and short length; portrait video ends up with
  side bars in that slot **[verify the current wording in Play Console help: "Add preview assets"]**.
- Arrow Bloom is a portrait game on phones, but 1.1.0 has a real **wide landscape layout on tablets**
  (`GameScreenWide`). So the hero footage is native landscape tablet gameplay, full frame, with no letterboxing
  and no fake landscape. Phone portrait clips appear only as framed inserts.
- The video is a YouTube link in the listing: upload as **Public or Unlisted**, ads (monetisation) **off**, not
  age-restricted, not marked "made for kids", embedding allowed. Paste the plain video URL (not a playlist or a
  channel) into the listing's "YouTube URL" field.

## Rules

- **No logo intro.** Frame 1 is gameplay.
- **The first 3 seconds show tap, slide, bloom** on a board that already has flowers on it.
- Captions on screen for every beat (the video often plays muted). Nunito 900, 5 words or fewer, white plate
  with ink text or ink text on the garden wash, bottom-left third, at least 64 px tall at 1080p, inside the
  title-safe area (90 % of the frame). Never over the board.
- Kind tone: no fail screen, no "game over", no timer.
- No call to action ("download", "install"), no prices, no rankings, no "free".
- The last 2 seconds may show the icon and the name (an end card, not an intro).

## Shots

Times are targets; cut on the bloom, not on the beat.

| Time | Picture (capture recipe) | Caption | Sound |
|---|---|---|---|
| 0.0 - 3.0 | **Hook.** 10-inch tablet, landscape wide layout, Lagoon level about half cleared (6+ blooms). A visible touch dot taps an arrow; it slides out along its bent path, the flight path trails, a bloom opens where it left. A second arrow follows at about 1.8 s. *Recipe:* Developer options "Show taps" on (a real touch indicator), screen-record the board from the moment the level loads, start the clip 0.3 s before the first tap. | Tap. Slide. Bloom. | Game music in, escape notes rising with the chain. |
| 3.0 - 7.0 | **Chain.** Same board: 4 or 5 escapes in a row, pitch climbing, chain chip counting up, the praise word art "Great!" then "Excellent!" (chain tiers 5 and 8), the voice saying it. *Recipe:* play the order by hand (or with the hint hook) quickly enough to keep the chain. | Every escape blooms | Voice praise audible above the music. |
| 7.0 - 10.0 | **Calm.** A blocked arrow bumps back, one heart fades (3 to 2). Then the right arrow leaves. *Recipe:* tap a blocked arrow once, deliberately. | No timer. Three hearts. | The soft bump sound, no sting. |
| 10.0 - 13.0 | **Help.** Tap Hint: an arrow lights; tap it, it leaves and blooms. | Stuck? A hint helps. | Hint chime. |
| 13.0 - 17.0 | **Satisfaction.** Last 3 arrows leave; the board stands full of blooms; the clear praise ("Fabulous!" on 5 stars) and the stars land. *Recipe:* a level you can finish without losing a heart or using a hint, so the clear earns 5 stars. | Clear it. Watch it bloom. | Clear flourish plus voice. |
| 17.0 - 21.0 | **Variety, gardens.** Four 1-second cuts of boards in different gardens: Meadow (green), Orchard (orange), Dusk (violet), Sakura (pink), each with an arrow leaving and a bloom opening. *Recipe:* jump gardens with the level-title hook (debug build), record 3 s of each, use the best second. | A journey of gardens | Music continues; one escape note per cut. |
| 21.0 - 24.0 | **Shapes.** A heart-shaped board clears its last arrows and fills with blooms. Framed phone insert is fine here (portrait clip in a slim device outline on the Sakura wash). | Boards with heart | |
| 24.0 - 27.5 | **Daily.** The Daily Bloom board (Daily pink), one escape and bloom, then the Home Daily card with the streak. | One Daily Bloom a day | Daily clear voice line ("Brilliant!") if it falls here. |
| 27.5 - 30.0 | **End card.** Garden wash (Meadow), the final icon, "Arrow Bloom" in Nunito 900, one bloom opening beside it. No call to action, no store badge. | Arrow Bloom | Music resolves; one last bloom note. |

## Music and voice

- Use the game's **own procedural music and sounds, recorded from the device**, so the video sounds like the
  game. The emulator's console recorder keeps audio: `adb emu screenrecord start --time-limit 30 clip.webm`
  (then `adb emu screenrecord stop`) **[verify audio is captured on this emulator version]**. `adb shell
  screenrecord` has no audio: if you use it, record the audio separately at the same time (or rebuild the score
  from the game's sound engine, as the 1.0.1 video did).
- Keep the **recorded praise voice** (the real "Excellent!", "Fabulous!" clips): it is the game's personality.
  No narrator.
- Mix: music about -16 LUFS integrated, voice lines 2 to 3 dB above the music, escape notes audible, no
  clipping. Fade the music out over the last 0.8 s.
- Everything must still make sense **muted**: the captions carry the story.

## Capture setup

- 1.1.0 debug build (same UI as release), language English (United States), System UI demo mode on (see
  `shotlist.md`), Reduce motion off, voice and sound on.
- Tablet AVD 2560 x 1600 landscape for the hero footage (crop 2560 x 1440 for 16:9, or scale to 1920 x 1080);
  phone AVD 1080 x 2400 for the inserts.
- Record each beat as its own clip (8 to 15 s), real speed. Cut in any editor; on this Windows machine,
  Clipchamp (built into Windows 11) is enough for cuts, captions and the end card. Captions: Nunito 900 (the
  same font file as the store graphics).
- Export: MP4, H.264 High, 1920 x 1080, 30 or 60 fps, AAC 192 kbps 48 kHz.

## Before upload

- Watch it muted, then with sound, on a phone.
- Every frame is real 1.1.0 footage; every caption is true for its picture.
- No price, ad, "Buy", fail screen or debug text in any frame.
- Upload to YouTube with ads off; set the URL in the Play listing (all languages can share one video).
