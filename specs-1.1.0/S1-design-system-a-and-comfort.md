# S1 · Design system A, comfort settings and the Settings screen

> **For Gemini**
>
> - **Design:** Arrow Bloom design PDF v4, approved by Ajay on 6 Dec 2026, UI direction A. See pages 17 (UI kit), 23 (quality), 25–26 (UI direction A) and the Settings screen on page 21.
> - **Changed 6 Dec (evening):** Ajay chose direction A, so this spec is redrawn in A. The B values (white board card, labelled buttons, gold word art, glass buttons) are gone.
> - **Branch:** `feat/v1.1-engagement-upgrade`.
> - **Order:** build this first. Every later spec uses these components.
> - **Size:** L.

## 1. Why

Every screen in 1.1.0 must look like one product, in direction A (closest to the screenshots): a near-white page with a trace of the garden tint, the board straight on the page, white cards without borders, soft tinted chips, round 64 dp icon buttons, orange word art, and a full-screen celebration in the garden's own colour.

This spec builds that kit once, in one package. S2–S8 then only compose it. It also delivers three of F10's settings, so everyone can play comfortably at any age:

- **Reduce motion** and **Larger text** (D9);
- the **Voice praise** switch (S2 wires the sound behind it);
- the redesigned Settings screen.

Principle: readable at 70, stylish at 17.

## 2. Scope

**In**

- Garden-derived colour tokens (`GardenTheme`).
- The type scale and the bundled Nunito font.
- Shapes, elevation and touch rules.
- All shared components listed in 5.3.
- Comfort plumbing: `LocalComfort` and motion helpers.
- The Settings screen (F10).
- The prefs `voice_on`, `reduce_motion` and `larger_text`.

**Out, and which spec owns it**

| What | Owner |
|---|---|
| Voice playback, the Remote Config default for `voice_on`, PraiseDirector | S2 |
| Board drawing and `ClearedGardenBoard` | S3 |
| Home | S4 |
| Game top bar, chips row and dock layout; navigation | S5 |
| Reminder time and the notification rules | S6 |
| Celebration and fail screens | S7 |
| Tablet layout | S8 |

**Files you own**

- New package `ui/design/`:
  - `GardenTheme.kt`
  - `Type.kt`
  - `Comfort.kt`
  - `Components.kt`, which may be split into `Pills.kt`, `Chips.kt`, `Glyphs.kt`, `Celebration.kt` and `Progress.kt`
- `ui/theme/Theme.kt`
- `ui/screens/SettingsScreen.kt`
- `res/font/nunito_black.ttf` (new)
- `app/src/main/assets/licenses/OFL-Nunito.txt` (new)

**Files you touch**

- `ui/theme/Color.kt`: additive only, keep every palette.
- `ui/components/Widgets.kt`: old widgets become thin wrappers or are deleted once unused.
- `data/Prefs.kt`: 3 new keys.
- `ui/GameViewModel.kt`: 3 state fields, 3 toggles, the `settings_change` event.
- `MainActivity.kt`: provide `LocalComfort`, the font scale and `LocalGardenTheme` at the root.
- `res/values*/strings.xml`.

## 3. The design

The design PDF draws every mock-up at 1 CSS px = 1 dp, with font px = sp. The source is `ui-ux-2026-12/src/kit.js`. Images: `img/settings.png` for this screen; the components in use are on `img/board.png`, `img/home.png` and `img/outcome.png`.

### 3.1 Colour: one garden, derived tokens

Keep `Color.kt` as it is: Paper, Ink, the hearts, stars and petals, and all `Palettes`. Add:

```kotlin
fun mix(a: Color, t: Float, b: Color = Color.White): Color  // per sRGB channel: round(a*t + b*(1-t)), opaque
@Immutable data class GardenTheme(
    val tintTop: Color, val tintBottom: Color, val accent: Color,
    val pageTop: Color,         // mix(tintTop, .6)              page gradient top: a trace of the garden tint
    val hairline: Color,        // mix(accent, .16)              dividers where one is needed (A's cards and chips have none)
    val celebrationTop: Color,  // mix(accent, .90)              celebration gradient top
    val celebrationDeep: Color, // mix(accent, .80, #0B1640)     celebration gradient bottom
    val petals: List<Color>,
)
fun GardenPalette.theme(): GardenTheme
val LocalGardenTheme = staticCompositionLocalOf { Palettes.MEADOW.theme() }
```

Expected values. The unit tests use these, which are exact outputs of the design kit:

| Garden | pageTop | hairline | celebrationTop | celebrationDeep |
|---|---|---|---|---|
| LAGOON (tint `#E2EEFD`, accent `#2563EB`) | `#EEF5FE` | `#DCE6FC` | `#3B73ED` | `#2054C9` |
| MEADOW (tint `#E6F4E9`, accent `#237A4B`) | `#F0F8F2` | `#DCEAE2` | `#39875D` | `#1E6649` |

Direction A also has three fixed colours, the same in every garden. Add them to `Color.kt`: `WordArtRim` `#B8400E`,
`PraiseOrangeTop` `#FFC98A` and `PraiseOrangeBottom` `#F25A2C`. Board dots keep today's `DotColor` (S3).

Where each colour goes:

- **Screen ground:** a vertical gradient from `pageTop` to white, reaching white at 55% of the height.
- **Cards:** white, with no border. The board has no card: it sits straight on the page (S5).
- **Chips, capsules and soft buttons:** accent at 8% over the page, with no border.
- **Accent:** only what matters, which is pressed, hint, the primary button, the active tab, Hot chips and the garden line under the level. Never decoration.
- **Word art:** orange in every garden (3.4).
- **Celebration ground:** `celebrationTop` at 0%, `accent` at 40%, `celebrationDeep` at 100%.
- **Daily Bloom:** uses `Palettes.DAILY` the same way.

### 3.2 Type

| Role | Font | Size (sp) | Weight | Notes |
|---|---|---|---|---|
| Word art (S2/S5/S7) | Nunito | 33–58, from the width rule in 3.4 | 900 | English only (D4), so Latin glyphs are enough |
| Big numbers (coins amount, "29/30", star totals, odometer) | Nunito | 20–30 | 900 | digits only |
| Screen title ("Settings", "Gardens") | Roboto (system) | 20 | Black | translated, so not Nunito |
| HUD "Level 47" | Roboto | 24 | Black | S5 |
| Garden line ("Lagoon · 7 of 20") | Roboto | 14 | SemiBold, accent | S5 |
| Button | Roboto | 18 (primary) / 16 | ExtraBold | |
| Chip | Roboto | 16 | ExtraBold | digits with `tnum` |
| Body | Roboto | 16 | Normal | |
| Secondary | Roboto | 14 | Medium / Normal | colour `TextSecondary` |
| Label caps ("GARDEN 3 · LAGOON") | Roboto | 12 | ExtraBold, letter-spacing 0.09 em, uppercase | the smallest text anywhere |

- The mock-ups use Inter for UI text and Nunito for titles. On Android, all UI text is Roboto (system), so Japanese and Korean render correctly.
- Never anything under 12 sp. Counters use `fontFeatureSettings = "tnum"`.
- Bundle **Nunito Black** as a static TTF (`res/font/nunito_black.ttf`, SIL OFL 1.1 from Google Fonts). Put its licence text in `assets/licenses/OFL-Nunito.txt`.
- woff2 does not load on Android, so do not reuse the PDF's woff2 file.
- `Type.kt` exposes `NunitoBlack: FontFamily` and `BloomTypography`, a Material3 `Typography` with the sizes above. `ArrowBloomTheme` passes it to `MaterialTheme(typography = …)`.

### 3.3 Shape, elevation and touch

| Rule | Value |
|---|---|
| Cards | 20 dp corners, white, **no border**, shadow `elevation 8 dp` with `ambientColor = spotColor = accent @ 8%` |
| Board (S5 places it) | **no card**: straight on the page, 12 dp side margins on phones |
| Chips and capsules | 40 dp high, 12 dp corners, accent @ 8% fill, no border, no shadow |
| Bottom sheet / dialog | 32 dp corners, white, padding 18/20/16 dp, shadow 20 dp black @ 30%, scrim `#1D2A4D` @ 50% |
| Primary pill | 56 dp high, 28 dp radius |
| Other pills | 48 dp |
| Celebration "Next" pill | 56 dp |
| Touch targets | 48 dp or more everywhere (`Modifier.bloomTouchTarget()`); game dock: three 64 dp icon buttons, 36 dp apart |
| Screen margin | 20 dp; 4 dp grid; the main action in the thumb half of the screen |

Shadow colours are tinted only on API 28+. On API 26–27 they stay grey, which is accepted.

### 3.4 Components: the visual contract (kit.js → Compose)

| Component | Signature (Kotlin) | Visual (dp / sp) | States and motion |
|---|---|---|---|
| `BloomCard` | `(modifier, padding: Dp = 16.dp, content: @Composable ColumnScope.() -> Unit)` | as Cards in 3.3 | none |
| `CapsulePill` | `(icon: @Composable () -> Unit, text: String, onClick: (() -> Unit)?, modifier)` | 40 dp high, 12 dp radius, fill accent @ 8%, no border, no shadow, padding start 9 / end 13, gap 6, Roboto 15 sp ExtraBold | press scale (Press.kt) |
| `BloomChip` | `(style: ChipStyle = Normal, modifier, leading: (@Composable () -> Unit)? = null, text: String)`; `enum ChipStyle { Normal, Hot, Muted }` | 40 dp min height, **100 dp min width with the content centred**, 12 dp radius, padding 9/11, gap 5, fill accent @ 8%, **no border, no shadow**, Roboto 16 sp ExtraBold Ink. **Hot:** accent fill, white text, shadow 14 dp accent @ 28%, no halo. **Muted:** fill Ink @ 5%, text `TextSecondary`. | Hot→Normal crossfade 200 ms. `pop()`: scale 1→1.15→1, 220 ms spring (S5 calls it on each chain step). Reduce motion: no pop. |
| `HeartsRow` | `(full: Int, of: Int = 3, size: Dp = 26.dp, breakingIndex: Int = -1)` | the kit heart path in a 24 viewBox; full `HeartRed` with a white highlight ellipse (centre 7.4, 8.4; radii 2.2 × 1.4; −38°; alpha .5); empty `HeartEmpty`; gap 4 dp | **Breaking:** the two halves split (±2.4, +1.4 in viewBox units, rotate ∓16°) with three short crack strokes, over 320 ms, then settle to empty. **Gained** (`full` rises after a revive): scale 0→1.2→1, 300 ms. Reduce motion: 150 ms crossfade. Semantics: "2 of 3 hearts". |
| `RoundAction` | `(icon: ImageVector, contentDescription: String, onClick, modifier, badge: Int? = null, glowing: Boolean = false, enabled: Boolean = true)` | 64 dp white circle, icon 28 dp in accent, shadow 16 dp accent @ 16%. **No visible label:** `contentDescription` names the button for TalkBack (S5 gives the strings). **Badge:** min 26 dp, 13 dp radius, accent fill, white 14 sp ExtraBold, 2 dp white border, offset (+6, −6) from the top-right corner. | **Glowing:** inset 3 dp accent ring plus two halo rings (8 dp at 13%, 16 dp at 6%); the halo breathes 0.6→1.0 alpha over 1.6 s, repeating. Reduce motion: static halo. Disabled: alpha 0.4. |
| `WordArt` | `(text: String, modifier, maxSize: Dp = 58.dp, maxWidth: Dp = 330.dp, rim: Color = WordArtRim, fill: Brush = PraiseOrange)` | Nunito 900. Size = `min(maxSize, floor(maxWidth / (len × 0.58 + 0.7)))`. Three layers: (1) rim: text filled and stroked with `rim`, stroke = size × 0.24, round joins, offset y +size × 0.075; (2) white stroke, size × 0.15, round joins; (3) fill `PraiseOrange` = vertical gradient `PraiseOrangeTop` `#FFC98A` at 0 to `PraiseOrangeBottom` `#F25A2C` at 1.0. The rim is `WordArtRim` `#B8400E` everywhere: on the page and on a celebration. Drop shadow 9 dp `#1D2A4D` @ 22%, y +5. | **Enter:** scale 0.6→1.08→1.0 (spring, damping 0.5, stiffness 400) with alpha 0→1 over 120 ms; hold 1,100 ms; fade out 250 ms. Reduce motion: fade 150 ms in, hold, fade 150 ms out. Sized in **dp**, so Larger text does not change it (it is a picture with its own width rule). |
| `StarArc` | `(filled: Int, landed: Int = 5, scale: Float = 1f)` | five stars of 34, 42, 50, 42, 34 dp; y offsets 16, 6, 0, 6, 16; rotations −14, −7, 0, 7, 14°; 2 dp apart. Star on: gradient `#FFE766`→`#FFAE00`, white stroke 1.5/24 of its size, a `#0F2F86` @ 35% copy offset +1.3/24 below, white glint stroke. Off: `#E9EDF5`→`#C9D0DE`. | A star appears when `index < landed`: scale 0→1.25→1.0 over 280 ms (spring). S7 raises `landed` every 120 ms. Reduce motion: fade 150 ms. Semantics: "4 of 5 stars". |
| `ChestIcon` | `(size: Dp, open: Boolean = false)` | kit `chest()`: body `#FFC94D`, lid `#FFB400`, outline `#7A4E00` at 1.5/24, white lock plate | Open: lid rotates −28° around its back hinge, 240 ms. Reduce motion: swap. |
| `MiniFlower` / `ArrowGlyph` | `(size: Dp, petal = PetalPink, core = PetalGold)` / `(size: Dp, color: Color)` | kit `miniFlower()` (5 ellipses rx 3.9, ry 5.5 at cy 6.7 rotated 72°, core r 3.3) and `arrowGlyph()` (2.8 stroke, round cap) in a 24 viewBox | none |
| Pills | `PrimaryPill`, `SoftPill`, `OutlinePill`, `GhostButton`, `WhitePill`, `OutlineOnColour`, `TextAction`: each `(text, onClick, modifier, leading: ImageVector? = null, enabled = true)` | **Primary:** 56 dp, accent fill, white 18 sp ExtraBold, shadow 18 dp accent @ 28%. **Soft:** 48 dp, fill accent @ 8%, Ink 16 sp, no border, no shadow. **Outline:** 48 dp white, accent 16 sp, 2 dp accent border. **Ghost:** 48 dp transparent, `TextSecondary` 16 sp. **White** (on a celebration): 56 dp, 28 dp radius, white, accent 19 sp ExtraBold, shadow 22 dp `#081C3C` @ 30%. **OutlineOnColour** (2× coins on a celebration): 44 dp high with a 48 dp touch target, 22 dp radius, no fill, 2 dp white @ 85% border, white 16 sp Bold, icon 18 dp. **TextAction** (Replay, Home and Share on a celebration): icon 18–20 dp and white 16 sp Bold, no fill, text shadow `#051428` @ 35%, 48 dp touch target. | Press scale from Press.kt. Disabled: alpha 0.4, no shadow. |
| `CelebrationBackground` | `(modifier, center: DpOffset = DpOffset(180.dp, 380.dp), theme: GardenTheme = LocalGardenTheme.current)` | Gradient as in 3.1. **Rays:** 12 ellipses (rx alternating 54/40 dp, ry 260 dp) centred 260 dp above `center`, white at 6.5% / 4%, rotated i·30°+15° around `center`. **Glow:** radial, r 200 dp, white 26%→6% at 55%→0. **Petals:** the 16 positions and two white deco flowers of kit `burst()`. | Rays turn 360° in 60 s. Petals drift +12 dp and sway ±6° over 4 s loops, out of phase. Reduce motion: everything static. Draw with `drawWithCache` and no allocation per frame. |
| `PetalSprinkle` | `(modifier, trigger: Long)` | kit `sprinkle()`: 6 petals and 2 deco flowers in a 360 × 100 dp box, top −14 dp around the word art | On each new `trigger`, burst outward 400 ms, then fade 600 ms. Reduce motion: fade only. |
| Progress | `BloomProgressBar(fraction, color = accent)`, `GoldProgressBar(fraction)`, `ProgressRing(fraction, size = 64.dp, label: String)` | **Bars:** 10 dp high, 5 dp radius; track `SurfaceBorder` (Bloom) or white @ 25% (Gold); Gold fill `#FFD866`→`#FFB400`. **Ring:** stroke 7 dp, track `SurfaceBorder`, accent arc with round cap from 12 o'clock; label Nunito 900 at 0.24 × size. | Fill animates 600 ms, FastOutSlowIn; Reduce motion: 150 ms |
| `BloomToggle` | `(checked: Boolean, onCheckedChange: (Boolean) -> Unit, enabled = true)` | track 52 × 32 dp, 16 dp radius, off `SurfaceBorder`, on accent; thumb 24 dp white with a 1 dp shadow, 4 dp inset | thumb slides 150 ms. The whole row is the touch target. |
| `SegmentedTabs` | `(options: List<String>, selected: Int, onSelect: (Int) -> Unit)` | 48 dp, 24 dp radius, accent @ 8% fill, 4 dp padding; selected segment white with a shadow 6 dp accent @ 16%, Ink 15 sp Bold; the others `TextSecondary` | selection slides 200 ms; Reduce motion: instant |
| `SettingsRow` | `(icon: ImageVector, label: String, isNew: Boolean = false, value: String? = null, trailing: (@Composable () -> Unit)? = null, onClick: (() -> Unit)?)` | 56 dp min height, padding 0/4, icon 24 dp `TextSecondary`, gap 14, label 16 sp Medium, a 1 dp Ink @ 7% line under it. **NEW badge:** 10 sp ExtraBold white on `HeartRed`, 8 dp radius, padding 3/6, 6 dp after the label. | none |
| `BloomNavBar` | `(items: List<NavItem>, selected: Screen, onSelect: (Screen) -> Unit)` | 96 dp high including the gesture inset, white, no border, a 1 dp Ink @ 6% line on top and no shadow; items 68 dp wide; icon in a 60 × 32 dp pill (16 dp radius); label 12.5 sp SemiBold. **Active:** accent, ExtraBold, pill fill accent @ 12%. | pill fades in 150 ms. S5 wires it; S4 decides when it shows. |
| Touch | `Modifier.bloomTouchTarget()` | `minimumInteractiveComponentSize()`, or 48 dp min on both axes | none |

### 3.5 Comfort (D9, F10)

```kotlin
@Immutable data class Comfort(val largerText: Boolean, val reduceMotion: Boolean)
val LocalComfort = staticCompositionLocalOf { Comfort(largerText = false, reduceMotion = false) }
@Composable fun <T> bloomSpring(): AnimationSpec<T>            // spring, or tween(150) when reduceMotion
@Composable fun <T> bloomTween(ms: Int): AnimationSpec<T>      // tween(ms), or tween(150) when reduceMotion
```

**Reuse, don't duplicate.** `LocalReduceMotion` already exists, in `ui/Press.kt`. ArrowCanvas, Dialogs and Home read it.
- Keep it, and provide it from `comfort.reduceMotion`, so every existing caller gets the effective value with no change.
- Today `MainActivity` reads the system scale only once, in `onCreate`. Move that into the view model state and refresh it at every `ON_RESUME`.

**Larger text: ×1.2.**

- When on, provide `LocalDensity` with `fontScale = system fontScale × 1.2f` at the root.
- dp sizes do not change. Word art (dp) and the board are unaffected.
- No text sits in a fixed-height box. Use `heightIn(min = …)`, so chips and rows grow.
- Layouts must survive Larger text at system font 1.0, and system font 2.0 with Larger text off. Check both on the emulator.

**Reduce motion: the user's switch OR the system's "remove animations"** (`Settings.Global.ANIMATOR_DURATION_SCALE == 0f`).

- Read the system value again at every `ON_RESUME`.
- While the system forces it, the row shows the switch on and disabled, with the sub-line "On in system settings".
- When on:
  - every animation becomes a 150 ms fade;
  - no bounce, no shake: the blocked arrow gets a red outline instead (S3);
  - no ray rotation or petal drift;
  - no star or heart springs;
  - word art fades.

### 3.6 The Settings screen (F10, `img/settings.png`)

The top bar holds a 48 dp back button and the title "Settings". Below it, four sections, each under a label-caps header in the accent colour, with rows as `SettingsRow`:

| Section | Row | Control | Notes |
|---|---|---|---|
| Sound | Sound effects | toggle | existing `soundOn` |
| | Music | toggle | existing `musicOn` |
| | Voice praise | toggle | NEW badge; `voiceOn`. S2 decides its default and wires playback. Shown only when Sound effects is on; otherwise disabled with the sub-line "Turn on Sound effects first". |
| Comfort | Haptics | toggle | existing `hapticsOn`; the label becomes "Haptics" |
| | Reduce motion | toggle | NEW badge |
| | Larger text | toggle | NEW badge |
| Reminders | Daily Bloom reminder | toggle today | S6 turns it into a time value with a sheet. Keep the current permission and blocked handling. |
| Help and more | How to play | opens the existing How to play dialog | |
| | Language | system per-app language (API 33+ only, as today) | shows the current language name as its value |
| | Rate Arrow Bloom | as today | |
| | Privacy policy | as today | |

Under the sections, keep the offline note, which already shows only when ads and analytics are both off, and the version footer.

- The **NEW** badges show until the player first opens Settings after updating to 1.1.0. Then they are hidden for good (pref `settings_new_seen`).
- Ground: the current garden's tint, `LocalGardenTheme`; rows sit on the tint, as in the mock.

## 4. Today in the code (`85682bc`)

| Fact | path:line | Quoted line |
|---|---|---|
| A palette has no derived tones | `app/src/main/java/com/aweagle/arrowbloom/ui/theme/Color.kt:37` | `data class GardenPalette(` |
| Twelve gardens plus Daily, kept as they are | `app/src/main/java/com/aweagle/arrowbloom/ui/theme/Color.kt:59` | `val ALL = listOf(MEADOW, ORCHARD, LAGOON, DUSK, AURORA, SAKURA, BAMBOO, TERRACOTTA, LAVENDER, AMBER, MOONLIGHT, INFINITE)` |
| The theme has no typography | `app/src/main/java/com/aweagle/arrowbloom/ui/theme/Theme.kt:28` | `MaterialTheme(colorScheme = LightColors, content = content)` |
| Cards are 22 dp with a grey border | `app/src/main/java/com/aweagle/arrowbloom/ui/components/Widgets.kt:58` | `shape = RoundedCornerShape(22.dp),` |
| Primary button is 54 dp | `app/src/main/java/com/aweagle/arrowbloom/ui/components/Widgets.kt:120` | `modifier = modifier.fillMaxWidth().height(54.dp),` |
| Toggle rows have 10 dp vertical padding | `app/src/main/java/com/aweagle/arrowbloom/ui/components/Widgets.kt:153` | `Row(Modifier.padding(horizontal = 16.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {` |
| Press feedback exists (keep it) | `app/src/main/java/com/aweagle/arrowbloom/ui/Press.kt:36` | `private const val PRESSED_SCALE = 0.945f` |
| The press haptic is provided by MainActivity | `app/src/main/java/com/aweagle/arrowbloom/ui/Press.kt:40` | `val LocalPressHaptic: ProvidableCompositionLocal<() -> Unit> = compositionLocalOf { {} }` |
| Settings today: three audio toggles | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/SettingsScreen.kt:70` | `ToggleRow(Icons.AutoMirrored.Filled.VolumeUp, stringResource(R.string.sound), state.soundOn) { vm.toggleSound() }` |
| The haptics label says "Vibration" | `app/src/main/res/values/strings.xml:89` | `<string name="haptics">Vibration</string>` |
| The section label to replace | `app/src/main/res/values/strings.xml:86` | `<string name="section_audio">Sound &amp; feel</string>` |
| Pref pattern to copy | `app/src/main/java/com/aweagle/arrowbloom/data/Prefs.kt:267` | `get() = sp.getBoolean(KEY_SOUND, true)` |
| Compose BOM (TextStyle `brush` and `drawStyle` are available) | `app/build.gradle.kts:116` | `val composeBom = platform("androidx.compose:compose-bom:2024.06.00")` |
| No font folder yet | `app/src/main/res/` | the folders are drawable, mipmap-anydpi, values*, xml; there is no `font/` |
| Reduce motion already exists as a local (reuse it) | `app/src/main/java/com/aweagle/arrowbloom/ui/Press.kt:43` | `val LocalReduceMotion: ProvidableCompositionLocal<Boolean> = compositionLocalOf { false }` |
| …read once from the system at start, never refreshed | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:55` | `Settings.Global.getFloat(contentResolver, Settings.Global.ANIMATOR_DURATION_SCALE, 1f) <= 0f` |
| …and provided at the root | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:61` | `LocalReduceMotion provides reduceMotion,` |

## 5. Build steps

1. **Fonts.** Add `res/font/nunito_black.ttf` and the OFL text. Create `Type.kt` with `NunitoBlack` and `BloomTypography` (3.2). Wire it into `ArrowBloomTheme`.
2. **Tokens.** In `ui/design/GardenTheme.kt` add `mix`, `GardenTheme`, `GardenPalette.theme()` and `LocalGardenTheme`.
   - `MainActivity` provides `LocalGardenTheme` from `state.palette` on the game and hub screens, and from `Palettes.forGarden(gardenIndexOf(currentLevel))` on Home.
   - Cache themes with a `remember(palette)`, or a small map keyed by palette.
3. **Comfort.**
   - Add to `Prefs`:
     - `reduceMotion` (`reduce_motion`, default `false`);
     - `largerText` (`larger_text`, default `false`);
     - `voiceOn` (`voice_on`, default `true`; S2 replaces this default);
     - `settingsNewSeen` (`settings_new_seen`, default `false`).
   - Add to `GameUiState`: `reduceMotion`, `systemReduceMotion`, `largerText`, `voiceOn`, `settingsNewSeen`.
   - Add to the view model:
     - `toggleReduceMotion()`, `toggleLargerText()` and `toggleVoice()`, each logging `settings_change`;
     - `onSystemMotionChanged(off: Boolean)`, called from `MainActivity` at ON_RESUME.
   - Provide `LocalComfort`, `LocalReduceMotion` (= `comfort.reduceMotion`) and the Larger-text density at the root of `setContent`.
   - Remove the one-off system read from `onCreate`.
4. **Components.** Build every row of 3.4 in `ui/design/`.
   - Each component file gets `@Preview`s for Meadow and Lagoon, plus Reduce motion where it changes anything.
   - Drawing (hearts, stars, chest, flower, glyph, celebration) uses `Canvas` or `drawWithCache`, with paths built once.
   - `WordArt`: draw three `Text` layers in a `Box`, using `TextStyle(drawStyle = Stroke(width, join = StrokeJoin.Round))` for the strokes and `TextStyle(brush = PraiseOrange)` for the fill.
     - Convert `size` with `Dp.toSp()`, so the system font scale does not change it.
     - Semantics: `clearAndSetSemantics {}` by default. Pass `announce = true` for the outcome word art (S7), which sets `contentDescription` and `liveRegion = Polite`.
5. **Old widgets.** Re-skin `SectionCard` as `BloomCard`, `PrimaryButton` as `PrimaryPill`, `SoftButton` as `SoftPill`, and `ToggleRow` / `ActionRow` as `SettingsRow`. Keep the old names as wrappers until no caller is left, then delete them. Callers today: Home, the hubs, Dialogs and Settings.
6. **Settings screen.** Rebuild it as in 3.6 with `SettingsRow` and `BloomToggle`.
   - Keep the current intents (language, rate, privacy, notification settings) exactly as they are.
   - Remove the hardcoded red in the blocked-notifications hint: use `AccentError` and keep the text.
7. **Strings.** See section 6. Delete `section_audio` once it is unused. Keep `sound`, `music`, `language`, `rate_app` and `privacy_policy`.
8. **Analytics.** Send `settings_change` with `setting` (`sound`, `music`, `voice`, `haptics`, `reduce_motion`, `larger_text` or `reminders`), `value` (0 or 1) and `session` (`prefs.sessionCount`).

## 6. Strings

| Key | English | Translate |
|---|---|---|
| `settings_section_sound` | Sound | yes |
| `settings_section_comfort` | Comfort | yes |
| `settings_section_help_more` | Help and more | yes |
| `settings_voice_praise` | Voice praise | yes |
| `settings_reduce_motion` | Reduce motion | yes |
| `settings_larger_text` | Larger text | yes |
| `settings_new_badge` | NEW | yes |
| `settings_on_in_system` | On in system settings | yes |
| `settings_voice_needs_sound` | Turn on Sound effects first | yes |
| `haptics` (changed text) | Haptics | yes; update all 6 locales |
| `section_reminders` (changed text) | Reminders | yes; update all 6 locales |
| `daily_reminders` (changed text) | Daily Bloom reminder | yes; update all 6 locales |
| `a11y_hearts` (existing key, changed text) | %1$d of %2$d hearts left | yes; update all 6 locales. Today it says "of 3", but a revive can make 5. |
| `a11y_stars` (existing, reuse as is) | %1$d of 5 stars | already translated |

Add every key to `values` and to the six locales: `values-de`, `values-es`, `values-ja`, `values-ko`, `values-pt-rBR` and `values-tr`. `AllStringsTranslatedTest` must stay green.

## 7. Settings, Remote Config and analytics

| Kind | Key | Default | Notes |
|---|---|---|---|
| Pref | `reduce_motion` | false | upgrades: false |
| Pref | `larger_text` | false | upgrades: false |
| Pref | `voice_on` | true (S2 sets the real default) | S2 owns the new-install rule |
| Pref | `settings_new_seen` | false | set true when Settings first opens |
| Event | `settings_change` | none | `setting`, `value`, `session`. No personal data. |

No Remote Config keys in S1.

## 8. Tests (JUnit, the existing style)

- `GardenThemeTest`:
  - `mix` endpoints (t = 0 gives b, t = 1 gives a);
  - every value in the 3.1 table for LAGOON and MEADOW;
  - every garden in `Palettes.ALL` plus `DAILY` produces opaque colours.
- `WordArtSizeTest`, for the pure `wordArtSize(text, maxSize, maxWidth)`:

  | Text | maxSize | Expected size |
  |---|---|---|
  | "Nice!" | 58 | 58 |
  | "Excellent!" | 58 | 50 |
  | "Unstoppable!" | 58 | 43 |
  | "Fabulous!" | 58 | 55 |
  | "What a comeback!" | 58 | 33 |
  | "Full bloom!" | 58 | 46 |

  Plus: the result is never above `maxSize`; an empty string gives `maxSize`.
- `ComfortTest`, for the pure `effectiveReduceMotion(user, systemScale)`:

  | user | systemScale | Result |
  |---|---|---|
  | false | 1f | false |
  | false | 0f | true |
  | true | 1f | true |
  | false | 0.5f | false |

- `PrefsTest`: the new keys' defaults and round-trip, using `FakeSharedPreferences`.

## 9. Prove it (emulator, Pixel 8 AVD)

Save to `evidence/1.1.0/S1/`:

- `settings.png`: compare with `img/settings.png`.
- `settings-larger-text.png`: Larger text on.
- `settings-font200.png`: system font 200%, Larger text off. Nothing clipped.
- `settings-reduce-motion-system.png`: system animations off; the row shows "On in system settings".
- `components-meadow.png` and `components-lagoon.png`: a debug-only gallery screen, or Compose previews rendered with Paparazzi or Roborazzi. It shows every component of 3.4, including Hot/Muted chips, a breaking heart, a glowing `RoundAction` with badge 3, `StarArc` 4/5, word art "Unstoppable!" and a `CelebrationBackground`.

Accessibility:

- TalkBack reads each settings row as label + state, e.g. "Larger text, switch, off".
- Every target is 48 dp or more, checked with the Accessibility Scanner (no touch-target findings).
- Hearts and stars are announced as counts.

Performance: the gallery scrolls at 60 fps (Profile GPU rendering, no red bars), and `CelebrationBackground` causes no GC churn.

## 10. Done when

- [ ] Everything in 3.1–3.6 is built and matches the images.
- [ ] Unit tests are green: `GardenThemeTest`, `WordArtSizeTest`, `ComfortTest`, `PrefsTest`, and every existing test.
- [ ] `AllStringsTranslatedTest` is green and lint shows 0 errors.
- [ ] The release build with R8 is OK and the font is in the APK (`unzip -l`).
- [ ] The screenshots in 9 are saved.
- [ ] Journal entry written and pushed, per GEMINI.md.
- [ ] The self-check ([`SELF-CHECK.md`](SELF-CHECK.md)) passed and is in `reviews/S1-self-check.md`, and you told Ajay: "S1 done,
  self-check passed".

## 11. Risks and decisions (the default in bold is approved: Ajay, 6 Dec)

| Question or risk | Decision |
|---|---|
| Nunito lacks CJK glyphs. | **Nunito is used only for English word art and digits. Everything translated uses Roboto.** |
| Compose text stroke looks thin on API 26–27. | **Accept it. If it looks broken, draw word art with `Paint` on a native canvas (`drawIntoCanvas`).** |
| ×1.2 on top of system font 200% clips somewhere. | **Fix the layout (min heights, wrapping). Do not cap the scale.** |
| The old `Widgets.kt` names are used in many files. | **Keep wrappers during S1. S4–S7 move their screens to the new names, and the last spec deletes the wrappers.** |
| Name clash: `GameScreen.kt` already has a public `HeartsRow` (up to 5 hearts) and a private `RoundAction`. | **The new ones live in `ui.design`. Import them by package. S5 deletes the old ones when it rebuilds the game screen. The new `HeartsRow`'s `of` takes `maxHeartsThisRun` (3–5).** |
| A colour fails 4.5:1 for white text. | **Garden accents already meet 4.5:1 (Color.kt comment). If a derived tone is ever used for text, check it at 14 sp and darken towards `#0B1640` if needed.** |
