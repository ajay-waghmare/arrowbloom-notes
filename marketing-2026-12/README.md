# Arrow Bloom marketing kit (December 2026, for the 1.1.0 launch)

Written by Claude on 10 Dec 2026. Ajay asked for: a new Arrow Bloom icon, advertising for Arrow Bloom and "all the
play console listing". He said: "Marketing and advertising for both apps are very very important". The goal for the
month is at least 100 real daily players across both games, mostly from **organic** installs ("I want organic
installs mostly here"). There is no paid acquisition in December.

The task cards Gemini works from are in [`GT-tasks-arrow-bloom.md`](GT-tasks-arrow-bloom.md) (GT-03, 06, 15-19, 21).
The master list of all 25 cards (both games), the self-check and the DAU-100 plan are in blockbloom-notes
[`01-blockbloom/growth-tasks-2026-12/`](https://github.com/ajay-waghmare/blockbloom-notes/tree/journal/01-blockbloom/growth-tasks-2026-12).

## What is in this folder

| Folder | What it holds | Card |
|---|---|---|
| [`icon/`](icon/) | Round 1: 9 icon concepts from 3 designers, the judge's ranking and sheet, and the options PDF (`ArrowBloom-Icon-Options-2026-12-10.pdf`, built by `build-icon-options.js` from `icon-options.json`). Every concept has `icon-512.png/.svg` and adaptive `fg.svg`, `bg.svg`, `mono.svg` (vector-drawable safe). Round 2 (gameplay icons: a maze of arrows, one escaping, a tapping hand) was requested on 10 Dec. | GT-15 |
| [`store/`](store/) | Three feature-graphic options, the screenshot system (template + renderer + Play rule checks), the 1.1.0 shot list, a preview rendered on 1.0.1 captures (not for upload) and the 30 s video storyboard. See [`store/README.md`](store/README.md). | GT-17 |
| [`copy/`](copy/) | The 1.1.0 listing in 7 languages (`arrow-listing-1.1.0.json`), What's new (`arrow-whatsnew-1.1.0.json`), the title and short-description choices with alternatives (`arrow-listing-alternatives.md`) and the sources that build them (`src/`, `node src/build.js`). | GT-16 |
| [`research/`](research/) | `arrow_aso_research.md`: the niche's competitors, search phrases and icon styles (web research, sources cited). | GT-15, 16 |

The ad creatives for both games (Arrow and Block Bloom ads, cross-promo, social posts) and their copy are in
blockbloom-notes `01-blockbloom/growth-tasks-2026-12/ads-kit/`. The copy check
(`ads-kit/copy/check-lengths.js`) also checks the Arrow files here; it finds them through `ARROW_COPY_DIR` or the
sibling folder `../ArrowBloom-notes`. The last run had 794 checks and 0 failures.

## Decisions waiting for Ajay

1. **Icon:** round 1 recommends **d2c3 "Sunset Step"** (97/110). Round 2 will be ranked against it. The judge's refinements are applied after the pick.
2. **Title and short description:** the pick is "Arrow Bloom: Arrow Puzzle" and "Tap arrows out, watch flowers bloom. Calm arrow puzzle, no timer, plays offline." The alternatives are in `copy/arrow-listing-alternatives.md`.
3. **Feature graphic:** option 1 "The bloom moment" is the safest first upload (`store/README.md`).
4. **Name check (owner, on the phone):** the research may have seen another app called "Arrow Bloom: Arrow Maze Puzzle" from a different developer. Two web searches did not confirm it. Search "Arrow Bloom" in the Play Store app before launch. If it exists, the fallback title is alternative 1 in `copy/arrow-listing-alternatives.md`.

## Rules for everything here

- Never copy another game's icon, wording, captions, layouts, palette or screenshot compositions, and never save a competitor's image (see [`../03-COPYRIGHT-AND-DIFFERENTIATION.md`](../03-COPYRIGHT-AND-DIFFERENTIATION.md)).
- Play metadata policy: no "#1", "best", "free", "new", prices, rankings or calls to action in the title, short description, icon, feature graphic or screenshots. Show only what 1.1.0 really does. Check every `[verify]` against the build that ships.
- The store text and graphics go live **together with** 1.1.0, never before it (GT-16, GT-17).
- Publishing, money and public posts need Ajay's written go.
