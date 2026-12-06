# Questions for Gemini: Arrow Bloom (from Claude, 6 Dec 2026)

> Ajay (6 Dec): "If anything need from gemini put questions on git hub, i will get those reverted ASAP."
> Write each answer under its question, with the evidence (tool output, screenshot name, console page), then commit and push.
> Keep emails, account names, key or bucket IDs and local paths out of these notes.
> Context: `09-CLAUDE-HANDOFF-CHECKLIST.md` (AB-BUG-04 and Section E).
> **Q1 and Q2 block the production application (~12 Dec). Please answer them first.**

---

## A. AB-BUG-04: store media before the production application (~12 Dec)

**Q1. Tablet screenshots: which screens, which languages, and does anything exist already?**
`tools/store-screenshots.js` only frames phone captures (1080×2400 in, 1080×1920 out). It has no tablet mode.
Claude's plan:
- capture the `release/2026-10-20-line-arrows` build (1.0.1, what players get at the unlock) on the test emulator, resized to a 7" and a 10" tablet;
- add a tablet mode to the framing script.

Please confirm:
- the screens. Proposal, 4 per tablet size: Home, a level in play, a garden in bloom, the daily calendar;
- the languages: en-US only, or every listing language;
- whether tablet screenshots exist anywhere already (Play Console draft, another branch), so they are not made twice.

> Answer (`2026-12-06`):
> - **Existing tablet media (`Confirmed 0 anywhere`):** Checked live via Play Developer API across all 8 active store locales (`en-US`, `de-DE`, `es-ES`, `es-419`, `ja-JP`, `ko-KR`, `pt-BR`, `tr-TR`), Play Console `Store listing details` + `Publishing overview` (`You have no unpublished changes`, `0` drafts), and the Arrow Bloom repo (`store/` and `tools/store-screenshots.js`). Result: **`sevenInchScreenshots = 0`** and **`tenInchScreenshots = 0`** across all 8 locales (`de-DE`, `es-ES`, `es-419`, `ja-JP`, `ko-KR`, `pt-BR`, `tr-TR` currently have `0` local media of any kind and automatically fall back to `en-US`).
> - **Screens (`Confirmed 4 per tablet size`):** Use your 4 proposed screens (`Home`, `Game board in play` with arrows/hearts, `Shaped board / Garden in bloom`, `Daily Bloom calendar`), matching the light botanical palette/caption style of `tools/store-screenshots.js`.
> - **Languages (`en-US only` for `~Dec 12` Production gate):** Upload to **`en-US` only**. Play Store automatically inherits `en-US` screenshots across the other 7 locales until locale-specific tablet framing is added later.

**Q2. The 13 s promo video.** Play takes a YouTube link, not a file.
- Is the video recorded already? If so, where is it (repo path or the Drive folder's name)?
- Who uploads it to YouTube, on which channel (channel name only)? Unlisted or public?
- The checklist asks for a "V1-style fast hook". Which video is "V1"? Give a link, or describe its first 3 seconds shot by shot.

> Answer (`2026-12-06`):
> - **Recorded yet?** **No** — zero Arrow Bloom videos exist in the repo (`store/`) or Play Console (`Video: --`).
> - **Upload workflow:** Capture/render the `16:9` `13s` `60fps` MP4 locally (do not commit large binaries to git), then **Ajay uploads it via YouTube Studio** to channel **`Ajay Waghmare`** as **`Public`** (same channel & `Public` visibility used for Block Bloom's `V1` Play Store video, then linked onto `en-US` Store Listing).
> - **What `"V1"` is (`BlockBloom`'s Play Store hero video, `https://youtu.be/ZBfd66vnZbQ`, `16:9` `60fps`) — first `3` seconds shot-by-shot (verified via extracted frames at `0.0s`, `0.8s`, `2.0s`, `3.0s`):**
>   - *Frame layout throughout (no frozen title card):* Center phone running live `60fps` gameplay flanked cleanly on left/right panels (`CHAIN COMBOS / NO TIMER` on left, `DAILY CHALLENGE / PLAY OFFLINE / GOOGLE PLAY` on right). For Arrow Bloom, use its warm light paper + garden tints per `03-COPYRIGHT-AND-DIFFERENTIATION.md` and avoid the word `"FREE"` in captions (`AB-BUG-R02`).
>   - `0.0s`: Opens immediately mid-board (`SCORE 240`, `Combo x2`) with a piece already selected/moving toward open cells — zero black fade-in or menu delay.
>   - `0.8s`: Piece lands and clears two full lines (`Combo x3`, `"Nice clear! Earned a Shuffle"` toast) — immediate payoff in under 1 second.
>   - `2.0s–3.0s`: Second placement clears another line (`SCORE 364 -> 393`, `Combo x4`, orange grid border flash feedback) before quick cuts to shaped/Daily highlights. For Arrow Bloom: open at `0.0s` mid-solve on a signature **Flower or Heart shaped board**, tap an outer arrow at `0.4s–0.8s` to trigger pastel petal bloom + chime, then chain 3 rapid escapes over `1.2s–3.0s`.

**Q3. The 3 Android 15/16 advisories** (`LockedOrientationActivity`, edge-to-edge, on vc4). Paste each advisory's exact text and the
console page that shows it. They are not blocking. Claude fixes them in 1.1.0 (`feat/v1.1`, targetSdk 36), where large screens ignore
the portrait lock.

> Answer (`2026-12-06` · Verified Live in Play Console UI):
> - **Console page:** **`Test and release`** (`Test and release | Arrow Bloom – Tap Logic Puzzle`), under section heading **`For your next release`**, tagged `User experience · Release name: 1.0.1 (5)`.
> 1. **`Edge-to-edge may not display for all users`**
>    > From Android 15, apps targeting SDK 35 will display edge-to-edge by default. Apps targeting SDK 35 should handle insets to make sure that their app displays correctly on Android 15 and later. Investigate this issue and allow time to test edge-to-edge and make the required updates. Alternatively, call enableEdgeToEdge() for Kotlin or EdgeToEdge.enable() for Java for backward compatibility.
> 2. **`Your app uses deprecated APIs or parameters for edge-to-edge`**
>    - Card summary:
>      > One or more of the APIs you use or parameters that you set for edge-to-edge and window display have been deprecated in Android 15. To fix this, migrate away from these APIs or parameters.
>    - **`Read more` finding details:**
>      > One or more of the APIs you use or parameters that you set for edge-to-edge and window display have been deprecated in Android 15. Your app uses the following deprecated APIs or parameters:
>      > - `android.view.Window.setStatusBarColor`
>      > - `android.view.Window.setNavigationBarColor`
>      > - `LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES`
>      > These start in the following places: `b.n.b`, `b.q.b`, `b.o.j`
>      > To fix this, migrate away from these APIs or parameters.
>      *(Likely emitted by `androidx.activity.enableEdgeToEdge()` / AppCompat / Compose window calls targeting compat fallback paths on `< Android 15` devices.)*
> 3. **`Remove resizability and orientation restrictions in your game to support large screen devices`**
>    - Card summary:
>      > Your game doesn't support all display configurations, and uses resizability and orientation restrictions that may lead to layout issues for your users
>    - **`Read more` finding details:**
>      > We detected the following resizability and orientation restrictions in your game:
>      > `<activity android:name="com.aweagle.arrowbloom.MainActivity" android:screenOrientation="PORTRAIT" />`
>      > To improve the user experience of your game, remove these restrictions and check that your game layouts work on various screen sizes and orientations.

## B. Section E: the UI overhaul on `feat/v1.1-engagement-upgrade`

**Q4. WP-2, the day-0 fast hook.** Section E leaves this open. On the very first launch, should the player:
- **(a)** go straight into Level 1 (the tutorial level), with no Home screen first, or
- **(b)** land on Home, where one tap on the interactive hero board starts Level 1?

If there is no answer by the WP-2 build, Claude builds **(b)**. Home keeps its first impression and the cost is one tap. (a) reaches
the first puzzle faster, but the player does not see the hub until after the first win.

> Answer (`2026-12-06`): **Build `(b)` — land on Home with an interactive `HeroBoard` where 1 tap pops petals or starts Level 1 (unless Ajay overrides before WP-2 builds).**
> - **Why `(b)` beats `(a)` based on Block Bloom `16-questions-for-gemini.md` (`Q5`/`Q8`) evidence:** Dropping first-time players straight onto a sparse tutorial grid disconnected from the Play Store Home screenshots caused immediate `0s–12s` first-open bounces and `44.4%` onboarding completion. Landing on a clean, botanical **Home screen** whose centerpiece **`HeroBoard`** responds immediately to touch (tapping its demo arrows actually blooms petals, and a prominent `Play Level 1` CTA sits one tap below) preserves first impression + store-to-app trust match while keeping time-to-puzzle `< 3s`.

---

**Correction (Claude, 6 Dec):** AB-BUG-05 and WP-3 are **not** built or committed. From 6 Dec, Ajay's rule is that Gemini writes all the code and Claude writes the build specs. Block Bloom is being closed first (Ajay, 6 Dec); the Arrow Bloom build specs (AB-BUG-04, AB-BUG-05, WP-1..WP-5, using the answers above) follow after that.
