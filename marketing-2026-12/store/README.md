# Arrow Bloom: Google Play store graphics for 1.1.0

Store graphics for the 1.1.0 production launch, everything except the icon: three feature-graphic options, a
screenshot system for phone and both tablet sizes, the 1.1.0 shot list and the promo video storyboard. House
style "direction A": Nunito 900 for word art and captions, Inter for small text, the garden palettes, the
signature five-petal bloom and the game's own arrow geometry.

## Files

| File | What it is |
|---|---|
| `feature-opt1.html` / `.png` | Feature graphic, option 1 **"The bloom moment"** (Meadow): the green arrow leaves the board and a bloom opens above it. Line: "Tap. Slide. Bloom." |
| `feature-opt2.html` / `.png` | Option 2 **"A board in full bloom"** (Daily pink): a heart-shaped board full of blooms, the last arrow leaving, the "Awesome!" praise art. Line: "Clear it. Watch it bloom." |
| `feature-opt3.html` / `.png` | Option 3 **"A journey of gardens"** (Lagoon): five garden boards fanned like cards (Meadow, Orchard, Lagoon, Dusk, Sakura), the front one mid-bloom. Line: "A journey of gardens". |
| `render-feature.js` | Renders the feature options to PNG with Chrome headless. |
| `shot-template.html` | The one screenshot template (phone portrait, tablet landscape). Open it in a browser with no hash for a demo. |
| `render-shots.js` | Frames raw captures from a JSON list into Play screenshots; checks size, no alpha, and the Play wording rules. |
| `shots-1.1.0.json` | The 1.1.0 list: 8 phone, 4 7-inch, 4 10-inch shots with captions and gardens. Needs the captures in `captures-1.1.0/`. |
| `shots-preview-1.0.1.json` | The preview list, run on the 1.0.1 captures. |
| `preview-1.0.1/` | **Preview only, not for upload:** the system rendered on 1.0.1 captures (6 phone, 4 + 4 tablet). Captions there are true for the 1.0.1 screens. |
| `raw-1.0.1/` | The 1.0.1 raw captures the preview uses (from the release branch's `store/screenshots*/src/`). |
| `shotlist.md` | What to capture from 1.1.0 for every shot, the exact state, and the emulator recipe. |
| `video-storyboard.md` | The 30 s promo video: format, shot by shot, music and voice, capture recipe. |
| `assets/` | `bloom-kit.js` (palettes, bloom, arrow and praise helpers), the Nunito and Inter font files (SIL Open Font License), `icon-placeholder.png` (the current icon, to be replaced). |

Which feature option: **option 1** is the safest first upload (it explains the game in one look and keeps the
centre empty for the play button); option 2 is the most emotional and carries the praise art; option 3 says
"lots to play" best. All three keep the centre (the play button's spot) calm, use no call to action, price,
ranking or award, and carry only "Arrow Bloom" plus one line of 5 words or fewer. A/B them with Play's store
listing experiments (feature graphics can be tested) once 1.1.0 is live.

## Google Play specs (checked against Play Console help; re-check at upload time **[verify]**)

| Asset | Size and format | Count and limits |
|---|---|---|
| App icon (not in this folder) | 512 x 512 PNG, 32-bit with alpha, up to 1,024 KB | 1, required. Play adds the rounded mask and shadow; no badges or rankings. |
| Feature graphic | **1024 x 500**, JPEG or **24-bit PNG (no alpha)**, up to 15 MB | 1, required. Shown behind the promo video's play button: keep the centre clear and the key content away from the edges. |
| Phone screenshots | JPEG or 24-bit PNG (no alpha); each side 320 to 3,840 px; the long side at most 2x the short side | 2 to 8 per device type (at least 2 across all types to publish). For games, at least 4 at 1080 px or more (9:16 portrait 1080 x 1920 for a portrait game) to be eligible for recommendations and featuring. **We ship 8 at 1080 x 1920.** |
| 7-inch tablet screenshots | Same formats; 16:9 or 9:16; each side 320 to 3,840 px | Up to 8. At least 4 for large-screen visibility. **We ship 4 at 1920 x 1080 (landscape).** |
| 10-inch tablet screenshots | Same formats; 16:9 or 9:16; each side 1,080 to 7,680 px | Up to 8. At least 4 for large-screen visibility. **We ship 4 at 2560 x 1440 (landscape).** |
| Promo video | A YouTube URL (public or unlisted, ads off, not age-restricted, embeddable; one video, not a playlist or channel) | 1, optional. Landscape recommended. See `video-storyboard.md`. |
| Text in graphics (metadata policy) | No "#1", "best", "top", "free", "new", "sale", prices, rankings, awards, store badges or calls to action ("download now", "install"); no claims the build does not back up. | `render-shots.js` refuses captions with these words. |

`render-shots.js` and `render-feature.js` print each output's size and PNG colour type: **colour type 2 (RGB, no
alpha)** is what Play wants; Chrome writes it that way when the page background is opaque.

## How to re-render

Needs Google Chrome and Node.js (16 or later; no npm packages). If Chrome is not at the default Windows path,
set `CHROME=<path to chrome>` before the commands. Run them from this folder.

### Feature graphic with the final icon

1. Save the final 512 x 512 icon as `assets/icon-final.png`.
2. Either change the `ICON` line at the top of each `feature-opt*.html` to `'assets/icon-final.png'`, or render
   with the override (Git Bash):
   ```bash
   ICON=assets/icon-final.png node render-feature.js        # all three options
   ICON=assets/icon-final.png node render-feature.js 1      # one option
   ```
3. Look at the PNGs. The icon sits in a 92 px rounded tile top-left; if the final icon has its own shaped
   background that clashes with the tile radius, adjust `.icon{border-radius}` in the HTML.

### Screenshots from the 1.1.0 captures

1. Capture the screens in `shotlist.md` and save them as named in `shots-1.1.0.json`:
   `captures-1.1.0/phone/01-core.png ... 08-quests.png`, `captures-1.1.0/tablet-7in/01-core.png ... 04-daily.png`,
   `captures-1.1.0/tablet-10in/...` (full-resolution, uncropped).
2. Render: `node render-shots.js shots-1.1.0.json` (one shot: `--only phone/01-core`). Output goes to
   `store-1.1.0/phone/`, `store-1.1.0/tablet-7in/`, `store-1.1.0/tablet-10in/`.
3. Look at every PNG. If a capture does not show what its caption says, change the caption in the JSON
   (5 words or fewer; `*word*` colours a word with the garden accent; `\n` forces a line break) or recapture.
4. Captions for other languages: copy `shots-1.1.0.json` to `shots-1.1.0-de.json` etc., translate `caption` and
   `subcaption`, point `raw` at captures taken in that language, set `"out"` to a per-language folder.

### The preview set again

`node render-shots.js shots-preview-1.0.1.json` rewrites `preview-1.0.1/`.

## Template options (one JSON entry per shot)

```json
{ "name": "phone/01-core", "device": "phone", "raw": "captures-1.1.0/phone/01-core.png",
  "garden": "LAGOON", "caption": "Tap. Slide. *Bloom.*", "subcaption": "Each arrow leaves along its own line",
  "flowers": "left", "showTo": 0.95 }
```

- `device`: `phone` (1080 x 1920), `tablet7` (1920 x 1080), `tablet10` (2560 x 1440, the same layout at 4/3).
- `garden`: MEADOW, ORCHARD, LAGOON, DUSK, AURORA, SAKURA, BAMBOO, AMBER, MOONLIGHT, DAILY. Use a different one
  per shot, ideally the garden the capture is in.
- `flowers`: where the large bloom tucks behind the device (`left`, `right`, `none`; default alternates). There
  are never more than two blooms, and never over the capture.
- `showTo`: share of the capture's height kept in view (default 0.95: all but the gesture bar). The device runs
  off the bottom edge; this keeps the game's bottom buttons visible.
- Layouts are picked automatically: phone portrait (caption on top), tablet landscape with a landscape capture
  (caption on top, device below), tablet landscape with a portrait capture (caption left, device right; used by
  the 1.0.1 preview only).
