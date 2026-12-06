# S2 · Sound, haptics and the praise voice

> **For Gemini**
>
> - **Design:** Arrow Bloom design PDF v4, approved by Ajay on 6 Dec 2026 (UI direction A changes no sound), pages
>   14–16 (Sound 1–3). Decisions D3, D4, D5 and D11.
> - **Branch:** `feat/v1.1-engagement-upgrade`.
> - **Order:** build after S1.
> - **Size:** L.

## 1. Why

Principle: every tap sounds good, and praise rewards accuracy, never speed. The voice climbs with a clean chain, crowns the clear and stays quiet the rest of the time, so it never wears out.

Most of the sound already exists in `MusicEngine`, synthesised and tuned to A minor pentatonic, and it stays. This spec adds four things:

- the praise ladder and its rules, as `PraiseDirector`, a pure Kotlin class;
- the new synthesised effects (star chimes, coin ticks, chest, fanfare and the rest);
- the recorded voice lines, the only audio files;
- three clean haptic types.

It also adds the 50/50 test that proves the voice is worth keeping on by default.

Delivers: F2 (chain and clear), F3 (silent on mistakes), F4 (clear praise), F10 (Voice praise switch), D3, D4 and D5.

## 2. Scope

**In**
- The event sound map (3.1).
- Haptics (3.2).
- `PraiseDirector` (3.3).
- The voice set and its production brief (3.4).
- The mix and ducking (3.5).
- `VoicePlayer`, a SoundPool wrapper.
- The `voice_on` default and the Remote Config test (3.6).
- `praise_shown` analytics.
- The Voice praise switch's behaviour. S1 built the row.

**Out**
- Where word art is drawn: S5 (praise zone), S7 (celebration and fail sheet), S4 (hero board).
- The animations on those screens.
- Board visuals: S3.

**Files**

| | Files |
|---|---|
| You own | `audio/MusicEngine.kt` (new synth calls), `audio/Feedback.kt` (haptic types), `audio/VoicePlayer.kt` (new), `engagement/PraiseDirector.kt` (new, pure Kotlin), `res/raw/voice_*.ogg` (new), `res/raw/VOICE-LICENCE.md` (licence terms, or `docs/voice-licence.md` if `res/raw` rejects the name) |
| You touch | `ui/GameViewModel.kt` (praise state, calls), `data/Prefs.kt` (`voiceBucket`), `monetize/AdRules.kt` (`KEY_VOICE_DEFAULT` in the Remote Config registry), `ArrowBloomApp.kt` (default map), `analytics/Analytics.kt` (constants) |

## 3. The design

### 3.1 Event sound map

Status "today" means it is already in the app; keep it as it is.

| Event | Sound | Haptic | Voice | Call |
|---|---|---|---|---|
| Press an arrow (finger down) | soft tick, 4 ms, very quiet | tick | none | `music.pressTick()` NEW, from S3's press-down |
| Escape | today's pluck: A minor pentatonic, pitch by column, +2 steps per chain. Add a **petal puff** (band-passed noise around 3 kHz, 8 ms attack, 80 ms decay, about 0.04 amplitude) | today's light buzz, growing with the chain | none | `escapeNote` (today) + `petalPuff()` NEW |
| Chain grows | music arpeggio denser (today, `setIntensity`) | none | none | today |
| Chain reaches 3 · 5 · 8 · 12 · 16 | **sparkle**: a quick 3-note upward run in the top octave | tick | Nice! · Great! · Excellent! · Awesome! · Unstoppable! (PraiseDirector) | `chainSparkle()` NEW |
| Blocked tap | today's low thud plus a **heart crack** (30 ms crackle). No buzzer. | double (today's waveform) | **none, ever** | `blockedThud()` + `heartCrack()` NEW |
| Hint | high ping (today) | tick | none | today |
| Board clear | today's rising run, stretched into a **1.2 s bloom swell** | heavy | by stars, or a special (3.3) | `bloomSwell()` NEW, replacing `bloomRun()` at the clear |
| Stars land (S7) | five rising chimes A4 C5 D5 E5 G5 (MIDI 69 72 74 76 79), soft bell, 180 ms each | tick each | none | `starChime(i)` NEW |
| Coins count up (S7) | odometer ticks (12 at most, evenly spread) and a final clink | none | none | `coinTick()`, `coinClink()` NEW |
| First clear ever | board clear | heavy | You did it! | |
| Daily Bloom clear | three-note bloom motif A4–E5–A5 | heavy | Brilliant! | `bloomMotif()` NEW |
| Streak reaches 7 · 30 · 100 | flame whoosh (filtered-noise sweep, 400 ms) | tick | On a roll! (7) · Amazing streak! (30, 100) | `flameWhoosh()` NEW |
| Clear after a revive | board clear | heavy | What a comeback! | |
| Garden complete (S7) | three-second fanfare: pentatonic arpeggio up, then a held A chord | heavy | Full bloom! | `fanfare()` NEW |
| Fail (S7 sheet) | two soft falling notes E4 → C4 | none | So close! (soft take) | `failNotes()` NEW |
| Chest opens | pop and shimmer: noise blip, then a 300 ms high pentatonic trill | tick | none | `chestPop()` NEW |
| UI button press | today: haptic from Press.kt | tick (today) | none | today |

All new sounds are synthesised in `MusicEngine`'s style, quantised to the same scale and mixed through the same voices. The only recorded files are the voice clips.

### 3.2 Haptics: three types only

| Type | Use | API 29+ | API 26–28 |
|---|---|---|---|
| `tick` | press, hint, star land, chain tier, chest, streak | `VibrationEffect.EFFECT_TICK` | one-shot 10 ms |
| `double` | blocked tap | today's waveform `0, 28, 50, 28` | same |
| `heavy` | board clear, first clear, Daily clear, comeback, garden complete | `EFFECT_HEAVY_CLICK` | one-shot 60 ms (today's `complete()`) |

The escape keeps today's growing light buzz, which is the core feel. Every call does both of these:

1. checks the in-app Haptics switch (today);
2. honours the system touch-feedback setting: on API 33+ use `VibrationAttributes.USAGE_TOUCH`; below that, check `Settings.System.HAPTIC_FEEDBACK_ENABLED`.

### 3.3 PraiseDirector: the rules (pure Kotlin, fully unit-tested)

The lines:

| Kind | Trigger | Line (English, D4) | Voice key |
|---|---|---|---|
| Chain | chain reaches 3 / 5 / 8 / 12 / 16 | Nice! / Great! / Excellent! / Awesome! / Unstoppable! | `nice` `great` `excellent` `awesome` `unstoppable` |
| Clear | 5★ / 4★ / 3★ / 1–2★ | Fabulous! / Excellent! / Great job! / Well done! | `fabulous` `excellent` `great_job` `well_done` |
| Special clear | first clear ever | You did it! | `you_did_it` |
| | garden complete | Full bloom! | `full_bloom` |
| | streak milestone on a Daily clear (7 / 30 / 100) | On a roll! / Amazing streak! / Amazing streak! | `on_a_roll` `amazing_streak` |
| | clear after a revive | What a comeback! | `what_a_comeback` |
| | Daily Bloom clear | Brilliant! | `brilliant` |
| Fail | the board is lost | So close! | `so_close` |
| Hero | the first hero-board escape on day 0 (S4) | Nice! | `nice` |

Rules, each one tested in section 8:

1. **One line at a time.** A new line may start no earlier than 2.5 s after the previous line started (`MIN_GAP_MS = 2500`).
2. **Waiting lines.** A line due within 2.5 s waits. A newer chain line **replaces** a waiting one, and a clear line replaces a waiting chain line. At most one line waits.
3. **Each tier once per board.** The chain resets on a blocked tap and can climb again, but a tier speaks once per board.
4. **Caps.** At most **3 chain lines** and **1 clear line** per board (`MAX_CHAIN_LINES = 3`).
5. **The final escape.** It produces no chain line; the clear line covers that moment.
6. **Silence.** Blocked taps, hints and menus are always silent. A blocked tap also **drops** a waiting chain line: no praise right after a mistake. Never a negative word.
7. **Clear priority** (one line): first clear ever > garden complete > streak milestone > comeback > Daily > stars.
8. **Takes.** Two takes per line. Pick at random, but never the same clip (line + take) twice in a row across the whole session.
9. **Clear voice timing.** The clear voice starts at the later of (a) the celebration's entrance and (b) the last line + 2.5 s. The word art shows with the celebration either way (S7).
10. **Word art never depends on the voice.** It shows whether the voice is on or off, the phone is muted or the media volume is 0. Only the **voice** follows Sound effects + Voice praise + media volume.

API (no Android types; the clock and Random are injected):

```kotlin
class PraiseDirector(private val random: Random = Random.Default) {
    fun onBoardStart()
    fun onChain(combo: Int, completesBoard: Boolean, nowMs: Long): PraiseLine?   // a line to show now, or null
    fun onBlocked()                                                               // drops a waiting chain line
    fun onClear(ctx: ClearContext, nowMs: Long): ScheduledLine                    // the line + when its voice may start
    fun onFail(nowMs: Long): PraiseLine
    fun onHeroEscape(firstEver: Boolean, nowMs: Long): PraiseLine?
    fun due(nowMs: Long): PraiseLine?                                             // a waiting line whose time has come
    fun nextDueAtMs(): Long?
}
data class PraiseLine(val text: String, val voiceKey: String, val take: Int, val kind: Kind, val tier: Int = 0)
data class ClearContext(val stars: Int, val firstClearEver: Boolean, val gardenComplete: Boolean,
                        val dailyStreakMilestone: Int?, val afterRevive: Boolean, val isDaily: Boolean)
data class ScheduledLine(val line: PraiseLine, val voiceAtMs: Long)
```

How `GameViewModel` uses it:
- Hold one `PraiseDirector`.
- Call `onBoardStart()` in `launchBoard`.
- In `onEscaped`, call `onChain(result.combo, result.isLevelCompleted, now)`.
- In `onBlocked`, call `onBlocked()`.
- When `nextDueAtMs()` is not null, schedule `delay(…)` then `due()`.
- In `finishBoard`, call `onClear(...)`.
- On the fail transition, call `onFail()`.
- For every line shown:
  - set `state.praise = PraiseUi(text, seq)` (chain and hero lines) or `outcome.praiseText` (clear);
  - `failPraise` for the fail sheet;
  - play the voice through `VoicePlayer`, when allowed;
  - log `praise_shown`.

Use `SystemClock.elapsedRealtime()` as `now`.

### 3.4 The voice set (D4, D5, D11)

- **Lines:** 15 lines × 2 takes = **30 clips**, about 0.4–1.0 s each, under 0.5 MB in total.
- **Keys:** `nice`, `great`, `excellent`, `awesome`, `unstoppable`, `fabulous`, `great_job`, `well_done`, `you_did_it`, `brilliant`, `on_a_roll`, `amazing_streak`, `what_a_comeback`, `full_bloom`, `so_close`.
- **Files:** `res/raw/voice_<key>_<take>.ogg`, take = 1 or 2.
- **Format:** OGG Vorbis, mono, 48 kHz, about 96 kbps, peak −1 dBFS, loudness matched across the set, leading silence trimmed to 10 ms.
- **Casting brief:**
  - one warm, upbeat **adult** voice: smiling, natural, never shouting;
  - **not a child, not a cartoon**, to keep the app clear of "made for children" signals (D11);
  - the same energy across the set; `so_close` softer and warm.
- **Source (D5):** a licensed AI voice with a commercial licence that covers in-app use in a paid or ad-supported game, worldwide, for the life of the app.
  - Make three sample voices, each saying "Excellent!", "Fabulous!" and "So close!".
  - Ajay picks one.
  - Keep the licence terms (provider, plan, date, what is allowed) in `VOICE-LICENCE.md`. No account names or keys.
- **Language (D4):** English voice and English word art in all seven languages. Word-art strings are `translatable="false"` and live in a separate `praise.xml`.

### 3.5 Mix

- While a voice clip plays, music ducks **8 dB** (×0.40): an 80 ms ramp down, and back up over 250 ms after the clip ends.
- Effects are not ducked.
- The voice sits about **2 dB above** effects.
  - Set the SoundPool volume once, by ear, on a Pixel 8 and the emulator.
  - Then fix it as a constant, `VOICE_GAIN`.
- Nothing clips: keep MusicEngine's limiter or headroom.
- When a new line plays, stop the current voice clip first.

### 3.6 Voice praise switch and the 50/50 test (D3)

**Default value of `voice_on`:**

- **Upgrading players** (any of `prefs.sessionCount > 0`, `levelsCleared > 0`, `firstOpenDay` before today, at the first 1.1.0 launch): `true`. The bucket is `legacy`.
- **New installs:**
  - read the Remote Config boolean `voice_default`; the in-code default is `true`;
  - the value is decided **once**, at the first praise moment or when Remote Config activates, whichever comes first;
  - store it in `voice_on` and set the bucket to `on` or `off`;
  - if Remote Config has not activated by the first praise moment, use the in-code default and set the bucket to `unassigned`. These users are left out of the analysis.
- After that, only the player changes `voice_on`, through Settings. A later Remote Config change never flips a player's switch.

**The experiment (Ajay sets it up in the Firebase console):**

- Firebase A/B Testing on Remote Config, `voice_default` = true / false, 50/50, new users (activation event `first_open`), 14 days.
- GA4 user property `voice_bucket` = on, off, legacy or unassigned, set once.

**What to read after 14 days, from BigQuery** (n beside every rate, bot-filtered):

- day-1 and day-7 retention;
- boards per session;
- the voice-off rate in session 1, per language: `settings_change` with `setting=voice, value=0, session=1`.

**Decision rule (Ajay decides; no app change is needed either way):**

- Keep voice on by default if retention is not worse **and** fewer than 1 in 4 new players turn it off in session 1.
- Otherwise set `voice_default=false` for new installs. Word art and the rising notes stay.

## 4. Today in the code (`85682bc`)

| Fact | path:line | Quoted line |
|---|---|---|
| The scale (A minor pentatonic, kept) | `app/src/main/java/com/aweagle/arrowbloom/audio/MusicEngine.kt:53` | `private val scale = intArrayOf(57, 60, 62, 64, 67, 69, 72, 74)` |
| The escape pluck by column and chain | `app/src/main/java/com/aweagle/arrowbloom/audio/MusicEngine.kt:111` | `fun escapeNote(combo: Int, column: Int, cols: Int) {` |
| Two steps per chain, capped | `app/src/main/java/com/aweagle/arrowbloom/audio/MusicEngine.kt:114` | `val shift = ((combo - 1).coerceAtLeast(0) * 2).coerceAtMost(12)` |
| The clear run (to stretch) | `app/src/main/java/com/aweagle/arrowbloom/audio/MusicEngine.kt:126` | `fun bloomRun() {` |
| Escape haptic grows with the chain | `app/src/main/java/com/aweagle/arrowbloom/audio/Feedback.kt:36` | `fun escape(combo: Int) = buzz(16L + (combo - 1).coerceIn(0, 6) * 4L)` |
| Blocked double buzz (kept as `double`) | `app/src/main/java/com/aweagle/arrowbloom/audio/Feedback.kt:44` | `v.vibrate(VibrationEffect.createWaveform(longArrayOf(0, 28, 50, 28), -1))` |
| Clear buzz (becomes `heavy`) | `app/src/main/java/com/aweagle/arrowbloom/audio/Feedback.kt:48` | `fun complete() = buzz(60)` |
| Where an escape sounds | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:498` | `music.escapeNote(result.combo, result.arrow.head.col, e.board.cols)` |
| Where a blocked tap sounds | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:543` | `music.blockedThud()` |
| Where the clear sounds | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:622` | `music.bloomRun()` |
| Remote Config defaults live here | `app/src/main/java/com/aweagle/arrowbloom/ArrowBloomApp.kt:60` | `setDefaultsAsync(` |
| User properties are supported | `app/src/main/java/com/aweagle/arrowbloom/analytics/Analytics.kt:17` | `fun setUserProperty(key: String, value: String) {}` |
| Session counter to detect upgrades and session 1 | `app/src/main/java/com/aweagle/arrowbloom/data/Prefs.kt:192` | `var sessionCount: Int` |

## 5. Build steps

1. **`PraiseDirector`** (`engagement/PraiseDirector.kt`). Build the pure class in 3.3, with its tests first.
2. **Haptics** (`Feedback.kt`). Add `tick()` and `heavy()`, and route `blocked()` through `double`. Add the system touch-feedback check (3.2). `press()` and `tap()` become `tick()`.
3. **Synth** (`MusicEngine.kt`). Add every NEW call in 3.1, plus `duck(db: Float, downMs: Int, upMs: Int)` and `unduck()`.
   - No allocation per sample.
   - Reuse the note queue (`enqueue`).
   - Every new sound must be quieter than or equal to today's escape at combo 1. Check by ear and with a peak meter on a capture.
4. **`VoicePlayer`** (`audio/VoicePlayer.kt`).
   - One `SoundPool` (`maxStreams = 1`, `USAGE_GAME`, `CONTENT_TYPE_SPEECH`).
   - Load all 30 clips on a background dispatcher at app start; track the loaded ids.
   - `play(key, take)` does nothing when the clip is not loaded yet, or when the gate is closed: `soundOn && voiceOn`.
   - It ducks the music for the clip's length. Store the lengths with the clips: a generated `VoiceDurations.kt` from the files.
   - `release()` in `onCleared`.
5. **View model.** Add `praise: PraiseUi?` and `failPraise: String?` to `GameUiState`; `Outcome` gets `praiseText: String` and `praiseVoiceAtMs: Long`.
   - Wire the calls in 3.3.
   - Replace `music.bloomRun()` with `music.bloomSwell()`, started at the **last escape**: S3's clear cascade begins there. `finishBoard` no longer plays it.
   - Call `heartCrack()` and `chainSparkle()` at the right moments.
   - `onArrowPressed(id)`, for S3, plays `pressTick()` and `tick()`.
6. **Remote Config and defaults** (3.6). Add `KEY_VOICE_DEFAULT = "voice_default"` and `DEFAULT_VOICE_DEFAULT = true` to `AdsRules`, and add them to the defaults map.
   - Prefs: `voiceBucket` (`voice_bucket`, default `""`).
   - On first decision, set the GA4 user property `voice_bucket`.
7. **Settings row behaviour.** Use S1's row; `toggleVoice()` flips `voice_on` and stops any playing clip.
8. **Clips.** Commit the 30 clips once Ajay has picked the voice.
   - Until then, use generated placeholder clips: a 200 ms soft chime per key, in the same format.
   - The build must never depend on the real clips being present.

## 6. Strings

| Key | English | Translate |
|---|---|---|
| `praise_nice` | Nice! | **no** (D4) |
| `praise_great` | Great! | no |
| `praise_excellent` | Excellent! | no |
| `praise_awesome` | Awesome! | no |
| `praise_unstoppable` | Unstoppable! | no |
| `praise_fabulous` | Fabulous! | no |
| `praise_great_job` | Great job! | no |
| `praise_well_done` | Well done! | no |
| `praise_you_did_it` | You did it! | no |
| `praise_brilliant` | Brilliant! | no |
| `praise_on_a_roll` | On a roll! | no |
| `praise_amazing_streak` | Amazing streak! | no |
| `praise_what_a_comeback` | What a comeback! | no |
| `praise_full_bloom` | Full bloom! | no |
| `praise_so_close` | So close! | no |

- Put them in `res/values/praise.xml`, each with `translatable="false"`.
- `PraiseDirector` stays pure: it returns keys, and the view model maps a key to its string.
- `AllStringsTranslatedTest` must skip non-translatable strings. Check that it does.

## 7. Settings, Remote Config and analytics

| Kind | Key | Default | Notes |
|---|---|---|---|
| Pref | `voice_on` (created in S1) | upgrades `true`; new installs from Remote Config | decided once (3.6) |
| Pref | `voice_bucket` | `""` | on, off, legacy or unassigned |
| Remote Config | `voice_default` | `true` (in code) | fail-open: no Firebase means the in-code default |
| User property | `voice_bucket` | none | set once |
| Event | `praise_shown` | none | `kind` (chain, clear, special, fail, hero), `line` (voice key), `tier` (3, 5, 8, 12, 16, or 0), `voice` (1 if the voice played, else 0), `level` |

`settings_change` for `voice` comes from S1.

## 8. Tests

`PraiseDirectorTest`, with an injected clock and a seeded Random. The case names are listed here:

- `chainLineAtEachTier`: crossing 3, 5 and 8 gives Nice, Great and Excellent.
- `noSecondLineWithin2499ms_butAt2500ms`: the boundary.
- `newerChainLineReplacesWaiting`.
- `clearReplacesWaitingChain`.
- `eachTierOncePerBoard_evenAfterReset`.
- `maxThreeChainLinesPerBoard`.
- `finalEscapeGivesNoChainLine`.
- `blockedDropsWaitingAndIsSilent`.
- `clearPriority`: first clear > garden > streak > comeback > daily > stars.
- `starsMapping`: 5→Fabulous, 4→Excellent, 3→Great job, 2→Well done, 1→Well done.
- `streakMilestones`: 7→On a roll, 30 and 100→Amazing streak, 8→none.
- `neverSameClipTwiceInARow`: over 1,000 seeded picks.
- `clearVoiceAt`: max(now, last + 2500).
- `onBoardStartResetsCountersButNotLastClip`.
- `heroLineOnlyFirstEver`.

Other tests:

- `VoiceDefaultTest` (pure `decideVoiceDefault(isUpgrade, rcActivated, rcValue)`):

  | Case | Result |
  |---|---|
  | upgrade | true, legacy |
  | new, Remote Config true | true, on |
  | new, Remote Config false | false, off |
  | new, not activated | true, unassigned |

- `HapticRulesTest`: the pure mapping from event to type covers every row of 3.1.

## 9. Prove it

Save to `evidence/1.1.0/S2/`:

- `sound-map.mp4`: a screen recording with sound on a Pixel 8 AVD. Level 1 clear, a chain to 8, a blocked tap, a hint, a 5★ clear, a fail and a revive clear.
- `praise-log.txt`: the `praise_shown` events from DebugView or logcat for the same run, with the timestamps, showing the 2.5 s rule.
- `voice-samples/`: the three candidate voices (`sample-a.ogg`, `sample-b.ogg`, `sample-c.ogg`), for Ajay to pick.
- `settings-voice-off.png`: Voice praise off. The word art still shows: screenshot of "Excellent!" in the praise zone with the voice off.

Also check:

- **Muted phone:** word art shows and no voice plays.
- **TalkBack on:** the voice does not talk over TalkBack. When `AccessibilityManager.isTouchExplorationEnabled`, the voice is skipped and the word art is announced politely (S1 `WordArt` `announce`).
- **Performance:** no audio glitches (underruns) during a 16-chain on a mid-range AVD. SoundPool loading happens off the main thread: StrictMode shows no disk reads on main.

## 10. Done when

- [ ] Everything in 3.1–3.6 behaves as written; the voice rules pass the tests.
- [ ] The placeholder clips or the real clips are in; the licence file is in when the real ones are.
- [ ] Unit tests are green: `PraiseDirectorTest`, `VoiceDefaultTest`, `HapticRulesTest`, and every existing test.
- [ ] `AllStringsTranslatedTest` is green, lint shows 0 errors, and the R8 release build is OK. The clips are not stripped: check the `res/raw` keep rules.
- [ ] The evidence in 9 is saved.
- [ ] Journal entry written and pushed.
- [ ] The self-check ([`SELF-CHECK.md`](SELF-CHECK.md)) passed and is in `reviews/S2-self-check.md`, and you told Ajay: "S2 done,
  self-check passed, and three voice samples to pick from".

## 11. Risks and decisions (the default in bold is approved: Ajay, 6 Dec)

| Question or risk | Decision |
|---|---|
| With the cap of 3 chain lines, a player who chains to 16 hears Nice, Great and Excellent but never Unstoppable. | **Keep the approved cap. Read `praise_shown` tiers in the test. If tiers 12 and 16 never show, Claude proposes changing the constant.** |
| An AI voice licence that forbids games or needs credit. | **Pick a provider whose commercial plan allows in-app use without credit. If credit is required, add one line to Settings › Help and more, with Ajay's OK.** |
| Remote Config has not activated on the first launch. | **The in-code default (on), with bucket `unassigned`, so the test stays clean.** |
| Voice feels too loud on small phone speakers. | **Lower `VOICE_GAIN` until it sits just above the effects. Never boost past the clip's peak.** |
| A long garden fanfare (3 s) delays the next tap. | **It never blocks input: the celebration buttons work at once and a tap skips the choreography (S7).** |
