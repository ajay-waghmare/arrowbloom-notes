# Arrow Bloom 1.1.0: build specs for Gemini

Nine work orders that turn the approved design into the 1.1.0 app. Gemini writes all app code, tests and evidence.
Claude wrote these specs; Gemini verifies each delivery itself with [`SELF-CHECK.md`](SELF-CHECK.md) (Claude reviews only
when Ajay asks); Claude never edits the app. Ajay approves, uploads, merges and
releases.

> **UI direction A chosen (Ajay, 6 Dec 2026, evening: "We will go with A only").** A, B and C were drawn as three
> separate files with the same sixteen screens ([`ui-ux-2026-12/directions/`](../ui-ux-2026-12/directions/), kept as
> the record). The design PDF (now v4), `img/` and the visual parts of S1, S3, S4, S5, S7 and S8 are redrawn in A.
> Flows, sound, D1–D11 and the open-question defaults stay approved. S1 starts once S0 is done.

## Approval

- **Design:** [Arrow Bloom design PDF v4](../ui-ux-2026-12/ArrowBloom-Flows-Sound-UIUX-2026-12-06.pdf): flows F1–F11,
  sound, UI direction A ("Closest to the screenshots"), 16 screens.
- **Approved:** Ajay replied "approve all" on 6 Dec 2026. All eleven decisions (D1–D11) stand as Claude recommended.
  The same evening Ajay chose UI direction A ("We will go with A only").
- **Open questions:** Ajay replied "go with the defaults for all open questions" on 6 Dec 2026. Every default
  stands: the seven below and every bold default in the specs' section 11.
- **Mock-ups:** `img/` holds the 16 approved screens at phone size (one tablet), drawn from the same source as the PDF.
  Each spec names the images it must match.
- **Code facts:** every "Today in the code" row quotes the line it points at. All 131 quotes were checked against the
  app repo on 6 Dec 2026: `85682bc` (the `feat/v1.1-engagement-upgrade` tip) for S1–S8, the release branch tip for S0.
  Line numbers drift once work starts; the quoted text is the anchor.

## Build order

| Spec | Title | Branch | Build after | Size |
|---|---|---|---|---|
| [S0](S0-AB-BUG-04-store-media-1.0.1.md) | AB-BUG-04: tablet screenshots, video, advisory note for 1.0.1 | `release/2026-10-20-line-arrows` (`tools/`, `store/` only) | **done** (6 Dec: reviews 1–3, live run) | S |
| [S1](S1-design-system-a-and-comfort.md) | Design system A and comfort settings | `feat/v1.1-engagement-upgrade` | S0 done | L |
| [S2](S2-sound-and-voice.md) | Sound, haptics and voice praise | same | S1 | L |
| [S3](S3-WP1-board.md) | WP-1: the living board | same | S2 | L |
| [S4](S4-WP2-home-and-day0.md) | WP-2: Home and day 0 | same | S3 | L |
| [S5](S5-WP3-navigation-and-game-screen.md) | WP-3: navigation and the game screen | same | S4 | M |
| [S6](S6-WP4-hubs-daily-and-coming-back.md) | WP-4: hubs, Daily Bloom and coming back | same | S5 | L (two merge requests allowed) |
| [S7](S7-WP5-overlays-and-feedback.md) | WP-5: celebration, fail sheet, hint offer | same | S6 | L |
| [S8](S8-tablet-and-large-screens.md) | Tablets and large screens | same | S7 | M |
| [S9](S9-port-and-prove-the-public-build.md) | Port the testers' work (the five 10 Dec commits and the 1.0.6 specs U1–U5 in [`../specs-1.0.6/`](../specs-1.0.6/00-README.md)), add the level events, then prove the public build (added 26 Dec 2026 after the experience audit) | same | the 1.0.6 testers' update is on its track | M |

S0 comes first because the 1.0.1 production application is due around 12 Dec and needs the tablet images. S1 is the
foundation every later spec uses (tokens, type, components, comfort). The order after that follows the dependencies
named in each spec's "From earlier specs".

## Branch rules

- **Release branch** `release/2026-10-20-line-arrows`: S0 only, and only `tools/`, `store/` and `evidence/`. No change
  under `app/`, to Gradle files or to the manifest. Incident AB-001: 1.0.1 stays VIBRATE-only with zero SDKs until the
  production application (~12 Dec).
- **Feature branch** `feat/v1.1-engagement-upgrade`: S1–S8, one merge request per spec (S6 may be two).
- Never commit to `main` directly. Never upload a `feat/v1.1` build to closed testing before ~12 Dec (AB-001).
- Bump `versionCode` (5 today) before any 1.1.0 upload (AB-BUG-03).
- No keys, passwords, service-account names, ad-unit or publisher ids in specs, commits, evidence or logs.

## How each spec runs

1. Read the spec, its design pages in the PDF and its `img/` files.
2. Build in the order of its section 5. The bold defaults in section 11 are approved decisions:
   build them as written. When truly blocked, write the question in `10-questions-for-gemini.md`.
3. Run the unit tests of section 8 and the existing suite (`./gradlew testDebugUnitTest`), lint, and
   `AllStringsTranslatedTest`. Fix the code, never the test.
4. Save the evidence of section 9 under `evidence/1.1.0/<Sn>/` in the app repo and commit it with the work.
5. Run the self-check in [`SELF-CHECK.md`](SELF-CHECK.md) and write it to `reviews/Sn-self-check.md`. Fix the code until every
   check passes.
6. Tell Ajay: "Sn done, self-check passed", with the branch, the commit, the evidence folder and the self-check file.
   Ajay approves and merges; then the next spec starts. Claude reviews only when Ajay asks (Ajay, 6 Dec: "S0 is done,
   no more reviews required now"). S0's three reviews stay in [`reviews/`](reviews/).

## Every spec has the same shape

1 Why · 2 Scope (in, out, files you own, files you touch, from earlier specs) · 3 The design · 4 Today in the code ·
5 Build steps · 6 Strings · 7 Settings, Remote Config and analytics · 8 Tests · 9 Prove it · 10 Done when · 11 Risks
and decisions (the approved default in bold).

## Global tables

### Prefs (all new; Prefs.kt pattern, `FakeSharedPreferences` in tests)

| Spec | Keys |
|---|---|
| S1 | `reduce_motion`, `larger_text`, `voice_on`, `settings_new_seen` |
| S2 | `voice_bucket` (and the new-install default of `voice_on`) |
| S4 | `hero_praised`, `blocked_taught`, `tabs_revealed_seen`, `cards_revealed_seen`, `ui_v11_migrated` |
| S6 | `reminder_minute`, `streak_repair_day`, `daily_cleared_once`, `notif_ask_count`, `notif_ask_last_day`, `last_active_day`, `return_gift_day` |
| S7 | `fail_key`, `fail_count` |

The one-time upgrade step (S4, `ArrowBloomApp.onCreate`) sets the S4 lesson prefs and S6's `daily_cleared_once` from
the player's progress, so upgrading players never replay lessons they have outgrown.

### Remote Config

| Key | Default | Spec | Notes |
|---|---|---|---|
| `voice_default` | `true` (in code) | S2 | the 50/50 voice test (D3); fail-open |

No other new keys. Existing keys (`maxRevivesPerBoard`, the lucky chest cooldown, the reminder mode and variant) keep
working.

### Analytics

| Spec | Events (params) |
|---|---|
| S1 | `settings_change` (setting, value, session) |
| S2 | `praise_shown` (kind, line, tier, voice, level); user property `voice_bucket` |
| S3 | `board_zoom` (level, max_scale) |
| S4 | `hero_board_tap` (ms_since_open, result), `home_reveal` (stage, level) |
| S5 | `idle_glow_shown` (level, mode); new param `after_idle_glow` on `hint_used` |
| S6 | `streak_repair_offered`, `streak_repaired` (streak), `notif_ask` (result), `reminder_time_set` (minute), `return_gift` (days_away), `quest_claim_all` (count), `shop_preview` (style); `reminder_opened` (kind) starts firing |
| S7 | `celebration_shown` (kind, stars, level), `celebration_action` (action, ms_on_screen), `fail_sheet_action` (action, cleared, total), `mercy_hint_used` (level, fail_count) |
| S8 | user property `window_class` |

No personal data in any event. The F1 funnel: `hero_board_tap` → `tutorial_begin` → `tutorial_complete` →
`level_complete` (level 3).

### Strings (rows in each spec's section 6)

| Spec | Rows | Notes |
|---|---|---|
| S1 | 14 | new and changed settings keys |
| S2 | 15 | `praise.xml`, word art, `translatable="false"` (D4) |
| S3 | 2 | zoom pill |
| S4 | 28 | plus 3 retired coach keys |
| S5 | 9 | "combo" becomes "chain" in six existing keys |
| S6 | 59 | 49 new and 10 changed: hubs, streak, shop, notifications |
| S7 | 23 | plus `praise_streak_saved` (word art) |
| S8 | 1 | |

Every translated key ships in English, de, es, ja, ko, pt-rBR and tr; `AllStringsTranslatedTest` must pass after each
spec. Word art and share texts stay English by design (D4).

## Shared files: who touches what

Build in order and rebase before each spec; these files are edited by several specs.

| File | Specs |
|---|---|
| `ui/GameViewModel.kt` | S1 (comfort state and toggles), S2 (praise), S3 (press, clear delay), S4 (hero, reveal, coach), S5 (idle glow, hint tip), S6 (repair, Claim all, restore, return gift, permission sheet), S7 (outcome fields, mercy hint, garden complete, closing actions) |
| `ui/screens/GameScreen.kt` | S4 (coach block only), S5 (owner), S8 (wide layout) |
| `MainActivity.kt` | S1 (comfort and theme providers), S4 (bar visibility), S5 (navigation host, bar, global toast), S6 (`reminder_opened`), S8 (orientation, insets) |
| `res/values*/strings.xml` | all |
| `data/Prefs.kt` | S1, S2, S4, S6, S7 |
| `analytics/Analytics.kt` | S1, S2, S3, S4, S5, S6, S7 |
| `ui/theme/Color.kt` | S1 (tokens, additive), S3 (`Stem`, `Leaf`) |
| `monetize/AdRules.kt` | S2 (`KEY_VOICE_DEFAULT`) |
| `ArrowBloomApp.kt` | S2 (Remote Config default), S4 (upgrade step) |
| `ui/screens/HomeScreen.kt` | S4 (owner), S5 (scroll state), S8 (wide layout) |
| `ui/screens/HubScreens.kt` | S5 (scroll state), S6 (owner, splits it), S8 (wide layout) |
| `ui/screens/Dialogs.kt` | S7 (owner, splits it), S8 (wide layout) |
| `ui/components/ArrowCanvas.kt` | S3 (owner) |

## Coverage

### Flows (D1)

| Flow | Specs |
|---|---|
| F1 First launch to first win | S4 (day 0, hero board, Level 1, reveal), S2 (hero "Nice!"), S7 (first win) |
| F2 The core loop | S3 (look, press, release, clear), S2 (chain praise and sounds), S5 (chain chip, praise zone) |
| F3 Stuck and failing, kindly | S3 (blocked visuals), S5 (shake, heart break, idle glow, hint tip), S7 (fail sheet, mercy hint, hint offer) |
| F4 Outcome and the next board | S7 (celebration, 2× chip, chest bar), S2 (star chimes, coin ticks) |
| F5 Daily Bloom and the streak | S6 (Calendar, repair, share text, reminders), S7 (Daily clear), S4 (Home Daily card) |
| F6 The garden journey | S6 (Gardens), S7 (garden complete) |
| F7 Quests and chests | S6 (Quests, Claim all), S4 (Lucky chest and quests cards) |
| F8 Self-expression and the shop | S6 (Shop) |
| F9 Coming back | S6 (permission timing, one a day, win-back, return gift, review rule), S7 (review on close) |
| F10 Settings and comfort | S1 (Settings, comfort), S2 (Voice praise), S6 (reminder time) |
| F11 Money, the respectful way | S4 (`adOffers`), S6 (Shop, Quests, Calendar), S7 (2× chip, revive, hint offer) |

### Decisions

| Decision | Where |
|---|---|
| D1 the eleven flows | all specs |
| D2 day 0 on a live Home; tabs after Level 1; Daily and chest after Level 3 | S4 |
| D3 voice on by default, 50/50 test | S2 |
| D4 one English voice and English word art | S2, S4, S7 |
| D5 licensed AI voice; Ajay picks from three samples | S2 (placeholders until Ajay picks) |
| D6 mercy hint, streak repair, idle glow | S7, S6, S5 |
| D7 rewarded only; none before Level 3; never the biggest button; 2× as a chip | S4, S6, S7 |
| D8 neutral sightline | S3 |
| D9 Voice praise, Larger text, Reduce motion | S1, S2 (and every spec's Reduce motion rules) |
| D10 1.1.0 only; 1.0.1 not ported | S0 (release branch untouched), branch rules above |
| D11 children out of the target audience; all ages, no child-directed art or voice | Ajay (Play Console target audience); S2 (voice), all specs (art) |

### Screens (`img/`)

| Screen | Spec | Screen | Spec |
|---|---|---|---|
| `day0.png` | S4 | `gardens.png` | S6 |
| `home.png` | S4 | `gardenDone.png` | S7 |
| `board.png` | S5 (S3 draws the board) | `calendar.png` | S6 |
| `stuck.png` | S5 | `quests.png` | S6 |
| `outcome.png` | S7 | `shop.png` | S6 |
| `l1.png` | S4, S5 | `settings.png` | S1 |
| `firstWin.png` | S7 | `lock.png` | S6 |
| `fail.png` | S7 | `tablet.png` | S8 |

### Bugs and Section E (09 checklist)

| Item | Where |
|---|---|
| AB-BUG-04 tablet screenshots, video, advisories | S0 (1.0.1 media and note), S8 (advisory fixes in 1.1.0) |
| AB-BUG-05 hardcoded strings: Home level line, "Decorative only" | S4 |
| AB-BUG-05 hardcoded strings: "Tier", month name, weekday letters, Shop "Coins"/"Hints" | S6 |
| AB-BUG-05 unused `accent` in Gardens | S6 |
| AB-BUG-05 `ToastHost` missing on Settings | S5 |
| AB-BUG-05 touch targets under 48 dp (calendar, gardens) | S6 |
| AB-BUG-05 keep `requestNotifs` gated per branch | S6 (permission timing); the release branch is untouched |
| AB-BUG-03 wire `REMINDER_OPENED` | S6 |
| AB-BUG-03 versionCode 6+, Firebase project, AdMob units, Install Referrer | **not in these specs**: release tasks for Ajay and Gemini before the 1.1.0 upload |
| WP-1 finger-down preview, pinch zoom and pan, escape ripple and petals, clear cascade | S3 |
| WP-1 per-style gloss, feathered tail, shadow | **not built**: design A keeps today's flat strokes in the style's colours (S3) |
| WP-1 wrong-tap shake and heart break | S3 (arrow), S5 (board shake, heart) |
| WP-2 interactive hero, three-zone Home, Daily and chest pair, contextual cards | S4 |
| WP-3 transitions, kept scroll, global toast, game screen ergonomics, hearts, chain pop, hint glow | S5 |
| WP-4 Gardens, Calendar, Quests, Shop | S6 |
| WP-5 spring overlays, staggered stars with chimes, coin count-up, petals, fail choices | S7, S2 |
| WP-5 `Press.kt` tap haptic | exists today; S2 keeps it and adds no tap sound |
| WP-5 localization audit | every spec's section 6 and `AllStringsTranslatedTest` |

## Open questions: decided (Ajay, 6 Dec: "go with the defaults for all open questions")

| # | Question | Decision | Follow-up |
|---|---|---|---|
| 1 | Which of the three AI voice samples? | Placeholder chimes until a voice is picked (S2, build step 8); nothing waits for it | S2 delivers the three samples; Ajay picks one when S2 is done, then the 30 real clips go in |
| 2 | Show the difficulty word for Hard boards? | Yes, in the HUD sub line, Hard and above only (S5) | — |
| 3 | A "chest is 1★ away" notification, as in the lock-screen mock-up? | Not in 1.1.0 (S6) | — |
| 4 | Calendar "Next at 14 days" in the mock-up | Shows the next milestone (7, 30, 100) (S6) | — |
| 5 | Mercy hint and stars | Free in hints, still counts for stars (S7) | — |
| 6 | Phones in landscape | Stay portrait; tablets rotate (S8) | If Play keeps the advisory after S8, Ajay decides on phone landscape |
| 7 | Back on a level celebration | Next level, as today (S7) | — |

Every bold default in the specs' section 11 is approved the same way: build it as written.

## Kickoff message for Gemini (Ajay pastes this)

> Arrow Bloom 1.1.0 is approved (design PDF v4, 6 Dec 2026, "approve all", UI direction A). Build from the specs in
> `specs-1.1.0/` of the notes repo (branch `journal`), starting with `00-README.md`.
>
> 1. **S0** is done (6 Dec, live run complete). The release branch stays as it is (AB-001).
> 2. Build **S1 to S8** in order on `feat/v1.1-engagement-upgrade`, one merge request per spec.
> 3. For each spec: build, run its tests and the full suite, save the evidence under `evidence/1.1.0/<Sn>/`, run the
>    self-check in `specs-1.1.0/SELF-CHECK.md`, write it to `reviews/Sn-self-check.md`, then tell Ajay "Sn done,
>    self-check passed" with the branch, commit, evidence folder and self-check file.
> 4. The bold defaults in each spec's section 11 and the seven answered questions in `00-README.md` are approved:
>    build them as written. Ask in `10-questions-for-gemini.md` only when truly blocked.
> 5. Never commit to `main`; never upload a `feat/v1.1` build to closed testing before ~12 Dec; no keys or ids in
>    commits.
