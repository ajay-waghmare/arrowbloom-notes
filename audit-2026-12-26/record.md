# Arrow Bloom experience audit, 26 Dec 2026: the full record

Every finding of the five investigators with its evidence, then the two verifiers' verdicts (confirmed, partly confirmed, refuted, unverifiable) and their ranked changes. Start with [README.md](README.md). Severity: P0 breaks a flow, P1 is clearly below a world-class game, P2 is polish. Screenshot names refer to the device run; 28 of the 91 are in [shots/](shots/). Paths are relative to the app repo (testers' build, branch internal/v1.0.3-vc7).

```text
######## INVESTIGATOR: device
SUMMARY: I played the 1.0.5 debug build on the bloomtest emulator as a new player, from first launch to Level 10, plus small-phone, tablet portrait and landscape passes. No crash or ANR appeared in logcat, the board survives a process kill, and a win leads to the next board in one tap (first move takes 1 tap on the live Day-0 board, or 2 via Play). The worst problem is that with an unfinished Daily Bloom, "Play Level N" on Home opens the Daily Bloom instead, even after killing the app, and the unfinished level's progress is lost. On a 360x640 dp phone the celebration cuts the chest row in half. Trust is also hurt by two different hint counts, "So close!" at 0 of 11 arrows, five heart slots after a revive, a broken arrow in the Shop preview, and dock buttons that nearly disappear on white. Screens match the design well in structure (Gardens, Calendar, Quests, Settings, tablet); the gaps are mainly in states and feedback (blocked tap, chest opening, board contrast). I reached 14 of the 16 approved screens (the blocked "stuck" state only as a plain red arrow) and could not reach gardenDone (needs all 20 Meadow levels) or lock (no notification fired). Scores, sounds and ad flows were not judged; this build shows no ad options. I cleared the debug app's data for the new-player run and restored the earlier data afterwards, reset the display size and shut the emulator down; animation scales were left at 1.

[D01] P0 (build_fix, high) Home / Daily Bloom / Level flow: With an unfinished Daily Bloom, the Home button 'Play Level 9' opens the Daily Bloom board (20 arrows), not Level 9. It still does so after force-stop and relaunch. The only way round I found was tapping tile 9 in Gardens.
   EVIDENCE: shots/72-after-back.png, 73-home-after-daily.png, 74-l9-after-daily.png; app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:513-531 (playOrContinue resumes any unfinished engine without checking mode); ui/home/GardenCard.kt:217,228
   DO: The Level button must resume only a saved LEVEL run, otherwise start the current level. Add a unit test. Check the 1.1.0 branch for the same code.

[D02] P1 (build_fix, high) Save / resume: There is one save slot: opening the Daily Bloom discards the unfinished level. Level 9 had 9 arrows left with a chain; after the Daily it restarted at 10 arrows.
   EVIDENCE: shots/55-l9-mid.png, 58-continue-after-kill.png, 80-small-game.png; GameViewModel.kt:2060-2073
   DO: Keep separate saved runs for Level and Daily.

[D03] P1 (build_fix, high) Celebration, small phone: At 360x640 dp the chest row in the celebration card is cut in half ('Meadow chest ready!' unreadable, progress bar gone).
   EVIDENCE: shots/82-small-win.png (uiautomator: chest text 10 dp high)
   DO: Let the board preview shrink or the card scroll so the chest row is always whole; test at 360x640.

[D04] P1 (both, high) Hints: Home shows 2 hints (later 4) while the game dock shows 5 (later 7) at the same moment: Home shows the bank only, the dock adds free board hints.
   EVIDENCE: shots/44-back-midlevel.png vs 43-revived.png; 52-lucky-open.png vs 53-continue-after-back.png; ui/game/GameDock.kt:45
   DO: One meaning everywhere: show banked hints in both places and mark free board hints separately.

[D05] P1 (design_change, high) Fail sheet: Failing with nothing cleared still says 'So close!', '0/11' and 'Keep your progress with a revive', which is false and reads as mockery. The coin balance is not shown, and with no ad button the coin revive looks secondary.
   EVIDENCE: shots/42-fail-sheet.png, 81-small-fail.png; specs-1.1.0/img/fail.png
   DO: Vary title and copy by progress (under half: 'Try again, you've got this'); show the coin balance; make Retry primary at low progress.

[D06] P1 (build_fix, high) Revive: After a revive the status row shows five heart slots (2 full, 3 empty) on a three-heart game, so the player appears to have lost more; the chip also drops the word 'Chain'.
   EVIDENCE: shots/43-revived.png, 53-continue-after-back.png; GameViewModel.kt:1899; ui/game/StatusRow.kt:76,130
   DO: Refill within three slots, or show bonus hearts as a clear '+2' instead of empty slots.

[D07] P1 (both, high) Star chest: 'Chest ready!' appears on every celebration from Level 4 and on Home, but cannot be opened there; Home just jumps to Gardens with no prompt. Opening is a toast 'Claimed +80 Coins & +1 Hints!' with no ceremony and wrong plural.
   EVIDENCE: shots/24-win-l4 (sheet-wins.png), 50-chest-tap.png, 51-chest15-tap.png
   DO: Open the chest in place with a short reveal, from the celebration and Home; fix the plural.

[D08] P1 (build_fix, medium) Gardens accessibility: A claimable chest has no click action for screen readers: clearAndSetSemantics is applied before pressable, and the node is not clickable in the accessibility tree.
   EVIDENCE: ui/hubs/GardensScreen.kt:445-447; uiautomator dump of shot 50 lists no clickable chest nodes
   DO: Give the chest a button role and click action in semantics; test with TalkBack.

[D09] P1 (build_fix, medium) Blocked tap: A blocked tap only turns the arrow red and greys a heart. The design's dashed path to the blocker, X mark, cracked heart and red halo are not seen, so the player is not shown what blocked it. Motion between frames (the bump) was not judged.
   EVIDENCE: shots/16-blocked-0.png, 18-blocked-after.png vs specs-1.1.0/img/stuck.png
   DO: Draw the path to the blocker and mark it for about 600 ms; keep a static version for Reduce motion.

[D10] P1 (build_fix, high) Game dock: Hint, Grid and Restart circles are almost invisible: white on white with a faint, ring-like shadow, so icons appear to float (a 70-year-old would not read them as buttons; opinion).
   EVIDENCE: shots/05b-dock-crop.png, 05-level1.png vs img/l1.png
   DO: Add a garden-tint fill or visible soft shadow matching the approved dock.

[D11] P1 (design_change, medium) Daily Bloom: The first Daily a Level-9 player meets is a 14x11 board with 23 arrows and about 32 dp cells, far denser than Levels 1-10 (8-23 px line spacing feel; arrow targets under 48 dp). This is a difficulty cliff on the ritual meant to bring players back.
   EVIDENCE: shots/64-daily.png (sheet-daily.png); uiautomator 'Board of 14 by 11'
   DO: Scale Daily size to player progress, or cap early Dailies near 8x6 and give them a gentle first-time note.

[D12] P1 (build_fix, high) Shop: The arrow-style preview draws a broken arrow: a detached arrowhead sitting on top of a flat line. It is the product being sold.
   EVIDENCE: shots/49b-shop-preview.png
   DO: Fix the preview board data or renderer for short and bent arrows.

[D13] P2 (design_change, medium) Celebration / blooms: The celebration card is mostly empty dots with a few small pink and green flowers on the rim, much weaker than the approved flower-filled board. On shaped boards rim flowers float far from the shape.
   EVIDENCE: shots/13-l1-win-settled.png, 22-win-l2.png, 65-daily-win.png vs img/firstWin.png
   DO: Larger blooms, one palette per garden, anchored to the shape's edge (rim placement was a 10 Dec choice, so this is a design decision).

[D14] P2 (design_change, medium) Praise: Every clean level from 3 to 9 ends with 'Fabulous!' and five stars, so the word stops meaning anything (opinion).
   EVIDENCE: shots/sheet-wins.png, sheet-small.png
   DO: Rotate several five-star headlines, or keep 'Fabulous!' for harder boards.

[D15] P2 (build_fix, medium) Day 0: Status bar icons are white on a near-white background on the first screen; the demo flower sits off the dot grid; the card has a border the house style forbids.
   EVIDENCE: shots/02-first-launch-settled.png, 04-day0-after-tap.png
   DO: Force dark status icons; align blooms; drop the border.

[D16] P2 (build_fix, high) Level 1 coaching: The coach hand covers the arrowhead (the thing that shows direction), the coach card touches the chip row, and the board shifts a few pixels when the card changes or closes.
   EVIDENCE: shots/05-level1.png, 07-l1-after1.png, 18 vs 19-hint.png
   DO: Point the hand at the tail, keep 8 dp under the chips, reserve a fixed board area.

[D17] P2 (design_change, high) Status chips: 'Chain x0' shows from Level 4 before anything happens; at x5 on Level 1 the chip grows to about 2 dp from the screen edge.
   EVIDENCE: shots/11-l1-win-early.png, sheet-levels.png
   DO: Hide the chip below x2 and give it a fixed slot.

[D18] P2 (build_fix, medium) Text size / comfort: Some text is under 12 sp (chest thresholds and shop prices 11 sp, NEW badges 10 sp), Larger text enlarges only slightly (about 1.16x by screenshot), and NEW badges show to brand-new players.
   EVIDENCE: ui/hubs/GardensScreen.kt:483; ui/hubs/ShopScreen.kt:320; ui/design/Controls.kt:271,399,503; shots/60-settings.png vs 94-largertext-settings.png
   DO: 12 sp floor, a stronger Larger text step, no NEW badges on fresh installs.

OPEN: Does the 1.1.0 branch (ce14fee) share the D01/D02 save and resume code? I checked only the testers' build. || Should this P0 be fixed before the next production application (about 27 Dec)? My view is yes. || Are rim flowers (10 Dec) final, or should the celebration return to the flower-filled board in the approved design? || gardenDone and the lock-screen notifications still need a visual check.

######## INVESTIGATOR: critique
SUMMARY: The approved direction A is coherent and warm, with its strongest moments in the win screen, fail framing, Gardens and Calendar. It is not yet world class in four places: Home is crowded, the game screen has no escalating feedback or safety on Restart, long-term progress (40,000 levels) has no design, and many states were never drawn. The one P0 I found is in the 1.1.0 branch, not the testers' build: the Shop still uses the LazyRow plus IntrinsicSize pattern that crashes on open. The clearest build defects are invisible but tappable celebration buttons (which includes the 2x-coins ad in 1.1.0), a board that TalkBack users cannot play, different hint counts on Home and in the game, and "So close!" however far the player was from winning. The design is also stale against the build: it says 2,000 levels and puts flowers in escaped cells, while the build has 40,000 levels and rim-garden flowers. No screenshots of the built Home, game, win, fail or hub screens exist; only Settings and a component gallery, and the repo store screenshots show the pre-redesign UI, so built-versus-design comparison beyond Settings rests on code reading and a device pass is still needed. The design PDF could not be rendered on this machine (no pdftoppm), so I read its flow text from the generator source (ui-ux-2026-12/src/build.js) and judged screens from the 16 PNGs. Recommended order: cherry-pick the Shop fix and fix the four build defects, then update the design for Home, Restart, fail copy, level browsing and missing states, then run a visual check on a small phone at 200% font.

[C01] P0 (build_fix, high) F8 Shop (1.1.0 branch): The production branch still sizes a LazyRow with height(IntrinsicSize.Max), the pattern that crashes the Shop on open. Fixed only on the testers' branch. I verified the code, not the crash.
   EVIDENCE: git show origin/feat/v1.1-engagement-upgrade:app/src/main/java/com/aweagle/arrowbloom/ui/hubs/ShopScreen.kt lines 270-271; active-bug-list.md AB-BUG-08 (commit 0184362)
   DO: Cherry-pick 0184362 with the other vc7 commits (AB-TASK-11) before any 1.1.0 build.

[C02] P1 (build_fix, high) F4 Outcome: Celebration buttons are faded with alpha only while staying enabled, so for about the first 1.3 s Next level, 2x coins (a rewarded ad in 1.1.0), Replay and Home are invisible but tappable. A player tapping to skip can trigger them.
   EVIDENCE: app/src/main/java/com/aweagle/arrowbloom/ui/overlays/Celebration.kt CelebrationFooterContent (.alpha(buttonsAlpha), enabled=interactive); same .alpha(buttonsAlpha) at line 764 on the feat branch
   DO: Enable the buttons only once buttonsAlpha reaches about 0.9 or the timeline was skipped; until then a tap only skips.

[C03] P1 (both, high) F2 Board, accessibility: The board is one Canvas with a single content description and no per-arrow semantics, so a TalkBack user cannot play. The spec declares this out of scope, which conflicts with the all-ages goal.
   EVIDENCE: ui/components/ArrowCanvas.kt:433-436; specs-1.1.0/S3-WP1-board.md:284
   DO: Add virtual semantic nodes per arrow (direction, row, column, free or not left unsaid) with an activate action, and announce escaped or blocked.

[C04] P1 (both, high) Home and F2 numbers: Home shows only the hint bank, while the in-game bulb shows per-board hints plus bank. The design's Home says 7 and its game screens say 3, so the build would show 7 and then 10.
   EVIDENCE: ui/home/HomeCards.kt:122-123 (targetValue = state.hintBank); ui/game/GameDock.kt totalHints = hintsRemaining + hintBank; img/home.png vs img/board.png
   DO: One definition everywhere. Show the bank on Home and on the bulb show '3 free' with the bank as a small second number, or show the sum in both places.

[C05] P1 (both, high) F3 Fail: The fail headline is always 'So close!', even at 1 of 13 cleared, where it reads as false. The fail sheet also shows 'Revives left' and two paid revives above a quieter free Retry.
   EVIDENCE: engagement/PraiseDirector.kt:121-125; ui/overlays/FailSheet.kt:303-309; img/fail.png
   DO: Tier the copy by fraction cleared (70% and up 'So close!', 30-70% 'Good start', below 'Have another go'); below 70% make Retry the filled hero; drop the revive counter unless it is the last one.

[C06] P1 (build_fix, high) F3 Fail, design vs build: The design shows two equal filled revive buttons; the build has a filled ad button and an outlined, tinted coin button. Both use maxLines 1 with ellipsis at half width, so translated or large text will truncate the price or action.
   EVIDENCE: img/fail.png; ui/overlays/FailSheet.kt revive Row (Button and OutlinedButton, maxLines=1, weight 1f)
   DO: Stack the two revives full width when fontScale is 1.3 or more or the labels do not fit; style them as the design says.

[C07] P1 (both, high) F2 Game dock: Restart acts immediately, with no confirm and no undo, and sits in the thumb zone beside Grid as an unlabelled circle. One mis-tap wipes a large board.
   EVIDENCE: ui/GameViewModel.kt:695-698 (restart -> replay); ui/game/GameDock.kt; img/board.png
   DO: If more than a few arrows are cleared, show a 'Start this board again?' chip or a 4 s Undo; add small labels under the three dock icons for the first sessions or with Larger text.

[C08] P1 (design_change, medium) Home: Opinion: Home does not read in one second. It has three capsules, a hero card with ring, preview and chest bar, a Daily card, a Lucky chest card, a quests card and five tabs, in three strong colours (blue, crimson, gold) against the one-colour-per-screen rule. The streak appears twice and chest progress twice.
   EVIDENCE: specs-1.1.0/img/home.png
   DO: Keep one hero (level card with Play). Compress Daily and Lucky chest into one quiet row of two tiles with tonal buttons, remove the streak capsule, drop the 24-star ring or label it, and move quests behind the tab badge.

[C09] P1 (build_fix, high) Home: The built Home adds a stats row, a 'How to play' text button and contextual cards (update, notification, rating) that the approved screen does not have, pushing it further from one hero.
   EVIDENCE: ui/screens/HomeScreen.kt:115-160; specs-1.1.0/img/home.png
   DO: Move stats to Quests/Achievements and How to play to Settings (it is already there); show at most one contextual card, above the fold only when actionable.

[C11] P1 (design_change, high) F6 Gardens, long-term progress: With 40,000 levels in 2,000 gardens the only browsing is one flat list: every cleared garden is a row above the current one. There is no overview, jump, search or collection view, and no design for it.
   EVIDENCE: ui/hubs/GardenRows.kt:40-66; ui/hubs/GardensScreen.kt:124-196; img/gardens.png
   DO: Design a garden album: current garden on top, completed gardens as a paged grid of flower-bed thumbnails grouped in chapters of 20-50, with 'jump to current'.

[C15] P1 (build_fix, medium) F4 Outcome, small phones and large text: The portrait celebration does not scroll; header and footer are fixed and the card takes what is left, the secondary row is fixed at 46 dp and holds three actions in one line. German or Portuguese labels ('2x Muenzen', 'Jogar de novo') and 200% font are likely to clip. Not run on a device.
   EVIDENCE: ui/overlays/Celebration.kt portrait Column (weight(1f) card) and footer Row height(46.dp); res/values-pt-rBR/strings.xml replay and x2_coins_chip
   DO: Use FlowRow with heightIn(min=48.dp) and a scroll fallback; verify at 360x640 and fontScale 2.0.

[C16] P1 (both, high) Rewards and economy (juice): Chest claim, quest claim and achievement claim answer with a sound, a tick and a 2.2 s text toast. No chest opens, no coins fly to the counter. Style purchase gives only a haptic.
   EVIDENCE: ui/GameViewModel.kt:1361-1364,1384-1388,1497,1528-1529; ui/nav/ToastHost.kt:52
   DO: Design one reusable reward moment: chest lid opens, coins and hints arc to their capsules, counter rolls; skippable; static under Reduce motion.

[C17] P1 (design_change, high) Design currency: The approved design is stale: it says 2,000 levels (Day 0, Gardens, flow F6) and shows blooms in the cells where arrows escaped, while the build has 40,000 levels and rim-garden flowers on the board's edge.
   EVIDENCE: img/day0.png, img/gardens.png, img/firstWin.png; res/values/strings.xml:225; git log 898d4f3 and 50667c0 on internal/v1.0.3-vc7
   DO: Re-shoot board, L1, win and Gardens with the rim garden and new counts before any build spec is written from them; Gemini must not revert the rim garden.

[C18] P1 (build_fix, medium) Store listing assets: The screenshots in the testers' worktree show the old UI (all-caps wordmark, labelled Hint/Grid/Restart, five gardens then Infinite Bloom). I did not check what the Play listing shows today.
   EVIDENCE: store/screenshots/01-board.png and 06-home.png
   DO: Before the next production application, check the live listing and re-capture from the final build.

[C30] P1 (design_change, high) Missing screens and states: The 16 screens omit states players will meet: large hard board and zoom, Daily game and Daily win, low-star win, hint offer, How to play, Achievements tab, streak broken and repair, notification ask, loading, offline or ad unavailable, purchase results, empty and first-time hubs, quit or resume, Endless, achievement unlocked, garden album.
   EVIDENCE: specs-1.1.0/img/ (16 files); ui/overlays/HintOffer.kt, ui/hubs/NotifAskSheet.kt, ui/screens/Dialogs.kt and GameScreen.kt isLoadingBoard exist in code with no approved screen
   DO: Add these to the design update before build specs; start with large board, hint offer, Daily win, streak repair and garden album.

[C31] P1 (data_gap, high) Verification: No screenshots exist of the built Home, game, win, fail or hub screens on either branch; evidence holds only Settings and a component gallery.
   EVIDENCE: evidence/1.1.0/; git ls-tree origin/feat/v1.1-engagement-upgrade evidence
   DO: Capture all screens at 360x640, 412x915 and a tablet, at font 100% and 200%, and compare side by side with the 16 PNGs.

[C10] P2 (both, medium) Home: The hero's mini board in the mock is not the Level 47 board (about 5 arrows against 13 in play), so the promise and the level differ.
   EVIDENCE: img/home.png vs img/fail.png (11/13)
   DO: Render the real next board as the preview, or make it clearly a garden vignette.

[C12] P2 (both, high) F6 Gardens: Level-tile stars are 9 dp, locked numbers are #C0C7D6 on white (about 1.7:1) and chest thresholds are 11 sp. A 70-year-old cannot read them.
   EVIDENCE: ui/hubs/GardensScreen.kt:555-562 (size 9.dp) and chest track fontSize = 11.sp; ui/theme/Color.kt:20; img/gardens.png
   DO: Use 4 tiles per row or a star count ('4 of 5' glyph), stars 12 dp or more, locked text in TextSecondary with a lock mark, labels 12 sp or more.

[C13] P2 (build_fix, high) Design system: Text under 12 sp ships in the nav badge and NEW pill (10 sp), Home cards (11.5 sp), Shop swatch price (11 sp) and the rail labels (11.5 sp).
   EVIDENCE: ui/design/Controls.kt:271,399,503,514; ui/home/HomeCards.kt:308,469,829; ui/hubs/ShopScreen.kt:320
   DO: Floor all text at 12 sp.

[C14] P2 (build_fix, high) Touch and labels: The calendar's next-month arrow has no content description, the previous-month arrow is labelled 'Back', the Lucky chest '2x' link is 34 dp high, and the Shop preview has an empty description.
   EVIDENCE: ui/hubs/CalendarScreen.kt:290-320; ui/home/HomeCards.kt:525-535; ui/hubs/ShopScreen.kt:193
   DO: Add 'Previous month' and 'Next month' strings, min height 48 dp, describe the preview style.

[C19] P2 (both, high) Design system, type and icons: Built UI uses Roboto where the design uses Inter, Roboto Black for the Settings title where the design uses Nunito, and filled Material icons where the mocks use rounded outline icons. This makes it read more like a utility app.
   EVIDENCE: ui/design/Type.kt (only nunito_black bundled); evidence/1.1.0/S1/settings.png vs img/settings.png
   DO: Use Nunito for English titles (with fallback for other scripts) and one custom rounded icon set for dock and tabs; Inter is optional.

[C20] P2 (build_fix, high) F10 Settings: At 200% font the NEW pills become large red squares that compete with the labels, and even at 100% they are the loudest thing on the screen. The blocked-notification line is red, one long sentence.
   EVIDENCE: evidence/1.1.0/S1/settings-font200.png and settings.png
   DO: Replace NEW pills with a small dot and remove after one visit; neutral colour and shorter text for the notification line.

[C21] P2 (design_change, medium) F1 Day 0: Opinion: the live board and Play Level 1 compete, the two overlapping ring targets on one arrow look like two places to tap, and the lower quarter is empty.
   EVIDENCE: img/day0.png
   DO: Single ring plus the tapping hand, make Play tonal until the first arrow flies, then fill it; enlarge the board into the spare space.

[C22] P2 (design_change, medium) F1 Level 1: Level 1 'cannot fail' but shows three hearts, an 'Easy' chip, a hint badge and Restart, all before the player needs any of them.
   EVIDENCE: img/l1.png; build.js flow F1
   DO: Level 1 shows only title, board, coach card; hearts appear on Level 2 and the dock on Level 3, each with a small entrance.

[C23] P2 (design_change, medium) F2 Game screen: A greyed 'Chain x0' chip sits on screen after a mistake and at the start of the fail state, a negative scoreboard; the filled 'Chain x8' is louder than the board.
   EVIDENCE: img/stuck.png, img/fail.png, img/board.png
   DO: Hide the chip below 2; grow it as a soft tint, filled only at praise tiers.

[C24] P2 (design_change, medium) F7 Quests: Quests leaves the bottom half empty, puts a green Claim on a blue screen, and reward chips look tappable. The flow promises Claim all, which the screen does not show.
   EVIDENCE: img/quests.png; build.js flow F7
   DO: Add a day-complete bonus chest with a 3-segment bar as the hero, garden accent for Claim, flat reward text, and Claim all when two or more are ready.

[C25] P2 (design_change, medium) F8 Shop: The preview is static, its subtitle is filler ('Preview on a real board'), 'Store price' is a placeholder and purchase rows have no button affordance.
   EVIDENCE: img/shop.png
   DO: Animate one arrow escaping in the chosen style, give each style its own bloom colour, show price pills and pack contents.

[C26] P2 (design_change, medium) F9 Coming back: 'Your garden misses you' leans on guilt, and 'We kept a hint for you' must be literally true.
   EVIDENCE: img/lock.png
   DO: Use 'Your garden is waiting' and grant the hint on return, shown with the reward moment.

[C27] P2 (design_change, medium) F4 First win: The first win card is mostly blank dot grid with five small flowers, followed by a large empty gap; chest progress is stated twice (10 stars to go and 5/15).
   EVIDENCE: img/firstWin.png, img/outcome.png
   DO: Animate the flowers into a bouquet that fills the card, keep one chest figure, and close the gap.

[C28] P2 (both, high) F6 Garden complete and F5 Share: The biggest moments share only a line of text; there is no share image, and the garden text is fixed English with an emoji and link.
   EVIDENCE: ui/overlays/GardenComplete.kt:481-494; ui/Share.kt
   DO: Render the player's own flower bed or daily bloom to an image card for sharing.

[C29] P2 (design_change, medium) Tablet: The tablet layout leaves the lower third of both panes empty, praise sits far from the eye, and controls stay phone-sized.
   EVIDENCE: img/tablet.png
   DO: Centre both panes vertically as one group, scale dock and chips, place praise under the board centre.

OPEN: Is TalkBack play wanted for this release, given the S3 spec lists it as out of scope? || What do the live Play listing screenshots show today? The repo copies are pre-redesign; I did not open any console. || Should Home drop the Lucky chest card or the quests card? This is a product choice for Ajay. || Is the rim-garden bloom the final look, so the design should be redrawn to it?

######## VERIFIER for device+critique
SUMMARY: I checked every P0 and P1 finding against screenshots and code, without using the emulator. Paths: shots are in shots/, code paths are under app/src/main/java/com/aweagle/arrowbloom/.

**What holds**
- D01 is real: an unfinished Daily Bloom takes over "Play Level N". The same code is in 1.1.0.
- Progress is also lost by only opening the Daily, or by tapping the current tile in Gardens.
- C01 (Shop crash) is still in 1.1.0.
- The celebration chest row is clipped on a 360x640 phone. There are two hint counts, five heart slots after a revive, and invisible but tappable celebration buttons.
- The broken Shop preview arrow is a one-line data error.

**What does not hold**
- D09 is refuted: the dashed trace, starburst and blocker flash are coded. The screenshots were taken before and after their window of about 0.6 s.
- C31 is out of date, because the device pass now has screenshots.

**Design weakness, not build defect**
- Home crowding (C08) is in the approved mock itself.
- A dense Daily comes from one fixed size for everyone.

**Missed by both reports**
- Restart or Retry during a streak-repair run drops the repair flag (code reading only, not run on a device).

The text "D1-D18" and "C01-C31" below refers to the two reports. P2 items were not verified unless merged into a P0 or P1.

<D01> confirmed: P0, both builds. Fix note: the Daily card's Continue also calls playOrContinue (ui/home/HomeCards.kt:394), so do not simply make playOrContinue level-only; give each mode its own resume path.
   EVIDENCE: ui/GameViewModel.kt:513-531 playOrContinue resumes any unfinished engine with no mode check. ui/home/GardenCard.kt:217 labels the button 'Play Level' when the saved run is DAILY. Shots 72/73 show 'Play Level 9'; 74 shows the Daily board. 1.1.0 (ce14fee) GameViewModel.kt:510-512 has the same condition.

<D02> confirmed: Progress is lost three ways: opening the Daily (even with no move, saveRun writes an empty Daily run that restore discards), tapping the current level tile in Gardens (ui/hubs/GardensScreen.kt:268,365 onPlay=vm::startLevel restarts it), and the D01 path. Needs one save per mode, and the current tile must resume.
   EVIDENCE: Shot 55: Level 9, 9 arrows, chain x1. Shot 80: the same Level 9, 10 arrows, chain x0. One prefs.savedRun (GameViewModel.kt:2060-2073).

<D03> confirmed: 
   EVIDENCE: Shot 82-small-win.png: 'Meadow chest ready!' and the threshold are sliced in half and the bar is gone. ui/overlays/Celebration.kt portrait layout does not scroll (card takes weight).

<D04> confirmed: 
   EVIDENCE: Shot 44 Home shows 2; shot 43 dock shows 5. ui/game/GameDock.kt:45 totalHints = hintsRemaining + hintBank; Home uses hintBank only. Approved home.png shows 7 against 2-3 in the game mocks, so the design is inconsistent too. Merge with C04.

<D05> confirmed: The secondary look of the coin revive is how the offline build renders: the outlined button is coded that way (ui/overlays/FailSheet.kt:238) and the filled ad button is absent.
   EVIDENCE: Shot 42: 'So close!', 0/11, 'Keep your progress with a revive', no coin balance. engagement/PraiseDirector.kt:121-125 always emits so_close. img/fail.png was drawn only for 11/13, so this is a missing design state plus build. Merge with C05.

<D06> confirmed: 
   EVIDENCE: Shot 43: 2 full and 3 empty hearts, chip reads 'x0'. GameViewModel.kt ~1899 maxHeartsThisRun = MAX_HEARTS + bonusHearts; ui/game/StatusRow.kt coerceIn(3,5); compactChain drops the word when above 3.

<D07> partly_confirmed: Opening is weak and the plural is wrong. 'Cannot be opened from Home' is true, and Gardens does mark the claimable chest with an open lid and gold halo, so it is not without any cue. Merge the reward-moment part with C16.
   EVIDENCE: Shot 51: toast 'Claimed +80 Coins & +1 Hints!'. GameViewModel.kt:1355-1366 is sound, tick and toast only. ui/home/GardenCard.kt:178 sends a ready chest to the Gardens tab.

<D08> confirmed: 
   EVIDENCE: ui/hubs/GardensScreen.kt:445-447 puts clearAndSetSemantics before pressable on the same node, which drops the later click action; consistent with the investigator's accessibility dump. Not tried with TalkBack.

<D09> refuted: Implemented. Open question only whether about 0.6 s is long enough for older players; a screen recording of one blocked tap settles the look.
   EVIDENCE: ui/components/ArrowCanvas.kt:333-380 and 690-712 with ui/board/BoardPainter.kt:200-285 draw the dashed trace, half starburst at the contact point and a blocker flash, after the bump, for 600 ms plus fade. Shot 16 is mid-bump (red arrow, no trace yet); shot 18 is after it expired.

<D10> partly_confirmed: Real deviation, but the icons and badge stay clearly visible; rate P2. Shadow look can differ on a real phone. Fix with a garden-tint fill or ring rather than more elevation.
   EVIDENCE: Shots 05 and 80 against img/l1.png: build circles have no visible edge, with a faint offset halo below. ui/design/Pills.kt ~488-494: 16 dp elevation with accent at 0.16 alpha on white.

<D11> partly_confirmed: The cliff is real and is a design choice, not a defect. Scaling to player progress would break the shipped promise 'Same board for everyone'; instead make the one shared Daily smaller (around 10x8) or say it is the big board of the day.
   EVIDENCE: Shot 64: 23 arrows, cells about 32 dp. engine/PuzzleGenerator.kt:53-61 fixes the Daily at 14x11 (shaped) or 12x9 for every player.

<D12> confirmed: Preview fixture data error, not a renderer bug: change that direction to LEFT and check that the preview arrows do not conflict.
   EVIDENCE: Shot 49b shows the detached head. Cause: ui/hubs/ShopScreen.kt:102 arrow 4 has direction UP, but its body (2,3)->(2,2) runs left.

<C01> confirmed: 
   EVIDENCE: origin/feat/v1.1-engagement-upgrade ShopScreen.kt still has LazyRow with height(IntrinsicSize.Max); vc7 uses a scrolling Row. active-bug-list.md:13 records the emulator crash and fix 0184362. I did not run 1.1.0.

<C02> confirmed: 
   EVIDENCE: ui/overlays/Celebration.kt:766 .alpha(buttonsAlpha) with children enabled=interactive; buttonsStartMs = last star + 400 ms (about 1.3 s at 5 stars); 1.1.0 line 764 and 831 same, including the 2x coins ad button. Not tapped on a device.

<C03> confirmed: 
   EVIDENCE: ui/components/ArrowCanvas.kt:436 is the only semantics on the board; specs-1.1.0/S3-WP1-board.md:284 declares it out of scope. Rate as a release decision: a known accepted limit, P1 for the all-ages goal.

<C04> confirmed: 
   EVIDENCE: Same as D04 (shots 43/44, GameDock.kt:45). Duplicate.

<C05> confirmed: 
   EVIDENCE: Same as D05. Shot 42 also shows 'Revives left on this board: 3', which the approved fail.png shows too, so removing it is a design change.

<C06> confirmed: 
   EVIDENCE: ui/overlays/FailSheet.kt: ad revive is a filled Button, coin revive an OutlinedButton (line 238), both weight 1f, maxLines 1 with ellipsis. img/fail.png shows two equal filled buttons. Actual truncation not observed (no ads in this build).

<C07> confirmed: 
   EVIDENCE: ui/GameViewModel.kt:695-698 restart goes straight to replay; ui/game/GameDock.kt Restart sits beside Grid with no label. The approved mock also has no confirm, so this is a design gap.

<C08> partly_confirmed: Design weakness in the approved screen, which the build follows. Opinion-based; needs Ajay's choice. Drop the 'chest progress twice' part.
   EVIDENCE: img/home.png and shot 73: hero, Daily, Lucky chest, quests, five tabs, blue/green plus crimson plus gold; streak appears twice in the mock. Chest progress appears only once in home.png.

<C09> confirmed: 
   EVIDENCE: ui/screens/HomeScreen.kt has ContextualHomeCard, HomeStatsRow and how_to_play below quests; shots 72/73 show the stat tiles cut by the nav bar. img/home.png has none.

<C11> partly_confirmed: True as a missing design. Cleared rows are partly folded (model.foldedCleared) and the list auto-scrolls to the current garden, so it is P2 for now, not a broken flow.
   EVIDENCE: Shot 51 and img/gardens.png: one list ending '1998 more gardens'; ui/hubs/GardensScreen.kt is a single LazyColumn with cleared and more rows, no jump or album.

<C15> partly_confirmed: Merge with D03. Label clipping at large font or in other languages is unverified; a 360x640 run at fontScale 2.0 in de and pt-BR settles it.
   EVIDENCE: Shot 82 proves clipping at 360x640 in English; Celebration.kt secondary row is fixed height(46.dp). German or Portuguese labels and 200% font were not rendered.

<C16> confirmed: 
   EVIDENCE: Shot 51 toast; GameViewModel.kt:1355-1366. Quest and achievement paths not re-read line by line.

<C17> confirmed: 
   EVIDENCE: img/day0.png and img/gardens.png say 2,000; shots 02 and 51 say 40,000. img/firstWin and stuck show in-cell blooms; shots 55 and 82 show rim flowers.

<C18> partly_confirmed: The repo screenshots are stale; whether the listing uses them is unverified. Ajay or the listing page settles it.
   EVIDENCE: store/screenshots/01-board.png shows the old UI (labelled Hint/Grid/Restart, 'Infinite Bloom'). The live Play listing was not opened.

<C30> confirmed: 
   EVIDENCE: specs-1.1.0/img holds 16 PNGs; none for Daily play/win, hint offer, low-star win, streak repair, loading or garden album. I did not check the 27-page PDF for text-only coverage.

<C31> refuted: Remaining visual gaps only: gardenDone, lock-screen notification, and most screens at 200% font.
   EVIDENCE: The device pass now has built Home, game, win, fail and hub shots, including 360x640 and tablet (device/shots/).

[NEW V01] P1 (build_fix, medium) Daily Bloom / streak repair: Restart or the fail sheet's 'Retry the board' during a streak-repair run loses the repair: replay() calls startDaily(dailyDate) without repair=true, so dailyRepairRun is false and clearing the board does not repair the streak. The flag is also not saved, so it is lost on process death. Both Daily-mode replay paths are affected.
   EVIDENCE: ui/GameViewModel.kt:553-554 (dailyRepairRun = repair), 689-691 (replay), 1021-1023 (repair needs the flag); ui/hubs/CalendarScreen.kt:418 is the only repair=true entry. Code reading only, not run.
   DO: replay() passes dailyRepairRun through, the flag is stored in SavedRun, and a unit test covers repair, restart, clear. Check 1.1.0 for the same.

TOP CHANGES (device+critique):
1. Never lose a run: separate Level and Daily saves, resume by mode, current Gardens tile resumes, repair flag survives Restart (D01, D02, V01).
2. Before any 1.1.0 build, port the five vc7 commits, above all the Shop crash fix, and the D01/D02 fix (C01).
3. Make celebration buttons inert until visible, especially 2x coins (C02).
4. Make the celebration fit 360x640 and large text: shrink the board preview or scroll, never slice the chest row (D03, C15).
5. Honest fail screen: headline and main button by progress, show coin balance, keep revive hearts within three slots (D05, C06, D06).
6. One hint number everywhere (D04).
7. Protect the board: undo or confirm on Restart, and make the dock buttons read as buttons (C07, D10).
8. One reward moment for chest, quest and achievement claims, with the chest openable where it is announced (D07, C16).
9. Fix the Shop preview arrow (one line) and the chest's screen-reader click (D12, D08).
10. Redraw the design with 40,000 levels and rim flowers, then add the missing states: Daily win, streak repair, hint offer, low-star win, garden album (C17, C30).
11. Ajay's product choice: calm Home to one hero, and decide the Daily board size (C08, C09, D11).
12. Re-capture store screenshots from the final build and check the live listing (C18).

######## INVESTIGATOR: flows
SUMMARY: I traced the testers' build (1.0.5, f9e59dd) from the code. Nothing was run on a device, so visual and overlap points are inferences; the PDF pages would not render, so I read its extracted text. The path to the first win is short and mostly matches F1, and the board-to-board loop is one tap. The worst break is the daily streak: after a missed day, the prominent "Play today" button resets the streak beside a line that says "Play it now to keep your streak", and Restart or Retry during a repair run silently drops the repair. Daily reminders are a dead control in this offline build: Settings shows a reminder time, but scheduling is an empty function and the permission sheet can never appear. The economy and counters are farmable, because every replay pays coins again and counts as a new level cleared, and all paid styles can be bought very early. For a calm 70-year-old the main risks are one-tap Restart with no confirm, a second Hint tap spending another hint and star, toasts landing over the Next button, and an ad promise in the offline hint sheet. The production branch ce14fee also still has the Shop open crash that 10 Dec fixed, and it lacks analytics for durations, quit point, restart and first-session timing. The highest-value order is: fix streak repair, settle reminders, stop replay rewards, remove dead offers and toast overlap, protect Restart and Hint, then give day 0 and later weeks a visible reason to return.

[F01] P0 (both, high) Daily Bloom / streak repair (F5): After one missed day without a shield, the Home Daily card says 'You missed yesterday. Play it now to keep your streak.' but its button plays TODAY. Clearing today advances with gap 2 and no shield, so the streak resets to 1 and the repair is gone. The Calendar's primary button does the same. The only repair route is tapping the dashed past-day cell, which nothing points to (and on the 1st of a month it is in the previous month).
   EVIDENCE: vc7 ui/home/HomeCards.kt:364 (repair line) and :394 (vm.startDaily()); ui/hubs/CalendarScreen.kt:236,392,397,418; data/StreakRules.kt advance() else branch; same lines on origin/feat/v1.1 HomeCards.kt:363,393
   DO: When the state is REPAIRABLE, make the only primary button on both Home and Calendar 'Repair streak' (startDaily(yesterday, repair=true)). Either offer today's board only after the repair, or confirm before today's run that it ends the old streak.

[F02] P0 (build_fix, high) Daily Bloom / restart, retry, resume during repair: Restart (dock), 'Retry the board' (fail sheet) and Replay during a repair run call startDaily(dailyDate) with repair=false. The board then clears as an ordinary archive day: no repair, no message. A process death also discards the repair run.
   EVIDENCE: vc7 ui/GameViewModel.kt:678-699 replay()/restart(), startDaily() sets dailyRepairRun = repair; restoreSavedRun() drops a DAILY run whose dateSeed is not today
   DO: Carry dailyRepairRun through replay/restart and store it in the saved run.

[F03] P0 (build_fix, high) Reminders (F9) / Settings: The reminder feature is a dead control in the testers' build. reschedule() does nothing, hasSystemPermission() always returns true and the manifest has no notification permission. Settings still shows 'Daily reminders' with a time (for example 7:00 pm) and a time picker, and nothing will ever arrive. The permission sheet and Home notification card can never appear.
   EVIDENCE: vc7 engagement/ReviewAndNotif.kt:200 and :272 (= Unit); AndroidManifest.xml (VIBRATE only); ui/screens/SettingsScreen.kt:317-327; NotifAskRules returns false when hasPermission is true
   DO: Ship local reminders (they need no network) in the next build, or hide the Reminders section until then. Testers cannot validate any return loop without it.

[F04] P0 (build_fix, high) Production build 1.1.0 / Shop: The future production branch still has the Shop carousel as LazyRow with IntrinsicSize.Max, the construct fixed on 10 Dec as a crash on opening the Shop. The branch also lacks the other 10 Dec work (40,000 levels, rim garden, first-time guide changes, real voice).
   EVIDENCE: git show origin/feat/v1.1-engagement-upgrade:app/src/main/java/com/aweagle/arrowbloom/ui/hubs/ShopScreen.kt:270-271; vc7 ui/hubs/ShopScreen.kt:209-216 (comment naming the crash); git log origin/feat..f9e59dd; Gardens.kt CAMPAIGN_LEVELS = 2000 on the branch
   DO: Merge the five 10 Dec commits into the production branch before any 1.1.0 build, then open the Shop on a device.

[F05] P1 (build_fix, high) Economy and progress / replay: Every replay pays full coins again and increments levelsCleared, perfect clears and the clear quests. Level 1 is five unfailable arrows worth about 47 coins per run. levelsCleared also drives the reveal, so replaying Level 1 three times unlocks Daily, chest and ad offers, and inflates 'Clear 10/50/200 levels' and the Home stats. Replaying a finished Daily pays again too.
   EVIDENCE: vc7 ui/GameViewModel.kt:940 (levelsCleared += 1, coinsForClear with no first-clear check); ui/home/HomeReveal.kt of(); Celebration.kt Replay action; CalendarScreen.kt:392 'Done' pill restarts today's board
   DO: Count a level and pay full coins on first clear only; on replay pay only for a star improvement or a token amount.

[F06] P1 (build_fix, medium) Toasts over the celebration (F4) and game: Quest toasts fire at the moment of the win ('Quest done: Clear 3 levels'). The game-screen toast sits 98 dp above the nav inset, while the Next level pill spans about 86-142 dp, so the toast covers the main button for 2.2 s. Several quests finishing together replace each other.
   EVIDENCE: vc7 ui/nav/NavRules.kt toastOffsetFor(GAME)=18+64+16; overlays/Celebration.kt (bottom padding 28 dp, 46 dp row, 12 dp gap, pill); GameViewModel.bumpQuestProgress called from finishBoard
   DO: Hold quest toasts while a celebration is up and show a 'Quest done' row inside it, or anchor toasts at the top there. Check on a device.

[F07] P1 (both, high) Out of hints sheet (F11): In the offline build the sheet says 'Watch a short video for +2 Hints, or unlock one with Coins' but no video button exists. With under 80 coins the only choice is a disabled button and 'Not now'.
   EVIDENCE: vc7 res/values/strings.xml:129; ui/overlays/HintOffer.kt (ad pill gated by BuildConfig.ADS_ENABLED=false; coin pill enabled only if coins >= 80)
   DO: Use body text that matches what is offered. When nothing is affordable, show how to get a hint (lucky chest timer, next chest) or give one free.

[F08] P1 (both, high) Fail sheet (F3): A new player has 100 coins and a revive costs 150, and the ad revive is absent offline. The first fail therefore shows 'Keep your progress with a revive', a greyed 'Need 150 coins' and 'Revives left on this board: 3', an offer that cannot be taken.
   EVIDENCE: vc7 data/Prefs.kt:104-106 (default 100); data/Economy.kt REVIVE_COIN_COST=150; ui/overlays/FailSheet.kt (keep-progress line shown whenever the revive row shows)
   DO: Make the first revive on a board free or affordable, or drop the revive block and lead with a large 'Try again' when neither option is available.

[F09] P1 (both, high) Game screen / Restart: Restart is a one-tap icon next to Grid with no confirm or undo. It wipes a board that can hold dozens of arrows. It also resets hearts and the 3 board hints.
   EVIDENCE: vc7 ui/game/GameDock.kt:~95-101; GameViewModel.restart() -> replay() -> startLevel
   DO: After the first escape, ask 'Start this board again?' with the calm option as default, or offer a short Undo.

[F10] P1 (build_fix, high) Hints: Tapping Hint while a hint is already glowing spends another hint for the same arrow and costs another star. A double tap by an older player loses two.
   EVIDENCE: vc7 ui/GameViewModel.kt:1190 hint() has no hintArrowId guard; GameEngine.useHint() increments hintsUsed every call
   DO: Ignore Hint (or re-pulse the glow at no cost) while hintArrowId points to an active arrow.

[F11] P1 (build_fix, high) Resume / single save slot: There is one saved run. Starting the Daily, or another level from Gardens, overwrites a half-finished board without warning, and 'Continue Level N' disappears.
   EVIDENCE: vc7 ui/GameViewModel.kt:2060 saveRun() writes one prefs.savedRun; launchBoard replaces engine and calls saveRun
   DO: Keep separate level and Daily slots.

[F12] P1 (design_change, medium) Day 0 to day 2: Nothing on day 0 says why to come back: day-0 Home has hero board, Play and '40,000 levels'. After the first win the main button goes straight to Level 2, so tabs, Daily and streak stay unseen unless the player presses Home. The celebration never mentions Daily Bloom or tomorrow.
   EVIDENCE: vc7 ui/home/DayZeroHome.kt; ui/home/HomeReveal.kt; ui/overlays/Celebration.kt footer (next label 'Level 2')
   DO: At the Level 3 celebration add one card, 'Daily Bloom is open: start your streak', with Play today as an equal choice to Next. Show a 'tomorrow' line at the end of a session.

[F13] P1 (design_change, medium) Shop / long-term economy (F8): Five paid styles total 2,950 coins and are the only lasting sink (billing and coin ads are hidden offline). One garden's chests give 1,040, the lucky chest 60 an hour, three quests about 350 a day and achievements more, so an engaged player owns everything within days, sooner with replays.
   EVIDENCE: vc7 cosmetics/ArrowStyles.kt (250/400/550/750/1000); data/Economy.kt; engagement/Quests.kt; monetize/LuckyChestTimer default 1 h
   DO: Add a collection that grows for months (flower types, board backgrounds, a garden you plant from your flowers) unlocked by stars and streaks.

[F14] P1 (design_change, high) Levels 20, 100, 1000: No new mechanic ever appears. Board shapes start at level 5 and repeat every fifth level (4 shapes to 100, 7 after); 12 garden names and 12 palettes repeat every 240 levels; praise and celebration are identical. After Gardens, the only changes are bigger, denser boards.
   EVIDENCE: vc7 engine/Gardens.kt shapeFor() and ROTATING_GARDEN_NAMES; ui/theme/Color.kt Palettes.ALL (12)
   DO: Plan a visible new thing every 20-40 levels for the first 500 (new arrow shape, new flower, a gentle mechanic, a relaxed large 'mural' board) and name it on the garden-complete screen.

[F15] P1 (design_change, medium) All-ages test / difficulty: Boards grow to 10-12 columns (up to 14 when shaped) by level 81-100 and 11-14 after, with 3 hearts and no relaxed option. On a 360 dp phone that is roughly 25-30 dp per cell, under the 48 dp target without zooming. My opinion: a 70-year-old stops feeling capable here.
   EVIDENCE: vc7 engine/Gardens.kt CORE_EARLY, configFor() (cols+2 for shapes, cap 15), buildExtendedGarden()
   DO: Add a comfort 'Relaxed' option (auto-zoom, more hearts) or breather boards, and check levels 100 and 1000 on a small phone.

[F21] P1 (build_fix, high) Production analytics (first session): level_start has only the level; level_complete and level_failed carry no duration, hints or cleared count; game_over is sent only on wins; there is no event for leaving a board, restart, per-level first move, hint sheet shown or declined, or the Play Level 1 button; celebration_action has no level or kind. A quit point in session one cannot be measured. Level 1 first move is covered only by first_escape without a time.
   EVIDENCE: origin/feat/v1.1 ui/GameViewModel.kt (level_start/level_failed/level_complete/game_over calls); vc7 GameViewModel.goHomeToTab/restart/dismissHintOfferDialog log nothing; logCelebrationAction params
   DO: Add level_quit (cleared, total, ms, via), duration_ms and mistakes and hints on level end, game_over on loss, restart, first_move_ms, and level and kind on celebration and fail events.

[F22] P1 (fact, high) Production vs testers' build: Once SDKs are in, flows change: a consent form can appear on first launch over day 0 (F1 wants no prompts); ad buttons appear on the hint sheet, fail sheet, celebration, chest, quests, calendar and Shop; billing adds support rows and Restore; reminders and the permission sheet become real; in-app review can follow a 5-star clear. Testers have exercised none of these.
   EVIDENCE: origin/feat/v1.1 app/build.gradle.kts:39-41; monetize/AdMobAdHost.kt start() loadAndShowConsentFormIfRequired; AndroidManifest.xml POST_NOTIFICATIONS; ReviewAndNotif.kt reschedule with AlarmManager
   DO: Run one device pass of every flow on the SDK build with test ads, including a first launch from an EEA test geography, before production.

[F16] P2 (design_change, high) Star chests: The celebration can say 'chest ready' but has no way to open it; the player goes Home, taps the chest strip, then taps the chest in Gardens. The 15-star chest after the first few levels is easy to miss.
   EVIDENCE: vc7 ui/overlays/Celebration.kt chest row (no click); ui/home/GardenCard.kt strip -> selectTab(GARDENS); ui/hubs/GardensScreen.kt claim
   DO: Open the chest in the celebration with one tap, or auto-claim it with a short moment.

[F17] P2 (build_fix, high) Celebration / Next: Replaying an old level from Gardens and pressing Next goes to the following old level, not the player's current level. System Back on a celebration also starts the next level.
   EVIDENCE: vc7 ui/GameViewModel.kt:678 nextLevel() = startLevel(e.levelNumber + 1); Celebration.kt BackHandler
   DO: After a replay, label the button 'Level <current>' and go there; make Back go Home.

[F18] P2 (build_fix, medium) Celebration timing: Buttons are clickable while still fully transparent for about 1.4 s, so fast tapping near the bottom can hit an unseen Next, Replay or Home. The spec asks for buttons that work from the first frame but assumes they become readable quickly.
   EVIDENCE: vc7 ui/overlays/Celebration.kt buttonsStartMs and .alpha(buttonsAlpha) with enabled = interactive
   DO: Enable the buttons when their fade starts, or show Next at once.

[F19] P2 (design_change, high) Calendar past days: 'Unlock for 100 coins' spends a new player's whole starting balance in one tap with no confirm, and restarting that board calls startDaily again without charging, while leaving it loses the purchase.
   EVIDENCE: vc7 ui/GameViewModel.kt playArchivedDailyWithCoins(); ui/hubs/CalendarScreen.kt:423
   DO: Confirm the spend and remember unlocked days.

[F20] P2 (build_fix, high) Copy and Gardens: Every 12th garden is named after 'Infinite', although Infinite Bloom is the endless mode after level 40,000; Gardens also offers to expand about 2,000 locked rows. Reward toasts read '+1 Hints' and are title-cased ('Claimed +60 Coins & +1 Hints!').
   EVIDENCE: vc7 engine/Gardens.kt ROTATING_GARDEN_NAMES includes garden_infinite; ui/hubs/GardenRows.kt moreLocked; res/values/strings.xml:127,139
   DO: Drop the endless name from the rotation, show only the next few locked gardens, use plurals.

[F23] P2 (fact, high) Design vs code differences: Code adds what the design lacks: difficulty word on Hard boards, hearts and hint coach tips with a hand pointer, 17 achievements (design says 14), 40,000 levels. Missing in this offline build: reminders, permission ask, in-app review, win-back message. The return gift, mercy hint, streak repair card and Claim all are present.
   EVIDENCE: vc7 ui/game/GameTopBar.kt hardSuffix; ui/home/CoachRules.kt; achievement/Achievements.kt; ReviewAndNotif.kt:89-91
   DO: -

OPEN: Device check needed: does the win-time quest toast really cover the Next pill, and do the celebration and hub layouts match the 16 approved PNGs? (I did not compare screens.) || Should reminders ship in the offline testers' build (local alarms only), or should the control be hidden until 1.1.0? || Should a replayed level pay anything at all? || Is Restart meant to refill the 3 free hints? || Will the production build show the consent form before the first tap, or should it wait until after Level 1 (ads do not start before Level 3 anyway)?

######## INVESTIGATOR: pacing
SUMMARY: Pacing audit of 1.0.5 (ArrowBloom-vc7). I compiled the real engine files in scratch and generated the actual boards, so the numbers are measured, not estimated. Level 1 (5 arrows, all free) cannot be failed and the start is kind in size, but level 2 is a sharp jump: only 2 of 8 arrows are free, against 5 of 8 on level 3. The biggest problem is flatness: arrow count stops at about 25 around level 81 and stays 17-28 through level 40,000, while grids grow to 15x20 and lines just get longer (small cells, not harder thinking). The designed season "breather" cannot be felt (31% free and depth 7.5, against 25% and 7.9 at the peak), and nothing new appears after the 7 outline shapes are all in use just after level 100. Stars reward accuracy only, but chain praise does not: the 3-lines-per-board cap means a slow, careful player never hears Awesome or Unstoppable. All fixes fit the existing mechanics. Levels 1-2000 are pinned by a golden test, so retuning them is cheapest now, before production, and needs Ajay's decision. Scratch outputs are results.txt and experiments.txt in scratch/pacing/. I did not use a device, and the 6 Dec design PDF could not be rendered here.

[PAC-01] P1 (both, high) Level curve, L81-40,000 (core loop): Difficulty and length plateau. Average arrows: 14 (L1-20), 25 (L81-100), 25 (L981-1000), 24 (L39981-40000). Solve depth moves only from 6.4 to 8.5. Growth goes into grid size (12 to 15 columns) and line length (max 8 to 18), so late boards are longer lines to trace, not more decisions. L40000 has 20 arrows, fewer than L81-100 average. An engaged player will feel sameness from about level 80 (the 'feel' part is my opinion; the numbers are measured).
   EVIDENCE: app/src/main/java/com/aweagle/arrowbloom/engine/Gardens.kt:95-107 and 149-158; scratch ab/pacing/results.txt and experiments.txt
   DO: From L81 hold cols at 11-12 and make boards harder through more, shorter lines. Measured on 100 seeds: 11x15, len 2-5, fill .93, attempts 8, bias .9 gives 42 arrows, depth 9.1, 24% free; 15x20, len 4-18 (today's late style) gives 30, 8.8, 23%. For everyday levels use len 3-8 (28 arrows, depth 8.6) and keep len 2-5 for milestone boards. No new mechanic. It changes existing boards, so update the GardensTest golden hash and discard saved runs.

[PAC-02] P1 (build_fix, high) Onboarding, L2 (first possible heart loss): L2 is a spike straight after the free L1. It has 8 arrows with only 2 free (25%) and depth 4, so a blind first tap loses a heart 75% of the time. L3 is then much easier (5 of 8 free, depth 2) and L4 hard again (3 of 10). L1 itself is unfailable (5 of 5 free), which meets 'a win before the first level'.
   EVIDENCE: scratch ab/pacing/results.txt (L1-L4); Gardens.kt:81 (Meadow parameters), 204-207 (L1 special case only)
   DO: Add explicit configs for L2 and L3 next to the L1 case. L2: 5x6, len 2-3, maxArrows 6, inwardBias 0, attempts 1 (measured over 100 seeds: 79% free, depth 1.9). L3: 5x7, len 2-3, maxArrows 8, bias 0.3 (63% free, depth 2.6). L4 stays as the first thinking board. Add a test that pins L2 free share at 60% or more.

[PAC-03] P1 (both, high) Rhythm and variety, seasons L2001+ and gardens generally: The season breather is not perceptible. L2001-2020 (breather) averages 26 arrows, 31% free, depth 7.5. L2181-2200 (peak) averages 26, 25%, 7.9. L2201-2220 averages 26, 29%, 7.4. L2001 has 28 arrows, more than the peak boards L2190 (17) and L2200 (24). Inside any garden there is no relax or milestone level: every board is the same recipe on a slow ramp.
   EVIDENCE: Gardens.kt:137-160; GardensTest 'seasons_easeInThenClimb_withinShippedRanges' checks lengths and cols only; scratch results.txt block averages
   DO: Give each 10 levels a rhythm in configFor: positions 1 and 6 relax (8x11, len 2-4, fill .75, attempts 1, bias .3: measured 23 arrows, 45% free, depth 4.5); positions 2-4 and 7-9 standard; position 5 shape board; position 10 or 20 'big bloom' (12x16, len 2-5, fill .95, attempts 12, bias .92: 48 arrows, depth 9.9, offered as a proud moment, no extra penalty). Season breather gardens use the relax recipe for the whole garden. Add a test on measured depth and free share, not on parameters.

[PAC-04] P1 (both, high) Praise during play (chain lines): Higher praise effectively rewards speed, against principle 2. Tiers are chain 3, 5, 8, 12, 16 but only 3 lines play per board. A player tapping more than 2.5 s apart uses them on Nice, Great, Excellent and never hears Awesome or Unstoppable, and hears nothing for the rest of a 25-arrow board. A fast tapper replaces pending tiers with newer ones and reaches Awesome or Unstoppable. I derived this from the code; I did not run it on a device.
   EVIDENCE: app/src/main/java/com/aweagle/arrowbloom/engagement/PraiseDirector.kt:74, 84, 140, 162-164; specs-1.1.0/S2-sound-and-voice.md:110
   DO: Set MAX_CHAIN_LINES to 5 (one per tier, keeping the 2.5 s gap), or move tiers to share of board cleared without a mistake (about 25/50/75%). Add a unit test that a player at 4 s per tap reaches the top tier on a 16+ chain.

[PAC-05] P1 (both, medium) Game board size, L60+ (readability for older players): Grids reach 12x16 at L60, 14x19 at L100 and 15x20 from L1000. On a 360 dp wide phone, 15 columns is about 22 dp per cell (my arithmetic with about 16 dp margins), so difficulty arrives partly as eye and finger strain. The code comment says the 15-column cap is for comfortable thumb taps.
   EVIDENCE: Gardens.kt:212-214; scratch results.txt grid column
   DO: Cap phone boards at 12 columns (about 27 dp) and allow 14-15 only on wide screens or big bloom levels with zoom. Pair this with PAC-01 so difficulty comes from order, not size. The device agent should confirm the real cell size.

[PAC-06] P2 (design_change, high) Variety across the whole game: The only variation is the outline shape on every 5th level (4 shapes up to L100, 7 after), colour and garden name. There is no new arrow type, obstacle, goal, boss or relax level. The Daily Bloom uses one fixed recipe (16-23 arrows, depth 4-7 in a 10-day sample), easier than the campaign after about L40; only its shape rotates.
   EVIDENCE: Gardens.kt:54-63, 193-200; PuzzleGenerator.kt:53-68; scratch results.txt 'daily' line
   DO: First ship the rhythm in PAC-03 and vary the Daily by weekday (Monday gentle, Saturday big) using existing parameters. Later, as NEW mechanics for Ajay to decide: a 'bloom order' goal (clear a marked arrow first) or locked arrows.

[PAC-07] P2 (build_fix, high) Shape on 5th levels, L41-80 sawtooth: Arrow count falls as line length grows: L40 has 26, L43 14, L45 13, L50 16, L51 21. The player gets bigger grids with fewer arrows, and the 'milestone' shape boards at 45 and 50 are among the smallest in their range.
   EVIDENCE: scratch results.txt L40-L51; Gardens.kt:83 (Lagoon, minLength 3, maxLength 6 to 8)
   DO: For L41-80 cap maxLength at 6 and minLength at 2-3, so shape boards carry at least 22 arrows.

[PAC-08] P2 (build_fix, high) Difficulty word in the game top bar: The top bar adds the difficulty word for Hard and above. 1,499 of levels 1-2000 are HARD and 85 EXPERT, so after about L60 'Hard' shows almost always and stops meaning anything; it can also discourage an older player.
   EVIDENCE: ui/game/GameTopBar.kt:75-76; PuzzleGenerator.kt:271-280; scratch results.txt DIFF histogram
   DO: Label only the milestone boards from PAC-03 (for example 'Big bloom'), or grade relative to the level band.

[PAC-09] P2 (both, high) Hint rules: The 'Free' mercy hint (after 2 fails on a board) still costs a star, because useHint always counts. Also, every board gives 3 hints plus a starting bank of 2, so on a 25-arrow board the hint offer (ad or coins) appears only on the 6th hint, which leaves very little rewarded-ad demand from hints.
   EVIDENCE: ui/GameViewModel.kt:248, 1190-1230, 1249-1283; engine/GameEngine.kt:123-128; data/Prefs.kt:110; res/values/strings.xml:332-333
   DO: Do not count the mercy hint against stars. Ajay to decide whether to lower free hints per board to 1-2; keep the first 20 levels generous.

[PAC-10] P2 (fact, high) Stars: Stars are accuracy-only and never time-based, which is correct: 5 minus blocked taps minus hints, minimum 1. With unlimited free restart and no hidden information, a careful player can get 5 stars on any board, so 5 stars marks patience more than difficulty. After a revive a clear scores at most 2 stars.
   EVIDENCE: engine/Scoring.kt:24-29; ui/GameViewModel.kt restart()/replay() near line 690
   DO: Keep. Put the sense of challenge into milestone boards, not into stricter star rules.

OPEN: Levels 1-2000 are pinned by a golden test so existing players keep their boards. With only 12 testers and production not live, does Ajay approve retuning them now? || Should late levels get harder at all, or stay at a calm plateau with a clearer relax/milestone rhythm? My recommendation is the rhythm, with only a small rise. || Hint generosity (3 per board plus bank) affects both calm feel and rewarded-ad revenue: keep or reduce after level 20? || Does the 1.1.0 branch carry the same generator and praise files? I audited only the 1.0.5 worktree.

######## INVESTIGATOR: benchmark
SUMMARY: For this genre, world class mainly means exact tapping on dense boards, quick early boards with no difficulty cliff, a win that never slows the player down, a forgiving daily and monthly ritual, visible variety and no ad pressure; most of the approved design already covers the basics. The biggest gaps I see are protection against wrong-arrow taps, scaling the celebration to the achievement, a monthly reward on the calendar, new board mechanics over time, stronger text scaling and the analytics to measure any of it. Genre-specific evidence is weak: one vendor's single-person playtest plus store reviews. The strongest quantitative evidence comes from outside the genre (Duolingo experiments, Rovio data on 95,266 players). Retention planning figures: GameAnalytics puzzle medians for 2024 are about D1 20%, D7 4.5%, D28 1.2% (all markets); AppsFlyer paid cohorts for US Android puzzle in Q3 2026, seen only through a secondary page, show D1 29.2% and D7 11.1%; I found no reliable Tier-1 D30. Notification timing in the built app (ask only after a first Daily clear, at most 3 asks, 7 days apart) already follows Android guidance, and pinch zoom, a path sightline, a mercy hint and reduce motion exist in code. Nothing was run on a device, and web pages were read through a summarising fetch tool, so check any single number before quoting it publicly.

[BM-01] P1 (both, medium) Game board (F2) - tap accuracy: Wrong-arrow taps on dense boards are the clearest genre-specific usability complaint, and here each one can cost a heart. Easybrain's listing reviews report shaky-hand and wrong-piece taps and the developer says it is considering long-press or double-tap; an Arrows review says small screens make zooming and tapping hard; a one-person playtest saw the same. The built app picks the nearest arrow within 0.62 of a cell, with pinch zoom, and I saw no ambiguity guard in that function.
   EVIDENCE: https://apps.apple.com/us/app/arrow-puzzle-tap-arrows-away/id6755482314 (Apple App Store, Easybrain, read 26 Dec 2026); https://apps.apple.com/us/app/arrows-puzzle-escape/id6748397500 (Lessmore, read 26 Dec 2026); https://emhance.ai/blog/arrow-puzzle-genre-breakdown (Emhance, 23 Sep 2026); app/src/main/java/com/aweagle/arrowbloom/ui/board/BoardGeometry.kt:183-203
   DO: Spec a forgiving tap: when two arrows are within a small margin of the finger, or the nearest is blocked and a free one is almost as close, take no heart and highlight both (or magnify) for a second tap. Add a comfort setting 'Careful tap' (hold shows the path, release sends, slide away cancels). Count near-tie blocked taps in analytics.

[BM-02] P1 (both, medium) Level pacing (F1, F6): Leaders keep early boards very short (Arrows: median about 18 s, 19 levels in 15 minutes; first hard board about level 5-6) and are punished for spikes (a level 10 jump caused repeated life losses). Rovio data shows that players who quit without finishing a level do so more on harder levels. Here level 21 steps up fill (0.55-0.75 to 0.74-0.82) and grid at the start of garden 2; whether players feel a cliff is not verified.
   EVIDENCE: https://emhance.ai/blog/arrow-puzzle-genre-breakdown (Emhance, 23 Sep 2026, single playtester); https://arxiv.org/pdf/2008.12937 (Roohi et al., Aalto/Rovio, CHI PLAY 2020: 95,266 players, 168 levels, r=-0.586 for churn without completing); app/src/main/java/com/aweagle/arrowbloom/engine/Gardens.kt:81-82
   DO: Generate a difficulty curve report for levels 1-100 (arrows, free-at-start, depth per level). Target: levels 1-5 under 20 s, a first gently marked hard board around 8-10, an easy breather after every hard one and at each garden start. The breather rule is practitioner habit and my opinion, not proven by a controlled study.

[BM-03] P1 (design_change, low) Win celebration and Next (F4): The approved design uses a full-screen celebration for every clear. In the playtest, two arrow leaders lost engagement right after the success animation on an easy level while a third gained. Duolingo measured +1.7% 7-day retention from a streak-milestone animation, which supports special celebration for special moments, not equal weight on every board.
   EVIDENCE: https://emhance.ai/blog/arrow-puzzle-genre-breakdown (Emhance, 23 Sep 2026); https://blog.duolingo.com/how-duolingo-streak-builds-habit (Duolingo, 31 Jan 2022); ui-ux-2026-12/ArrowBloom-Flows-Sound-UIUX-2026-12-06.pdf p.10
   DO: Two tiers. Ordinary clear: bloom cascade, then a compact result with Next usable within about 1 s and a tap anywhere finishing the animation. Full-screen moment: first win, 5 stars, new best, chest, garden complete, streak milestone. A/B test it once analytics exist. The 1 s target is my opinion.

[BM-04] P1 (design_change, medium) Daily Bloom calendar (F5) - weeks-long pull: Both arrow leaders add a monthly layer on top of the daily puzzle (Arrows: December daily-puzzle trophy event; Arrow Puzzle: daily and monthly challenges with trophies). The calendar in the build has month browsing and repair; I found no monthly reward or badge in the code search, although the earlier plan listed monthly badges.
   EVIDENCE: https://apps.apple.com/us/app/arrows-puzzle-escape/id6748397500 and https://apps.apple.com/us/app/arrow-puzzle-tap-arrows-away/id6755482314 (read 26 Dec 2026); app/src/main/java/com/aweagle/arrowbloom/ui/hubs/CalendarScreen.kt:98-131; 06-V1.1-WORLD-CLASS-ENGAGEMENT-PLAN.md (Wave 1 item 3)
   DO: Add a monthly bouquet: each Daily Bloom adds an original flower, milestones at 10, 20 and all days give a keepsake in a permanent collection, missed days can be replayed free. No paid repair and no countdown. That it retains players is an inference from leader practice; no causal data found.

[BM-05] P1 (practice, medium) Streaks and forgiveness (F5, F9): The best measured evidence for daily rituals is that forgiveness helps: Duolingo reports that separating streak from daily goal raised day-14 retention 3.3%, and that two equipped freezes raised daily active learners 0.38%. The approved design already has shields and repair; this is a learning app, not a puzzle game.
   EVIDENCE: https://blog.duolingo.com/improving-the-streak (Duolingo, seen as search excerpt); https://blog.duolingo.com/how-duolingo-streak-builds-habit (Duolingo, 31 Jan 2022)
   DO: Keep the streak at one Daily clear, keep shields free and earned, show the shield being used, and give small celebrations at 3, 7, 14 and 30 days. Verify on device that all of this works in the built app.

[BM-06] P1 (design_change, medium) Level variety (F6): Sameness is a repeated complaint in this genre (about a dozen puzzle shapes, copy-pasted level design). The game offers 40,000 generated levels, garden tints and a shaped board every 5th level, but the flows I read introduce no new rule or board element over months. That is a risk of feeling endless rather than rich.
   EVIDENCE: https://apps.apple.com/us/app/arrows-puzzle-escape/id6748397500 (review patterns, read 26 Dec 2026); https://emhance.ai/blog/arrow-puzzle-genre-breakdown (23 Sep 2026); ui-ux-2026-12/ArrowBloom-Flows-Sound-UIUX-2026-12-06.pdf F6, p.11
   DO: Plan one original element every one or two gardens (for example a bud that opens after a neighbour leaves, or a paired arrow), each introduced on an unfailable board and provably solvable in the generator. Show the next one on the Gardens map. Check originality against competitors before building.

[BM-07] P1 (both, medium) Comfort and accessibility (F10): For a 70-year-old, the house floor of 12 dp text is low. Xbox guidance asks that text scale to 200% without losing content or function. A leader that moved to black arrows on white drew a visibility complaint and could not offer a second theme. Seniors research notes that enlarged system fonts often break layouts.
   EVIDENCE: https://learn.microsoft.com/en-gb/gaming/accessibility/xbox-accessibility-guidelines/101 (Microsoft, archive page updated 2 Dec 2026); https://apps.apple.com/us/app/arrow-puzzle-tap-arrows-away/id6755482314; https://arxiv.org/html/2504.12690v1 (arXiv 2025, search excerpt)
   DO: Test every screen at Android font scale 1.3, 1.5 and 2.0 plus Larger text; keep body text at 14-16 sp and use 12 only for captions; add a high-contrast board option (thicker, darker lines). Offering a dark board later is my opinion.

[BM-09] P1 (practice, high) Money (F11), 1.1.0: Ads dominate genre complaints (ads after every level, ads that persist after paying, an ad that jumped to a store page). Google requires rewarded ads to be opted into, skippable and to state the action and reward before each showing. A vendor claim puts ads at about 70% of negative puzzle reviews but gives no method.
   EVIDENCE: https://support.google.com/admob/answer/7313578 (Google AdMob policy, search excerpt); https://apps.apple.com/us/app/arrows-puzzle-escape/id6748397500; https://www.globalgamesforum.com/allarticles/burny-games-katerina-malairan-ad-pressure-effect-user-experience (1 Jul 2025, unsourced figure)
   DO: Keep rewarded-only, no banner or interstitial on board or win screens, reward written on each button, offer the hint ad only when the player stalls or asks, and always keep a free path (Retry).

[BM-10] P1 (data_gap, medium) Measurement (all flows), 1.1.0: The testers' build sends no usage data, so none of these practices can be judged. Planning anchors: puzzle medians D1 about 20%, D7 about 4.5%, D28 about 1.2%, session about 5.6 min, 4.6-4.9 sessions a day (2024, all markets); paid US Android puzzle D1 29.2%, D7 11.1% (Q3 2026).
   EVIDENCE: https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks (GameAnalytics, 2025, 2024 data); https://futigo.io/insights/mobile-game-retention-benchmarks-2026 (updated 15 Nov 2026, quoting AppsFlyer 5 Nov 2026)
   DO: Before judging design, instrument time to first tap, levels 1-20 funnel, seconds per level, blocked and near-tie taps, quit after fail, celebration-to-next time and Daily return. Set own targets from the first cohort; do not promise a D30.

[BM-08] P2 (design_change, low) Calm play (F3, F10): Opinion: a relaxing game that markets calm could offer an optional mode where a blocked tap costs no heart. Lives are the genre norm and reviewers accept them, but they are where ads and paid refills attach (Arrows sells global-life refills), and relaxation is a top reason older adults play.
   EVIDENCE: https://apps.apple.com/us/app/arrows-puzzle-escape/id6748397500 (in-app purchases); ui-ux-2026-12/ArrowBloom-Flows-Sound-UIUX-2026-12-06.pdf p.3 (AARP 2023: relax 79%)
   DO: Owner decision: a 'Relaxed hearts' toggle in Comfort settings; stars still reflect mistakes, so mastery is kept.

[BM-11] P2 (build_fix, high) Haptics (F2): Android guidance says to avoid one-shot vibrations for touch feedback and to prefer predefined effects or primitives, because one-shots can feel buzzy. Press and clear use predefined effects, but the most frequent event, an escaping arrow, uses createOneShot of 16-40 ms at default amplitude.
   EVIDENCE: https://developer.android.com/develop/ui/views/haptics/haptics-principles (Google, read 26 Dec 2026); app/src/main/java/com/aweagle/arrowbloom/audio/Feedback.kt:73-81; audio/HapticRules.kt:49
   DO: Use EFFECT_TICK or a composition primitive with rising scale for the chain, falling back to EFFECT_CLICK; test on a low-end phone.

[BM-12] P2 (build_fix, medium) Tablets and foldables: Google's game large-screen tiers require state and touch alignment across fold, rotation and resize; games failing Tier 3 may rank only for direct searches, and foldable listing screenshots and a Tier 3 date fall in 2027 (sources differ on the exact month). The manifest also declares no android:appCategory="game".
   EVIDENCE: https://developer.android.com/games/large-screen/build-large-screen-games (Google, read 26 Dec 2026); https://developer.android.com/blog/posts/elevating-game-quality-foldables-large-screens-google-play; app/src/main/AndroidManifest.xml:7-17
   DO: Add appCategory game, test mid-board fold, rotate and split-screen for lost state, and keep the two-pane tablet layout from the design. Confirm dates in Play Console.

OPEN: Does the owner want an optional no-heart relaxed mode, or are 3 hearts fixed? || Is a new board element per garden or two in scope for 1.1.x, given the generator must prove each solvable? || Should the full-screen celebration be kept for every clear (approved direction A) or only for milestones? || Device check needed: seconds per level for levels 1-20, the step at level 21, wrong-arrow taps on the densest boards, and layouts at font scale 1.5 and 2.0. || No reliable Tier-1 Android puzzle D30, arrow-genre retention data or causal evidence for journey maps and collections was found.

######## VERIFIER for flows+pacing+benchmark
SUMMARY: I checked the findings by reading the vc7 code and the 1.1.0 branch with git, confirming the pacing scratch engine matches the app's engine (only string references differ), re-deriving several level rows from the generator, and opening most of the web sources. Nothing ran on a device and I did not regenerate the boards, so overlap, cell size and feel are still unproven. The 6 Dec PDF was not re-read. Pacing numbers hold. The code claims mostly hold. The streak problem is worse than reported: after a restart during a repair, the repair can be lost for good while Home still says to play it.

Main corrections:
- F08: the unaffordable first revive exists only on level 2 (147 coins against 150) or after spending, so it is P2.
- BM-01: press-and-hold path preview with slide-off cancel already exists. Only an ambiguity guard is missing.
- BM-02: the level 21 cliff is not supported by the measured boards. The real spike is level 2.
- F21: the quit level can be read from level_start and level_complete. Time and arrows cleared cannot.

Already in the game: press preview with slide-off cancel, pinch zoom, mercy hint, accuracy-only stars, accuracy-based chain count, Reduce motion, Larger text, streak shield and repair, rewarded-only offers (switched off offline), and local reminder code with a permission ask (1.1.0 only).

Missing: a safe repair path, a level rhythm, new mechanics, a monthly reward, an ambiguity guard, a relaxed comfort option, a day-0 reason to return and duration analytics.

<F01> confirmed: 
   EVIDENCE: HomeCards.kt:364/394 (repair line, button calls startDaily()); CalendarScreen.kt:397 (Play today calls startDaily(today)), repair pill at :413 appears only after selecting the cell; StreakRules.advance gap 2 with no shield returns streak 1; GameViewModel.finishBoard repair needs dailyRepairRun. P0 stands.

<F02> confirmed: 
   EVIDENCE: GameViewModel.replay():689-693 calls startDaily(dailyDate) with repair=false; restoreSavedRun() drops a DAILY run not dated today. Worse than reported: see N01. P0 stands.

<F03> confirmed: Confirmed, but I rate it P1: it misleads and no flow is blocked. 1.1.0 has real scheduling code (AlarmManager, POST_NOTIFICATIONS).
   EVIDENCE: ReviewAndNotif.kt:200 hasSystemPermission=true, :272 reschedule=Unit; Prefs notificationsOn default true, reminderMinute -1, so SettingsScreen shows a time; vc7 manifest has VIBRATE only.

<F04> confirmed: 
   EVIDENCE: git show origin/feat/v1.1-engagement-upgrade ShopScreen.kt still has LazyRow with height(IntrinsicSize.Max); vc7 ShopScreen.kt:269-272 says this crashed the Shop on open; CAMPAIGN_LEVELS=2000 on the branch; 6eed86a, 898d4f3, 0184362, 50667c0, 96ae3e8 are not in it. ddcb810 is there as ec695b6. The crash itself was not reproduced by me.

<F05> confirmed: 
   EVIDENCE: GameViewModel.finishBoard: levelsCleared += 1 and coinsForClear have no first-clear check; HomeReveal.of uses maxOf(levelsCleared, highestCleared) with Daily/chest at 3; Economy gives 15+20+12=47 for a 5-star EASY level.

<F06> partly_confirmed: The overlap follows from the layout numbers but needs a device check. A Material3 Surface normally also swallows taps under it (framework behaviour, not tested).
   EVIDENCE: NavRules.kt:34 toast at 98 dp; Celebration.kt bottom 28 + 46 row + 12 gap puts the Next pill from about 86 dp up; finishBoard calls bumpQuestProgress which toasts for 2.2 s; one toast slot.

<F07> partly_confirmed: The false copy is real. The sheet appears only after 3 board hints and the 2 banked ones, and by then most players hold 80 or more coins, so the dead-button case is uncommon. P2 copy fix.
   EVIDENCE: strings.xml:129 promises a video; HintOffer.kt gates the ad pill on ADS_ENABLED=false.

<F08> partly_confirmed: The greyed revive hits a first fail on L2 (3 coins short, ignoring quest claims) or a player who has spent coins. From L3 the player usually has 150 or more. P2: raise the start to 110 or make the first revive free.
   EVIDENCE: Prefs.kt:105 default 100; Economy.REVIVE_COIN_COST=150; L1 cannot fail and pays 47, so a new player reaches L2 with 147.

<F09> confirmed: 
   EVIDENCE: GameDock.kt Refresh RoundAction calls vm.restart() directly; restart -> replay -> startLevel; launchBoard resets hearts and sets hintsRemaining=HINTS_PER_BOARD.

<F10> confirmed: 
   EVIDENCE: GameViewModel.hint():1190-1221 has no guard on hintArrowId; GameEngine.useHint():123-128 increments hintsUsed each call; the dock button stays clickable.

<F11> confirmed: 
   EVIDENCE: saveRun() writes the single prefs.savedRun; launchBoard replaces the engine and calls saveRun; restoreSavedRun discards a run with no escapes, so merely opening another board loses the half-done one.

<F12> confirmed: 
   EVIDENCE: Celebration.kt:815-868: the Calendar action appears only when mode is DAILY; level celebrations show Next, Replay, Home with no mention of Daily Bloom. The day-0 Home content is per the investigator; I did not re-read DayZeroHome.

<F13> confirmed: 
   EVIDENCE: Quests.kt rewards 95-140 each (about 350 a day); Economy star chests 80+120+180+260+400=1040; LuckyChestTimer 1 h. Style prices 250+400+550+750+1000=2950 taken from the report. 'Within days' is an estimate.

<F14> confirmed: 
   EVIDENCE: Gardens.shapeFor: shapes every 5th level, 4 shapes to 100 and 7 after; ROTATING_GARDEN_NAMES has 12 entries. No other board element found in the engine. Same theme as PAC-06 and BM-06.

<F15> partly_confirmed: Late boards are denser than reported, about 21 dp per cell unzoomed on a 360 dp phone. Pinch zoom to 2.4x exists. Merge with PAC-05.
   EVIDENCE: Gardens.configFor caps cols at 15 (not 14); BoardGeometry RIM_CELLS=0.5 per side adds one cell of width; 15+1 cells on about 344 dp is about 21 dp.

<F21> partly_confirmed: The quit level can be inferred from level_start without level_complete. Time on board, arrows cleared, restart and leave are not logged.
   EVIDENCE: Branch GameViewModel: LEVEL_START has level only; LEVEL_COMPLETE has stars, blocked, revives (no hints or duration); LEVEL_FAILED level and revives; GAME_OVER only on the win path; CELEBRATION_ACTION has action and ms only.

<F22> confirmed: 
   EVIDENCE: Branch AdMobAdHost.kt:132 loadAndShowConsentFormIfRequired; manifest POST_NOTIFICATIONS; ReviewAndNotif uses AlarmManager. When the consent form shows on first launch was not checked.

<PAC-01> confirmed: 
   EVIDENCE: results.txt block averages (25 arrows at 81-100, 24 at 39981-40000, depth 6.4 to 8.5) and experiments.txt (42/9.1/24%, 30/8.8/23%, 28/8.6) match; the scratch engine is identical to the app except string ids; L5, L100 and L1000 grid sizes re-derived from configFor. 'Feels the same' is opinion. Note that 11x15 with 42 arrows is also denser to tap.

<PAC-02> confirmed: 
   EVIDENCE: Generator row L2: 8 arrows, 2 free, depth 4 against L3 5 free; GameEngine counts every blocked tap (first one too, with a lesson shown); L2 coach is a hearts tip with no guided hand in CoachRules.initialCoach. '75% lose a heart' assumes a blind tap on a random arrow.

<PAC-03> confirmed: 
   EVIDENCE: buildSeasonGarden code and results.txt: 2001-2020 = 26 arrows, 31% free, depth 7.5; 2181-2200 = 26, 25%, 7.9. L2001 has 28 arrows against 17 at L2190.

<PAC-04> confirmed: 
   EVIDENCE: PraiseDirector MAX_CHAIN_LINES=3, tiers 3/5/8/12/16, newer pending replaces older; GameEngine combo resets only on blocked or revive, so only the 2.5 s gap makes it speed-dependent. So Awesome and Unstoppable are unreachable for a slow careful player.

<PAC-05> confirmed: 
   EVIDENCE: Gardens.configFor cap 15; results.txt 14x19 at L100, 15x20 at L1000; RIM_CELLS adds one more cell, about 21 dp at 360 dp width (arithmetic, not measured).

<BM-01> partly_confirmed: A careful tap already exists. Missing: a no-heart-loss guard for near-tie taps, and teaching the hold-to-preview.
   EVIDENCE: BoardGeometry.nearestArrow (0.62 cell, no margin check) confirmed. BoardZoom.kt:169-190 and BoardGestureRules (BoardGeometry.kt:384-435) show press highlights the arrow and path, and sliding past touch slop or onto another arrow cancels. Both Apple listings confirm the wrong-tap complaints.

<BM-02> partly_confirmed: No cliff at level 21 in the measured boards. The real early spike is level 2 (PAC-02).
   EVIDENCE: Emhance (23 Sep 2026) confirmed: one tester, 15 min per game. Rovio numbers confirmed via ar5iv (95,266 players, 168 levels, r=-0.586, off-genre). results.txt L20 to L21: 22 to 14 arrows, depth 4 to 5, free 45% to 42%.

<BM-03> partly_confirmed: The celebration is already close to fast. Evidence for a two-tier redesign is one person's reaction; treat it as an A/B idea, P2.
   EVIDENCE: Emhance confirms two dipped and one rose after success animations. Celebration.kt:178-183: buttons fade in at about 1.33-1.55 s for 5 stars (after the clear cascade), are clickable from frame one and a tap skips.

<BM-04> confirmed: 
   EVIDENCE: Apple listings show a December daily trophy event and monthly challenges; no monthly or badge code found in CalendarScreen.kt; the engagement plan line 47 lists Monthly Mastery Badges. Retention effect is inference.

<BM-05> confirmed: 
   EVIDENCE: Duolingo 19 Nov 2020: +3.3% day-14 retention; 31 Jan 2022: +0.38% DAU with two freezes, +1.7% from milestone animation. Off-genre. The game has shields and repair; F01/F02 break the forgiveness.

<BM-06> partly_confirmed: 
   EVIDENCE: Apple Arrows listing review: about a dozen puzzle types, hard levels only add arrows; code shows no new element. One review is weak evidence of a pattern. Duplicate of F14.

<BM-07> partly_confirmed: Behaviour at font scale 1.5-2.0 is untested, so it is a device check, not a shown defect.
   EVIDENCE: Xbox XAG 101 (archive, updated 2 Dec 2026) asks for 200% text scaling and a mobile default of 18 px at 100 DPI, which is stricter than the house 12 dp floor. Easybrain visibility review confirmed. The arXiv seniors source was not opened.

<BM-09> confirmed: 
   EVIDENCE: AdMob policy 7313578 confirms opt-in, skippable and disclosure; Apple listing shows the ad complaints. This is a keep-as-designed practice. The 70% vendor figure was not checked and should be dropped.

<BM-10> confirmed: 
   EVIDENCE: GameAnalytics 2025: D1 19.7-20.7%, D7 4.3-4.8%, D28 1.1-1.3%, 5.6-5.7 min, 4.6-4.9 sessions. Futigo citing AppsFlyer: D1 29.2%, D7 11.12%. vc7 ANALYTICS_ENABLED=false. Duplicate of F21.

<BM-11> confirmed: 
   EVIDENCE: Android haptics principles says avoid one-shot vibrations for feedback; Feedback.kt escape() uses createOneShot. P2.

<BM-12> partly_confirmed: The dates are settled and stronger than reported: Tier 3 becomes a publishing requirement in August 2027.
   EVIDENCE: Android Developers Blog 18 Nov 2026: games need at least 3 foldable screenshots from April 2027 and Tier 3 to publish or update from August 2027. No appCategory in vc7 manifest.

[NEW N01] P0 (build_fix, high) Daily Bloom / streak repair: If yesterday's board is cleared as a normal run (after Restart, Retry or a killed app during a repair), the day is recorded as cleared. Its calendar cell is then no longer tappable or marked for repair, so the repair cannot be tried again. The streak state stays REPAIRABLE, so Home and Calendar keep saying 'Play it now to keep your streak' with no way to do it.
   EVIDENCE: vc7 GameViewModel.finishBoard (recordDailyHistory(dayEpoch) runs before and regardless of isRepairClear; lastDailyDay unchanged); ui/hubs/MonthGrid.kt:22 isTappablePast excludes isCleared, isRepair requires stars==0; StreakRules.state
   DO: Decide repair from the date (clearing yesterday while REPAIRABLE always repairs) instead of from a transient flag. This also fixes F02. Add a unit test for restart and process death.

[NEW N02] P2 (design_change, medium) Daily celebration: The Daily celebration's main white pill is Share, and no line says when the next Daily arrives, so the end of the ritual gives no 'see you tomorrow'.
   EVIDENCE: vc7 ui/overlays/Celebration.kt CelebrationFooterContent (DAILY and not repair: WhitePill Share)
   DO: Add one calm line, 'Tomorrow's bloom is waiting', with the streak count. This is my opinion.

TOP CHANGES (flows+pacing+benchmark):
1. Make streak repair safe: repair by date, not by a flag, with one primary 'Repair streak' button on Home and Calendar (F01, F02, N01).
2. Bring the 10 Dec commits, above all the Shop crash fix, into 1.1.0 before any production build, then open the Shop on a device (F04).
3. Fix the first ten minutes: an easy level 2 and 3, and a 'Daily Bloom is open' card at level 3 (PAC-02, F12).
4. Give every ten levels a rhythm (easy, standard, shape, big bloom) and more, shorter arrows instead of bigger grids; needs Ajay's approval to change pinned boards (PAC-01, PAC-03).
5. Protect calm and older players: confirm Restart, make a second Hint tap free, no toast over Next, a separate Daily save slot (F09, F10, F06, F11).
6. Make late boards tappable: cap phone boards near 12 columns and add a no-heart-loss guard for near-tie taps (PAC-05, BM-01).
7. Let careful players hear the higher praise by raising the chain-line cap from 3 to 5 (PAC-04).
8. Make counts and rewards honest: full coins and level counts on first clear only, and no offers or copy the build cannot deliver (F05, F07, F08).
9. Real reminders in the next build, or hide the control until then (F03).
10. Log time on board, arrows cleared, restart, leave and hints before production, so pacing changes can be judged (F21, BM-10).
11. Add a long-term pull: a monthly bouquet on the calendar and a new board element every few gardens (BM-04, F14, F13).
```
