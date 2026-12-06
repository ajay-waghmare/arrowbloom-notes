# Self-check: how Gemini verifies each spec (S1–S8)

Ajay, 6 Dec 2026: "S0 is done, no more reviews required now." From S1 on, Gemini verifies its own work with this file.
Claude does not review a spec unless Ajay asks. These are the checks Claude ran in the S0 reviews
([1](reviews/S0-review-1.md), [2](reviews/S0-review-2.md), [3](reviews/S0-review-3.md)), turned into a list that
Gemini runs itself.

## The loop for each spec

1. Build in the order of the spec's section 5. The bold defaults in section 11 are approved: build them as written.
2. Run every check in **A** (all specs), **B** (lessons from S0) and **C** (this spec).
3. Write the result to `specs-1.1.0/reviews/Sn-self-check.md` with the template at the end. Every row needs evidence:
   a command and its output, a file in `evidence/1.1.0/Sn/`, or a screenshot.
4. If a check fails, fix the code (never the test, never the check) and run all the checks again.
5. Write the journal entry in both repos and push. Then tell Ajay: **"Sn done, self-check passed"**, with the branch,
   the commit, the evidence folder and the self-check file. Ajay approves and merges.

Two rules for honest results:
- "Passed" means you ran it. Anything you could not run goes under **Not verified**, with the reason (S0: the MP4
  could not be checked without ffmpeg, so it was listed for Ajay).
- When a fix would change an approved decision, the design or a spec, stop and ask in `10-questions-for-gemini.md`,
  and tell Ajay. Do not change the decision on your own.

## A. Checks for every spec

| # | Check | How | Passes when |
|---|---|---|---|
| A1 | Scope | `git diff --stat <base>..HEAD` (`<base>` = the commit the spec started from) | Only the spec's "Files you own" and "Files you touch", their tests, strings and `evidence/1.1.0/Sn/`. Any other file has a one-line reason in the self-check |
| A2 | Branch rules | `git branch --show-current`, `git diff <base>..HEAD -- '*.gradle*' app/src/main/AndroidManifest.xml` | Work is on `feat/v1.1-engagement-upgrade` (or a branch off it). Never `main`; the release branch is untouched. No new SDK or dependency and no manifest change unless the spec names it. No `feat/v1.1` build in closed testing before ~12 Dec (AB-001) |
| A3 | Build and tests | `./gradlew testDebugUnitTest lintDebug`, then the R8 release build (for example `./gradlew assembleRelease`) | Section 8's tests exist and pass, the whole suite passes, lint shows 0 errors, and the release build is OK. Paste the counts (tests run, failures) |
| A4 | Strings | `node specs-1.1.0/tools/check-spec-strings.js specs-1.1.0 <app repo> HEAD Sn`, plus `AllStringsTranslatedTest` | Exit 0: every key in section 6 has the spec's English, all six locales (de, es, ja, ko, pt-rBR, tr) and the same placeholders. Read each WARN (an untranslated copy? a retired key left behind?). No hard-coded English in the files you touched |
| A5 | Looks like the design | The spec's section 9 screenshots on the Pixel 8 AVD (API 35, 360 × 800 dp), each next to its `img/` mock-up in one image | Same layout, sizes and colours (S1 tokens). Nothing clipped, no text under a bar, text 12 sp or more, every target 48 dp or more, and white text on colour has its soft shadow |
| A6 | True to the code | For every number or claim on screen, find the constant in the code and cite `file:line` | Levels, gardens, stars, coins, chest targets, streaks and prices all match the code at the commit you ship (see B1) |
| A7 | Accessibility | TalkBack on; Settings → Larger text and Reduce motion | Every icon-only button reads its content description. The reading order follows the spec. Larger text keeps every screen usable. Reduce motion follows the spec. Colour is never the only signal |
| A8 | Motion and sound | `adb shell screenrecord` of the flows in section 9 | The timings follow the spec's tables, and a tap skips where the spec says so. Sound and haptics follow S2. A voice line never plays without its word art |
| A9 | Ads and money (D7) | Play Levels 1–3 on a fresh install; look at every ad offer | No ad offer before Level 3. An ad button is never bigger than its alternative. Rewarded ads only, and the player chooses |
| A10 | No crash, smooth | `adb logcat -b crash -d` after the evidence runs; `adb shell dumpsys gfxinfo <package>` where the spec asks for 60 fps | No crash lines. No janky screens where the spec names fps |
| A11 | Evidence complete | Compare `evidence/1.1.0/Sn/` with section 9 | Every file named in section 9 is there, and every "Done when" box in section 10 is ticked, each with its proof |
| A12 | Nothing unasked | Read your diff once against section 11 | No new feature, setting, limit or cap that the spec does not ask for |
| A13 | No secrets, no private data | The scan below this table | No output. No keys, passwords, service-account names, ad-unit or publisher ids, emails or machine paths in code, commits, evidence, logs or these notes |
| A14 | Re-runs give the same result | Re-run any script that generates files (images, assets) from the committed sources | Byte-identical output (compare hashes). The script is committed |

The A13 scan (prints nothing when the diff is clean):

```bash
git diff <base>..HEAD | grep -n -i -E 'ca-app-pub-|AIza[0-9A-Za-z_-]{20}|PRIVATE KEY|gserviceaccount|@gmail\.com|[A-Z]:[\\/]Users|/Users/'
```

## B. Lessons from S0 (each one was a real finding)

| # | What went wrong in S0 | So always |
|---|---|---|
| B1 | Captions carried October facts: "Five gardens, then Infinite Bloom" and "after Stage 100". 1.0.1 has 2,000 levels in 100 gardens of 20, then Infinite Bloom from Level 2,001 (`Gardens.kt`) | Check every number against the code of the build that ships, not against older notes |
| B2 | A caption ("2,000 levels, then Infinite Bloom") sat above a 1.0.0 screen that said "Infinite Bloom · Level 101" | Capture from the build that ships, and read each caption against the exact screen under it |
| B3 | The 7-inch Home showed "How to play" under the bottom bar | Scroll or capture so that no text sits under a bar or a cutout |
| B4 | Two phone screenshots showed 7:34 and the other four 12:12 | Capture every screenshot in System UI demo mode (commands below) so the whole set matches |
| B5 | The short description would have put back words that were already removed from the live listing | Read what is live first, then change it |
| B6 | The uploader accepted unknown flags | Tools reject unknown or malformed input before they read any key or touch the network. Dry run first, scope with `--only`, read back, discard the edit; one live run, only after Ajay's go |
| B7 | The store questionnaire claimed things the build did not have | Claim only what the build has; mark the numbers Ajay must confirm |
| B8 | Only two of six images were allowed to change | When only some outputs may change, prove that the rest are byte-identical |

Demo mode for screenshots (B4):

```bash
adb shell settings put global sysui_demo_allowed 1
adb shell am broadcast -a com.android.systemui.demo -e command enter
adb shell am broadcast -a com.android.systemui.demo -e command clock -e hhmm 1200
adb shell am broadcast -a com.android.systemui.demo -e command network -e wifi show -e level 4
adb shell am broadcast -a com.android.systemui.demo -e command battery -e level 100 -e plugged false
adb shell am broadcast -a com.android.systemui.demo -e command notifications -e visible false
# ... capture ...
adb shell am broadcast -a com.android.systemui.demo -e command exit
```

## C. What to check first in each spec

The "Done when" list (section 10) of each spec is the full pass list. These are the points most likely to go wrong,
including what direction A changed on 6 Dec:

**S1 · Design system A and comfort**
- Every token is the value in the spec's tables (hex for hex); `GardenThemeTest` proves it.
- It is A, not B. Cards are 20 dp with no border, chips 12 dp at accent 8%, and there is no board card anywhere.
  `WordArt` defaults to `PraiseOrange` with `WordArtRim`. `RoundAction` takes a `contentDescription` and draws no label.
- Accent text keeps 4.5:1 contrast on white in every garden. The font is in the release APK (`unzip -l`).
- Old widgets stay as wrappers until no caller is left.

**S2 · Sound and voice**
- Every event in section 3 has its sound and haptic, and mute and volume are obeyed.
- A voice line plays only with its word art on screen. Placeholder chimes stay in until Ajay picks one of the three
  samples. The licence file comes with the real clips, and R8 keeps `res/raw`.

**S3 · The board**
- Direction A keeps today's lines in `ArrowCanvas.kt`: `STROKE_PER_CELL = 0.13f`, `MAX_STROKE = 5.dp`,
  `StrokeCap.Butt`, `StrokeJoin.Miter` and the dots in `DotColor`. A change to these fails unless Ajay asked for it.
- A pressed arrow shows a neutral, dotted sightline to the edge. A bloom has a radius of 0.3 of a cell.
- `ClearedGardenBoard` is a flat `#F1F4FB` panel with `bloomRadius = 0.36f` and no stems or leaves.
- Zoom and tap mapping are right at every zoom level, with 60 fps on the endless board.

**S4 · Home and day 0**
- A fresh install lands on day-0 Home with the live hero board, which never fails.
- Coins, the bar, the Daily, the chest and ad buttons appear only when the rule in 3.3 allows. No ad offer before
  Level 3.
- Home matches `img/home.png` at 360 dp, also with Larger text. The mini board comes from the prefetch cache and is
  never generated on the main thread.

**S5 · Navigation and the game screen**
- The grid follows 3.3:
  - the board sits straight on the page;
  - the coach zone exists only on coach boards;
  - the praise zone (72 dp) sits under the board, and word art never covers an arrow;
  - the dock has three icon-only 64 dp buttons, 36 dp apart.
- No hint tip and no words on a blocked tap. TalkBack reads "Hint, 3 left", "Grid" and "Restart" in the spec's order.
- "Combo" becomes "chain" in all seven languages, and one toast host serves every screen.

**S6 · Hubs, Daily Bloom and coming back**
- Touch targets are 48 dp or more (AB-BUG-05).
- Gardens opens at the current garden, and Claim all works. The Shop previews before buying and restores purchases.
- At most one notification a day. The permission is asked only after the first Daily clear. The win-back comes at
  day +3 with a gift, and `reminder_opened` fires (AB-BUG-03).
- A missed day can be repaired once, free, until midnight. The review prompt comes only after a 5★ clear.

**S7 · Celebration, fail sheet, hint offer**
- The clear is one centred column with one white card (3.1). The 56 dp Next pill is pinned low.
- Under Next sit the 2× chip (from Level 3 only, never as big as Next), then Replay and Home.
- Next shows in under 2 s. Any tap skips the animation, and Reduce motion shows everything at once.
- The fail sheet shows the progress and two equal revive buttons. The mercy hint is free in hints but not in stars.
- The review prompt never covers a celebration and never follows a fail.

**S8 · Tablets and large screens**
- There is no orientation lock: phones stay portrait and large screens rotate.
- The landscape tablet matches `img/tablet.png`, with the board on the page at the top of its column and the praise
  under it. Every screen follows 3.3.
- A fold, unfold, rotation or split never loses the run.
- Nothing is drawn under the bars or the cutout, and our code makes no call to the deprecated edge-to-edge APIs
  (`dexdump`).

## Template: `reviews/Sn-self-check.md`

```markdown
# Sn self-check (Gemini, <date>)

Branch `feat/v1.1-engagement-upgrade`, commit `<sha>`, base `<sha>`, evidence `evidence/1.1.0/Sn/`.

**Result:** passed | failed (what is left)

| # | Check | Result | Evidence |
|---|---|---|---|
| A1 | Scope | passed: 9 files, all named in the spec | `evidence/1.1.0/Sn/scope.txt` |
| … | … | … | … |
| C | <each point of this spec in section C> | … | … |

**Not verified:** <what, and why>

**Questions for Ajay:** <none, or the question and where it is asked>
```
