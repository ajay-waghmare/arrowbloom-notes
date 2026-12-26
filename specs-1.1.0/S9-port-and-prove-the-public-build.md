# S9 · 1.1.0: port the testers' work, then prove the public build

> **For Gemini**
> - **Source:** experience audit of 26 Dec 2026, findings A3 (= C01, F04), F03, F21, BM-10, F22, C02, plus everything in the tester update 1.0.6 (specs U1–U5).
> - **Start:** only after the tester update 1.0.6 is on the testers' track.
> - **Branch:** `feat/v1.1-engagement-upgrade` (or a branch off it). Code facts were read at `ce14fee` (its tip on `origin`) and `f9e59dd` (testers' 1.0.5).
> - **Never** merge an `internal/*` branch into this branch, and never cherry-pick `0f429ae` (the offline build). Either one removes ads, billing, analytics and reminders.
> - **Rule AB-001:** no SDK build goes to **any** Play track (internal included) before Google grants production access and the declarations (data safety, ads, advertising ID) are updated. Gemini never uploads.
> - **Size:** M.

## 1. Why

1.1.0 is the build the public will get. Today it still has the Shop carousel that crashed the Shop on open, it has 2,000 levels, and it lacks the other 10 December work. It also has things no tester has ever run: a consent form, ad buttons, purchases, real reminders and analytics. This spec brings the testers' work across, adds the few numbers needed to judge pacing, and proves each SDK feature on a device before release.

## 2. Scope

**In**
- Step A: port the five 10 December commits.
- Step B: port whichever of U1–U5 shipped in 1.0.6, and add the ones that did not.
- Step C: analytics for time on a board, arrows cleared, restart, leave and hints used.
- Step D: consent form timing and the "Ad choices" row.
- Step E: the production-readiness checklist, including reminders (F03) and the 2× coins button (C02).

**Out**
- Any new feature from the audit's "with Ajay's approval" or "later" lists (level rhythm, Daily size, calmer Home, TalkBack play, monthly bouquet).
- Wiring Install Referrer.
- Banner ads; turning interstitials on.
- Uploading, releasing or console declarations (Ajay).

**Files you own (new)**
- `analytics/BoardTimer.kt`, `analytics/BoardReport.kt`, `monetize/ConsentRules.kt`, and their tests.

**Files you touch**
- Everything the ported commits bring.
- `app/build.gradle.kts`, `.gitignore`.
- `ui/GameViewModel.kt`, `data/Prefs.kt`, `data/RunSlots.kt` (from U1), `analytics/Analytics.kt`.
- `monetize/AdHost.kt`, `monetize/AdMobAdHost.kt`, `ui/screens/SettingsScreen.kt`, `app/src/main/res/values*/strings.xml`.
- Store screenshots under `store/`.

Paths starting with `analytics/`, `monetize/`, `ui/`, `data/`, `engine/` or `engagement/` are under `app/src/main/java/com/aweagle/arrowbloom/`.

**From earlier specs**
- S1–S8: already on the branch. No S-spec commit needs to be ported.
- U1 (saved run per mode), U2 (streak repair by date), U3 (celebration), U4 (fail sheet and dock), U5 (Levels 2–3 and honest counts). Each is one self-contained commit. U1–U3 are in 1.0.6. U4 and U5 are in 1.0.6 only if they were done and verified by 1 January; otherwise they arrive through this spec.

## 3. The design

### 3.1 What the player sees

The 1.0.6 game, any of U4 and U5 that did not make it, plus what only this build has:

| Moment | What shows | Rule |
|---|---|---|
| First launch, Levels 1–3 | No consent form, no ad button, no permission prompt | A win before the first level |
| On Home once 3 boards are cleared | The consent form, only where Google requires one (for example the EEA and UK) | Never over a board, a celebration or another sheet |
| Ad button tapped before consent is settled | The form opens; tap again afterwards to watch. If the form cannot open, the existing "ad not ready" message | A tap always gets an answer |
| Settings, where Google requires it | A row "Ad choices" above "Privacy policy", same row style, 48 dp or more | Opens Google's privacy options form |
| Shop | Opens without a crash; "Support" rows show only for products that exist | |
| Settings, Daily reminders | The row and time picker show, and a reminder really arrives | |

No other screen changes.

**Pictures:** the pictures of the 1.0.6 states are in [`../specs-1.0.6/img/README.md`](../specs-1.0.6/img/README.md). In 1.1.0 the parts with ads differ as each U spec says, and Settings also shows the Reminders section and, where Google requires it, the "Ad choices" row (table above).

### 3.2 Consent rules

1. Ask Google for the consent status at every app start (as today). This shows nothing.
2. Start the ads SDK and request ads only when `canRequestAds()` is true, including straight after the form closes.
3. Show the form when the consent status has been received, the form has not already closed successfully in this process, and either:
   - the player is on Home and `reveal.adOffers` is true (3 boards cleared), or
   - the player tapped an ad button.

### 3.3 Board measurements

- "Seconds" is active play time: it runs only while the game screen is in the foreground on an unfinished board.
- It stops on Home, another tab, Settings, background, fail and clear. It continues after a revive and after a resume.
- It survives a killed app, separately for Level and Daily.
- It is never shown to the player (no clocks).

## 4. Today in the code (`ce14fee`)

Line numbers move after steps A and B; the quoted text is the anchor.

| What | Where | Line today |
|---|---|---|
| The construct that crashed the Shop | `app/src/main/java/com/aweagle/arrowbloom/ui/hubs/ShopScreen.kt:270` | `LazyRow(` |
| Same, the measure | `app/src/main/java/com/aweagle/arrowbloom/ui/hubs/ShopScreen.kt:271` | `modifier = Modifier.height(IntrinsicSize.Max),` |
| 2,000 levels | `app/src/main/java/com/aweagle/arrowbloom/engine/Gardens.kt:39` | `const val CAMPAIGN_LEVELS = 2000` |
| Version code far too low | `app/build.gradle.kts:29` | `versionCode = 5` |
| Test ad units, also in release | `app/build.gradle.kts:43` | `// Google sample AdMob IDs for active v1.1 dev/testing; swap to Arrow Bloom's real unit IDs` |
| Firebase only when the file exists | `app/build.gradle.kts:10` | `if (file("google-services.json").exists()) {` |
| Ads SDK starts before consent | `app/src/main/java/com/aweagle/arrowbloom/monetize/AdMobAdHost.kt:125` | `initializeOnce()` |
| Consent form at the first resume, empty callback | `app/src/main/java/com/aweagle/arrowbloom/monetize/AdMobAdHost.kt:132` | `{ UserMessagingPlatform.loadAndShowConsentFormIfRequired(activity) {} },` |
| Where that start is called | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:363` | `adMobHost.start(activity)` |
| Full-screen ad flag is private | `app/src/main/java/com/aweagle/arrowbloom/monetize/AdMobAdHost.kt:74` | `private val isShowingFullScreenAd = AtomicBoolean(false)` |
| Fallback grant runs before any ad call | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:1539` | `if (!adHost.rewardedReady && !BuildConfig.DEBUG && adsConfig.rewardedFallbackGrant()) {` |
| The only ad call for rewards | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:1545` | `adHost.showRewarded(` |
| Ad offers from 3 boards | `app/src/main/java/com/aweagle/arrowbloom/ui/home/HomeReveal.kt:22` | `adOffers = progress >= 3,` |
| 2× coins button | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/Celebration.kt:831` | `enabled = interactive && !state.adBusy,` |
| Background is called on every pause | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:183` | `vm.onBackground()` |
| `level_start`: level only | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:596` | `analytics.event(Analytics.LEVEL_START, mapOf("level" to lvl))` |
| `level_failed` | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:855` | `analytics.event(Analytics.LEVEL_FAILED, mapOf("level" to e.levelNumber, "revives" to e.revivesUsed))` |
| `revive_offered` ignores whether a revive shows | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:857` | `analytics.event(Analytics.REVIVE_OFFERED, mapOf("level" to e.levelNumber, "attempt" to e.revivesUsed + 1))` |
| `level_complete` | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:971` | `analytics.event(Analytics.LEVEL_COMPLETE, mapOf("level" to level, "stars" to stars, "blocked" to e.blockedTaps, "revives" to e.revivesUsed))` |
| `daily_complete` | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:1046` | `analytics.event(Analytics.DAILY_COMPLETE, mapOf("number" to number, "stars" to stars))` |
| `mode` is sent in capitals | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:1314` | `mapOf("level" to nowEngine.levelNumber, "mode" to mode.name),` |
| Restart logs nothing | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:677` | `fun restart() {` |
| Leaving a board logs nothing | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:449` | `fun goHomeToTab(tab: Screen) {` |
| Reminders are real here | `app/src/main/java/com/aweagle/arrowbloom/engagement/ReviewAndNotif.kt:343` | `runCatching { am.set(AlarmManager.RTC_WAKEUP, n.triggerAtMillis, pending(app, n)) }` |
| Reminders section (U5 wraps it in a flag) | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/SettingsScreen.kt:315` | `SectionLabel(stringResource(R.string.section_reminders), theme.accent)` |
| Privacy row; no ad-choices row | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/SettingsScreen.kt:369` | `label = stringResource(R.string.privacy_policy),` |
| Remove Ads row only if the product exists | `app/src/main/java/com/aweagle/arrowbloom/ui/hubs/ShopScreen.kt:354` | `} else if (state.removeAdsPrice != null) {` |
| Product id in code | `app/src/main/java/com/aweagle/arrowbloom/monetize/PlayBillingHost.kt:29` | `const val REMOVE_ADS = "remove_ads"` |
| A pack is consumed before it is granted | `app/src/main/java/com/aweagle/arrowbloom/monetize/PlayBillingHost.kt:209` | `c.consumeAsync(ConsumeParams.newBuilder().setPurchaseToken(p.purchaseToken).build()) { res, _ ->` |

**How the branches differ** (common ancestor `e004a30`):
- Already on both: the testers' `ddcb810` is the same app change as `ec695b6` here. Do not port it.
- Only here: `ce14fee` (launcher and store icon). Keep it.
- Only on testers: `0f429ae` (offline build, never port), the five commits of step A, the 1.0.6 commits, and release/docs commits (never port).

## 5. Build steps

### Order

| Order | What |
|---|---|
| 0 | The tester update 1.0.6 is on the testers' track. **Do not start S9 before this** |
| 1 | Step A, then step B |
| 2 | Steps C and D |
| 3 | Step E |
| 4 | Upload of 1.1.0: only after production access and updated declarations; Ajay does it |

One commit per step or ported spec. Do not squash, so each can be checked or reverted alone.

### Step A: the five commits

1. `git fetch origin`, `git switch feat/v1.1-engagement-upgrade`, `git pull --ff-only`. The local copy of this branch may be behind `origin`; do not skip the pull.
2. `git cherry-pick -x 0184362 898d4f3 6eed86a 50667c0 96ae3e8` (in this order: Shop crash, 40,000 levels, UI, rim flowers and guide, praise voice).
3. All five applied with no conflict in a trial on `ce14fee`. If one conflicts, the branch has moved: keep this branch's SDK code, take the commit's UI or engine change, and write the file and reason in the self-check.
4. Proof: `git diff f9e59dd HEAD --name-only -- app tools docs` lists only these 17 files:
   - `app/build.gradle.kts`, `app/proguard-rules.pro`, `app/src/main/AndroidManifest.xml`
   - `ArrowBloomApp.kt`, `analytics/Analytics.kt`, `engagement/ReviewAndNotif.kt`
   - `monetize/AdMobAdHost.kt`, `monetize/AdRules.kt`, `monetize/PlayBillingHost.kt`, `update/InAppUpdateHost.kt`
   - `res/drawable/ic_launcher_background.xml`, `ic_launcher_foreground.xml`, `ic_launcher_monochrome.xml`, `res/mipmap-anydpi/ic_launcher.xml`, `ic_launcher_round.xml`, `res/values/colors.xml`
   - `tools/play-release.js` (arrived with the offline commit; it holds no SDK code). Bring it alone with `git checkout f9e59dd -- tools/play-release.js`; after that it leaves the list.
5. Run `./gradlew testDebugUnitTest`. The cherry-picks commit themselves; commit `tools/play-release.js` on its own (`chore: bring the release script from the testers' branch`).

### Step B: port 1.0.6 and add what did not ship

1. Find which of U1–U5 shipped: the 1.0.6 `release:` commit on `origin/internal/v1.0.6-vc10`, and `specs-1.0.6/reviews/` in the notes repo.
2. List: `git log --reverse --format="%h %s" f9e59dd..origin/internal/v1.0.6-vc10`.
3. Cherry-pick (`-x`) the shipped code commits, one spec at a time, in the order U1, U2, U3, U4, U5, with any later fix commit right after its spec. Skip `release:` and `docs:` commits.
4. A commit that changes a version in `app/build.gradle.kts`: cherry-pick with `-n`, restore that file from `HEAD`, commit the rest.
5. Apart from `app/build.gradle.kts` (and any other file in the A.4 list), the files U1–U5 touch are identical on both branches after step A, so their commits should apply cleanly there. A commit that touches one of the A.4 files: **keep this branch's file and re-apply only the new logic by hand.** In particular:
   - A new analytics constant added to the testers' `Analytics.kt` goes into this branch's `Analytics.kt`.
   - **Anything 1.0.6 hides or removes only because the testers' build is offline (reminders, the notification card, ad or purchase rows) is not ported.** Search the 1.0.6 diff for "reminder" and "notif".
   - **Exception, U5's reminders flag:** keep U5's `if (BuildConfig.REMINDERS_ENABLED)` in `SettingsScreen.kt` and its `ReminderSectionTest`, and add `buildConfigField("boolean", "REMINDERS_ENABLED", "true")` next to `BILLING_ENABLED` in this branch's `app/build.gradle.kts`. Never bring the value `"false"` across.
6. Proof, straight after the ports: `git diff <last ported 1.0.6 commit> HEAD --name-only -- app tools docs` lists only the files of step A.4, plus any file from B.5 with its one-line reason.
7. **A spec that did not ship** (U4 or U5): if its commit exists and passed its self-check, port it as above. Otherwise build it on this branch from its spec, after the ports, in one commit. Its "offline" notes (`REMINDERS_ENABLED` false, no ads) do not apply here: set the flag to `"true"` and prove its ad layouts.
8. Re-check on this build what the testers' build could not show:

| Spec | Check here, with test ads |
|---|---|
| U1 | Level and Daily runs resume separately; the near-fail ad preload still works after resume; a run saved by 1.0.6 survives an install of this build over it |
| U2 | When yesterday is repairable, "Repair streak" is the one primary button; no watch-ad or coin unlock competes for that day |
| U3 | Celebration buttons, **including 2× coins**, do nothing until visible (C02). A tap in the first second never starts an ad. A chip that appears late (ad still loading) is also safe. All of it fits 360 × 640 dp with the chip showing |
| U4 | Fail sheet with the ad revive button and the coin balance fits 360 × 640 dp at normal text size; with Larger text (revive buttons stacked) it may scroll, and both ends can be reached; a second Hint tap starts no ad or offer; `revive_offered` is logged only when the sheet shows a revive (section 7) |
| U5 | Replaying Levels 1–3 does not unlock ad offers early; the Reminders section still shows |

### Step C: analytics

1. `BoardTimer`: a pure data class (accumulated milliseconds, running since), with `start(nowMs)`, `stop(nowMs)`, `totalMs(nowMs)` (accumulated plus the running part) and `seconds(nowMs)`. Use `SystemClock.elapsedRealtime()`.
2. Save `totalMs(now)` in two new prefs, `board_ms_level` and `board_ms_daily`, **only when that mode's run is really written**: make U1's `RunSlots.save` return `true` when it writes, and write the pref only then. So replaying an old level never overwrites the current level's time. Reset the in-memory timer on a new board or restart (leave the pref alone); load the pref when a run is rebuilt from a slot, without starting until the game screen shows. Do not change the saved-run format.
3. Start: end of `launchBoard`; every path that returns to an unfinished board (U1's "already in memory" and "from the slot" paths, `closeSettings` to the game, `onForeground` on the game screen); `applyRevive`. Stop: `goHomeToTab`, `selectTab`, `openSettings`, `onBackground`, the failed branch of the arrow tap, `finishBoard`. Stop before saving. Do not hook it to `onGameInteraction`.
4. `BoardReport.params(...)`: a pure function that builds the common parameters, so every event sends the same names and types.
5. Log as in section 7.
   - `board_restart`: in `restart()`, before `replay()`, only when the board is unfinished and unfailed. This covers both a confirmed restart (U4) and a restart before the first escape. A retry after a fail is already in `fail_sheet_action`.
   - `board_leave`: in `goHomeToTab` and `onBackground`, only when the screen is the game and the board is loaded, unfinished and unfailed. **Not while a rewarded ad the player started is on screen:** expose the full-screen flag from `AdMobAdHost` through `AdHost` (default `false`).
   - `revive_offered`: only when `FailSheetRules.plan` (U4) shows a revive.
6. In every event that sends `level`, send it as text (`"47"`; `"daily"` for a Daily board). Send `mode` as `level` or `daily` in every event that has it. No public data exists yet, so nothing breaks.

### Step D: consent

1. `ConsentRules.shouldShowForm(consentInfoReady, adOffers, onHome, tappedAd, shownThisProcess)`: pure, as in 3.2.
2. In `AdMobAdHost.start`: request the status. Call `initializeOnce()` whenever `canRequestAds()` is true: right after the request call (true from an earlier run), in its success and failure callbacks, **and in the form's dismiss callback**. Remove the unconditional call and the form call from the update callback. The success callback also tells the view model that the status is ready. After a failure callback, allow a new request at the next resume.
3. Add a method that shows the form when the rule allows. The view model calls it on arriving at Home, on resume, and when the status-ready callback fires while Home is showing. `shownThisProcess` is set only when the form closes without an error. Never open a second form while one is opening or open.
4. Expose `consentPending` (ads enabled and `canRequestAds()` false) and `showConsentFormForTap(): Boolean` through `AdHost`, with defaults `false`. At the top of `watchRewardedVideo`, after the `adBusy` check and **before the fallback grant**: `if (adHost.consentPending) { if (!adHost.showConsentFormForTap()) toast(R.string.ad_not_ready_retry); return }`. `showConsentFormForTap` returns false when the status has not arrived or the form has already closed, so a tap always gets an answer.
5. Expose "privacy options required" and "show privacy options" through `AdHost` (with defaults, so other implementations still compile). Add the Settings row from 3.1.
6. Declare `buildConfigField("boolean", "UMP_EEA", "false")` in `defaultConfig` and override it in `debug` from the Gradle property `-PumpEea=true`. Apply `ConsentDebugSettings` with EEA geography only when `BuildConfig.DEBUG && BuildConfig.UMP_EEA` (emulators are test devices).

### Step E: production readiness

First make these changes:

1. `app/build.gradle.kts`: `versionCode = 11` or higher, and above every code already uploaded (testers' 1.0.6 is 10); `versionName = "1.1.0"`.
2. Release ad ids: in the `release` build type read `admobAppId`, `admobRewardedId`, `admobInterstitialId`, `admobBannerId` from the uncommitted `keystore.properties`; debug and `defaultConfig` keep Google's sample ids. If a key is missing, keep the sample id and print a Gradle warning, mark "sample id absent" as open in the self-check, and Ajay does not upload until it passes. No real id in any commit, spec, evidence file or log.
3. Add `app/google-services.json` to `.gitignore`. Ajay supplies the file on the build machine. It must list both `com.aweagle.arrowbloom` and `com.aweagle.arrowbloom.debug`, or the debug build fails.

Then tick the readiness checklist. **Never tap a real ad:** ad proofs use the debug build or sample ids.

**Gemini**
- [ ] `./gradlew :app:testReleaseUnitTest :app:lintRelease :app:bundleRelease --rerun-tasks`: 0 failures, 0 lint errors.
- [ ] The signed bundle passes `jarsigner -verify`, and `node ../BlockBloom/tools/check-16kb.js <aab>` passes (16 KB clean).
- [ ] Merged release manifest: list every permission in the self-check; `targetSdk` 36; `versionCode` and `versionName` as above.
- [ ] No eager rewarded or interstitial preload at cold launch, resume or Home (incident AB-002).
- [ ] Shop opens and scrolls in the release build, phone and tablet.
- [ ] Reminders (F03), on an emulator: clear a first Daily → permission sheet → allow → set a time → `adb shell dumpsys alarm` shows the alarms → change the emulator date so one fires → notification arrives → tap opens the app and logs `reminder_opened` → reboot → alarms are scheduled again. "Off" cancels them.
- [ ] 2× coins cannot be tapped while invisible (C02).
- [ ] Consent: the `-PumpEea=true` flows of section 9.
- [ ] Store screenshots (phone, 7" and 10") re-captured from this build with System UI demo mode (SELF-CHECK B4), using `tools/store-screenshots.js` / `tools/emulator/store-shots.sh`; no test-ad banner or debug label visible. Every number in the listing text matches the code (40,000 levels).
- [ ] Draft for Ajay: data safety answers from each vendor's published disclosure (AdMob and the three mediation networks, Firebase Analytics, Crashlytics, Performance, Messaging, Remote Config, Play Billing), and the matching privacy page text.
- [ ] The open items of `MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md` (four gates) and `active-bug-list.md` are checked against this release.

**Ajay** (Gemini cannot do these; list them as open in the self-check)
- [ ] Google has granted production access.
- [ ] Real AdMob app and unit ids in `keystore.properties`; `app-ads.txt` answers with HTTP 200.
- [ ] AdMob "Privacy & messaging" consent message, including the mediation partners (without it no form shows, and EEA players get no ads).
- [ ] Firebase project and `google-services.json` (without it every event is silently dropped).
- [ ] GA4 custom definitions, before the first upload: dimensions `mode`, `level`, `how`; metrics `seconds`, `cleared`, `total`, `hints`, `blocked`, `stars`, `revives`.
- [ ] Play Console declarations (data safety, contains ads, advertising ID) and the privacy page updated **before** the first 1.1.0 upload to any track.
- [ ] In-app products: after the two items above and production access, upload to internal testing, create the products, test with a licence tester, then promote.
- [ ] First public release of 1.1.0 limited to a few countries first (see section 11). Play offers a percentage only for an update, never for an app's first production publish. Every update after that is staged at **20%**.

## 6. Strings

New (English; add de, es, ja, ko, pt-rBR and tr; `AllStringsTranslatedTest` must pass):

| Key | English |
|---|---|
| `ad_choices` | Ad choices |

No key changes. Keys from U1–U5 arrive with step B; check them with those specs.

## 7. Settings, Remote Config and analytics

- **Settings:** the "Ad choices" row, only where required.
- **Remote Config:** no new keys. Banner and interstitial stay off.
- **Build flags:** `REMINDERS_ENABLED` true on this branch; `UMP_EEA` (debug only).
- **Prefs:** `board_ms_level`, `board_ms_daily` (Long).
- **Analytics:** names are under 40 characters. Text = dimensions, numbers = metrics. No personal data.

| Event | When | Text params | Number params |
|---|---|---|---|
| `level_start` (changed) | new Level board | `level` | none |
| `level_complete` (changed) | Level cleared | `level` | `stars`, `blocked`, `revives`, `seconds`, `cleared`, `total`, `hints` |
| `daily_complete` (changed) | Daily cleared | `level`, `mode` | `number`, `stars`, `blocked`, `revives`, `seconds`, `cleared`, `total`, `hints` |
| `level_failed` (changed) | last heart, either mode | `level`, `mode` | `revives`, `blocked`, `seconds`, `cleared`, `total`, `hints` |
| `revive_offered` (changed) | the fail sheet shows a revive | `level` | `attempt` |
| `board_restart` (new) | restart of an unfinished board | `level`, `mode` | `blocked`, `seconds`, `cleared`, `total`, `hints` |
| `board_leave` (new) | unfinished board left | `level`, `mode`, `how` (`home` or `background`) | `blocked`, `seconds`, `cleared`, `total`, `hints` |

`mode` is `level` or `daily`. `cleared` is arrows escaped; `total` is arrows on the board; `hints` is hints used on this board. One attempt can log `board_leave` more than once; `seconds` is cumulative, so analysis takes the largest.

## 8. Tests

| Test | Proves |
|---|---|
| `BoardTimerTest.countsOnlyWhileRunning` | stop, wait, start: the gap is not counted |
| `BoardTimerTest.stopTwiceDoesNotDoubleCount` | background after Home adds nothing |
| `BoardTimerTest.resumesFromSavedTime` | a restored run keeps its seconds |
| `BoardTimerTest.totalIncludesTheRunningPart` | a save made while running loses nothing |
| `BoardReportTest.textAndNumberTypes` | `level`, `mode`, `how` are text; the rest numbers |
| `BoardReportTest.dailyLevelIsNamedDaily` | the Daily sentinel level is never sent |
| `ConsentRulesTest.noFormBeforeThreeBoards` | day 0 and Levels 1–3 are clean |
| `ConsentRulesTest.noFormOverABoard` | only Home or an ad tap |
| `ConsentRulesTest.adTapAsksForForm` | no dead ad button |
| `ConsentRulesTest.adTapWithNoStatusShowsNotReady` | no status yet: no form, so the message shows |
| `ConsentRulesTest.onlyOncePerProcess` | no repeat |

Plus the whole existing suite (with the U1–U5 tests), `lintDebug` with 0 errors, the R8 release build and `AllStringsTranslatedTest`.

## 9. Prove it

Under `evidence/1.1.0/S9/`:
- `port-diff.txt`: the outputs of A.4 and B.6, `git log --oneline` of the ported commits, and which of U1–U5 had shipped.
- `u4/`, `u5/`: only for a spec built on this branch, the evidence its section 9 asks for.
- `tests.txt`: test counts, lint, release build.
- `shop-open.png`, `shop-scrolled.mp4`: release build, phone and tablet.
- `levels-40000.png`: Gardens showing the new count.
- `first-run.mp4`: fresh debug install with `-PumpEea=true` to the third clear: no form, no ad button, no prompt; then Home shows the form; after consent an ad loads without restarting the app.
- `ad-tap-before-consent.mp4`, `ad-choices.png`.
- `celebration-x2-360x640.png`, `celebration-early-taps.mp4` (test ad).
- `fail-sheet-ad-360x640.png`.
- `reminder.mp4`, `alarms.txt` (before and after reboot).
- `analytics.log`: logcat tag `ArrowAnalytics` from a debug run that starts, leaves, resumes, restarts, fails and clears a Level and a Daily, and watches one hint ad (no `board_leave` for it).
- `upgrade-from-1.0.6.mp4`: local release builds signed with the same key; progress and saved run kept.
- `release-checks.txt`: version, permissions, sample-id result, `jarsigner`, 16 KB.
- `data-safety-draft.md`.

## 10. Done when

- [ ] S9 started after 1.0.6 was on the testers' track
- [ ] Five commits ported; A.4 proof matches
- [ ] All of U1–U5 are on this branch; B.6 proof matches; no offline-only hiding came across; `REMINDERS_ENABLED` is true
- [ ] No consent form, ad button or prompt before 3 boards are cleared
- [ ] Ads requested only when `canRequestAds()` is true, and start right after consent
- [ ] Rewarded ads only, each by the player's tap; no ad offer before Level 3; ad button never bigger than its alternative
- [ ] The events of section 7 appear with the right types
- [ ] Every **Gemini** box of the step E checklist is ticked with its proof; every **Ajay** box is listed as open or done
- [ ] No real id, key or `google-services.json` in any commit
- [ ] Self-check (SELF-CHECK A1–A14, with A2's closed-testing date replaced by rule AB-001) written to `specs-1.1.0/reviews/S9-self-check.md` in the notes repo. In the A13 scan, hits for Google's sample publisher id `3940256099942544` are expected; any other publisher id fails
- [ ] Nothing uploaded

## 11. Risks and decisions

| Risk or choice | How it is handled |
|---|---|
| A conflict, or a 1.0.6 change that needs a file that differs | Keep this branch's SDK code; re-apply the logic by hand |
| Where real ad ids live | The uncommitted `keystore.properties` |
| Production access arrives later than planned | 1.1.0 waits; fixes for testers go to 1.0.x with no SDK |
| Ads or billing cannot be fully proven before upload | Test ads on an emulator; purchases on internal testing after production access and declarations; say "not verified" until then |
| The debug build sends analytics once `google-services.json` is present | Accept; filter the `.debug` app id in reports |

### Decisions for Ajay

Approved by Ajay on 26 Dec 2026 ("Go with all the defaults"): every default below is the decision.

| # | Question | Default |
|---|---|---|
| 1 | Play cannot stage an app's **first** production publish. How do we get a 20% release for 1.1.0? | **Release 1.1.0 itself as the first production build, in three countries first (India, New Zealand, Ireland). Watch crashes and the first-session events for two to three days, then add every other country. The offline 1.0.x is never published to production (standing recommendation of 10 Dec: the first public build is the monetised one). Every later update is staged at 20%.** Other choice: publish the last offline 1.0.x first, then 1.1.0 as a 20% update. |
| 2 | When does the consent form show, and is there an "Ad choices" row (not an audit finding)? | **On Home after 3 cleared boards, or on the first ad tap, never on first launch; build the row, because players need a way to change consent where Google requires the form.** |
| 3 | "Remove Ads" would remove only interstitials, which are off. | **Do not create `remove_ads` in the Console for 1.1.0; its row stays hidden.** |
| 4 | Found while reading, outside the audit: a coin and hint pack that reaches the app while no purchase is waiting (for example one completed outside the game) is consumed but not granted (`PlayBillingHost.handlePurchase`). | **Not in S9. Do not activate the three packs until a fix is agreed.** |
