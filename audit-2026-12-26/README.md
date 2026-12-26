# Arrow Bloom experience audit, 26 Dec 2026

> **Ajay (26 Dec):** "Few agents should work for the Arrow Bloom user flows and UI side by side. Arrow Bloom should have
> the world class experience."
> **What ran:** five read-only investigators side by side and two verifiers who re-checked every flow-breaking and
> below-standard finding. Nothing in the app or any console was changed.
> 1. **Device walkthrough:** a fresh install of the testers' build 1.0.5 (vc9) on an emulator, played as a new player
>    from first launch to Level 10, then a small phone (360 × 640 dp), a tablet in portrait and landscape.
> 2. **Flow walk:** every flow F1–F11 traced in the testers' code and compared with the 1.1.0 branch.
> 3. **Level pacing:** the generator run for levels 1–60 and samples up to 40,000.
> 4. **Design critique:** the 16 approved screens and the Compose code behind them.
> 5. **Genre benchmark:** what the leading arrow and calm puzzle games do, from public sources.
>
> **Files:** [`record.md`](record.md) is the full record (every finding with its evidence and the verifiers' verdicts).
> [`shots/`](shots/) holds 28 of the 91 device screenshots. Code paths are relative to the app repo; "testers' build"
> is branch `internal/v1.0.3-vc7` (= 1.0.5, vc9) and "1.1.0" is `feat/v1.1-engagement-upgrade`.
> **Next:** Claude writes the build orders for Gemini from the list in section 5, checked against the code first.

---

## 1. Verdict

- **The redesign landed.** The built screens match the approved design in structure: 14 of the 16 screens were reached
  and compared (not reached: garden complete, the lock-screen notification). No crash or freeze in the whole run; a
  board survives a killed app; a win leads to the next board in one tap.
- **The gaps are in states, not in looks:** what happens when two things overlap (a Level and a Daily, a streak repair
  and a Restart), small screens, and honest numbers.
- **Three things break a flow** and come before anything else (section 2).
- **The level curve is flat after Level 80** and Level 2 is a spike right after the free Level 1 (section 4).
- **There is no usage data** (the testers' build has no analytics), so pacing and "feel" findings are from code,
  the generator and one device run, not from players.

## 2. Flow-breaking: fix first

| # | What happens | Where | Fix |
|---|---|---|---|
| **A1** | **Runs are lost.** With an unfinished Daily Bloom, "Play Level 9" on Home opens the Daily board instead, even after the app is killed ([`shots/73`](shots/73-home-after-daily.png), [`74`](shots/74-l9-after-daily.png)). There is one save slot: just opening the Daily discards a half-done level, and tapping the current tile in Gardens restarts it. Both builds. (D01, D02, F11) | `ui/GameViewModel.kt` `playOrContinue` resumes any unfinished run with no mode check; one `prefs.savedRun`; `ui/hubs/GardensScreen.kt` current tile calls `startLevel` | One saved run per mode (Level, Daily). Each entry point resumes its own mode: the Level button a Level run, the Daily card a Daily run, the current Gardens tile resumes. Unit tests for each path. |
| **A2** | **Streak repair cannot be trusted.** After a missed day, Home says "You missed yesterday. Play it now to keep your streak", but its button plays **today**, which ends the streak. The only real repair is a dashed past-day cell on the Calendar that nothing points to. Restart, "Retry the board" or a killed app during a repair drops the repair silently; the day is then recorded as cleared and can never be repaired, while Home keeps asking. Both builds. (F01, F02, N01, V01) | `ui/home/HomeCards.kt` (repair line and button), `ui/hubs/CalendarScreen.kt`, `GameViewModel.replay()` / `startDaily(repair)`, `finishBoard` | Decide repair **from the date** (clearing yesterday while the streak is repairable always repairs), not from a flag. When repairable, the one primary button on Home and Calendar is "Repair streak". Unit tests for restart and a killed app. |
| **A3** | **The 1.1.0 branch would ship the Shop crash.** It still has the carousel construct that crashed the Shop on open, and lacks the other four 10 Dec commits (40,000 levels, rim flowers, first-time guide, real voice). (C01, F04) | `ui/hubs/ShopScreen.kt` on `feat/v1.1-engagement-upgrade`; commits `0184362`, `898d4f3`, `6eed86a`, `50667c0`, `96ae3e8` | Port the five commits (AB-TASK-11) plus A1 and A2 before any 1.1.0 build, then open the Shop on a device. |

## 3. Clearly below a world-class game (verified)

**Celebration**
- For about 1.3 seconds the buttons are invisible but tappable, including "2× coins", which is a rewarded ad in 1.1.0.
  A tap meant to skip the animation can trigger them. Enable them only once visible. (C02)
- On a 360 × 640 dp phone the chest row is cut in half ([`shots/82`](shots/82-small-win.png)). Let the board preview
  shrink or the card scroll. (D03, C15)
- A quest toast can sit over the "Next level" pill for 2.2 seconds. (F06, from layout numbers; check on a device)

**Fail and hearts**
- Failing with nothing cleared still says "So close!", "0/11" and "Keep your progress with a revive"
  ([`shots/42`](shots/42-fail-sheet.png)). Vary the title and the main button by progress, and show the coin balance.
  This state was never drawn in the design. (D05, C05, C06)
- After a revive the row shows five heart slots, two full and three empty, on a three-heart game
  ([`shots/43`](shots/43-revived.png)). Refill within three slots or show "+2". (D06)

**Hints and Restart**
- Home shows 2 hints while the game dock shows 5 at the same moment (bank only against bank plus free board hints).
  One meaning everywhere. The approved mock-ups disagree with each other too. (D04, C04)
- Tapping Hint while a hint is already glowing spends another hint and another star. (F10)
- Restart acts at once, with no confirm and no undo, as an unlabelled circle in the thumb zone. One slip wipes a large
  board. (C07, F09)

**Rewards and honesty**
- "Chest ready!" appears on celebrations and on Home but cannot be opened there; opening it in Gardens is a toast
  ("Claimed +80 Coins & +1 Hints!", wrong plural) with no ceremony ([`shots/51`](shots/51-chest15-tap.png)). (D07, C16)
- The claimable chest has no click action for screen readers. (D08)
- Every replay pays full coins again and counts as a new level cleared, so replaying Level 1 three times unlocks the
  Daily, the chest and offers, and inflates the stats. Count and pay on the first clear only. (F05)
- Settings shows "Daily reminders" with a time, but nothing can ever arrive in the testers' build. Ship local reminders
  in the next build or hide the control. (F03)
- The Shop preview shows a broken arrow (a one-line data error, [`shots/49b`](shots/49b-shop-preview.png)). (D12)

**Access**
- A TalkBack user cannot play: the board is one canvas with a single description. The spec put this out of scope;
  it conflicts with the all-ages goal. A release decision for Ajay. (C03)

**The design itself**
- The mock-ups have drifted from the build: they say 2,000 levels and in-cell blooms; the build has 40,000 levels and
  rim flowers. Redraw, then add the states that were never drawn: Daily win, streak repair, hint offer, low-star win,
  fail at low progress, garden album. (C17, C30)
- Home is crowded in the approved mock itself (hero, Daily, Lucky chest, quests, stats, five tabs); the build adds a
  stats row that the nav bar cuts ([`shots/73`](shots/73-home-after-daily.png)). Ajay's choice. (C08, C09)
- The Daily Bloom is one fixed large board for everyone (14 × 11 or 12 × 9, cells about 32 dp,
  [`shots/64`](shots/64-daily.png)), a cliff for a player on Level 5. Make the shared board smaller or say it is the
  big board of the day. (D11)
- The store screenshots in the repo show the old UI. Re-capture from the final build. (C18)

## 4. Levels and the first ten minutes

- **Level 2 is a spike.** Level 1 cannot be failed; Level 2 has 8 arrows with only 2 free, so a first blind tap loses a
  heart three times in four. Level 3 is then much easier and Level 4 hard again. Give Levels 2 and 3 explicit easy
  boards (measured over 100 seeds: 79% and 63% of arrows free). (PAC-02)
- **Nothing on day 0 says why to come back.** After the first win the main button goes straight to Level 2; the Daily,
  the streak and the tabs stay unseen. Add one card at the Level 3 celebration: "Daily Bloom is open". (F12)
- **The curve is flat from about Level 80.** Average arrows: 14 (L1–20), 25 (L81–100), 25 (L981–1000), 24 at the
  very end. Growth goes into bigger grids and longer lines, not more decisions; Level 40,000 has fewer arrows than
  Level 90. Measured alternative: hold phone boards at 11–12 columns and use more, shorter arrows (42 arrows and a
  deeper solve on 11 × 15). It changes boards that are pinned by a test, so it needs Ajay's approval. (PAC-01, PAC-03)
- **Late boards are small to tap:** 15 columns is about 21 dp a cell on a 360 dp phone. Cap phones near 12 columns. (PAC-05)
- **The best praise needs speed.** Only three praise lines play per board and they fire by chain length within 2.5
  seconds, so a slow careful player never hears "Awesome" or "Unstoppable". Raise the cap to five, one per tier. (PAC-04)
- **Nothing new ever appears:** no new arrow type, obstacle or goal; shapes every fifth level are the only variety. A
  monthly bouquet on the calendar and one new board element every few gardens are the cheapest long-term pulls. (F14, BM-04)

## 5. Order of work (the two verifiers' lists, merged)

1. **Never lose a run** (A1) and **safe streak repair** (A2).
2. **Port the five 10 Dec commits to 1.1.0**, with A1 and A2 (A3).
3. Celebration: inert until visible, fits 360 × 640 and large text.
4. Honest fail screen and hearts within three slots.
5. One hint number; a second Hint tap is free; confirm or undo Restart.
6. Easy Levels 2 and 3; the "Daily Bloom is open" card at Level 3.
7. Chest opens where it is announced, with one reward moment for chest, quest and achievement.
8. First clear only for coins and counts; reminders real or hidden; Shop preview arrow; chest screen-reader click.
9. Before production: log time on a board, arrows cleared, restart, leave and hints.
10. Redraw the design (40,000 levels, rim flowers) and add the missing states.
11. With Ajay's approval: the level rhythm and shorter-arrow boards; the Daily size; a calmer Home.
12. Later: the monthly bouquet, a new board element, TalkBack play, new store screenshots.

Items 1 and 3–8 fit one testers' update (1.0.6). Item 2 and 9 belong to 1.1.0. Items 10–12 start with design.

## 6. Already good: keep

Press-and-hold shows the arrow's path and sliding off cancels; pinch zoom; the mercy hint; stars by accuracy and never
by speed; Reduce motion and Larger text; the streak shield; rewarded-only ads by choice; the blocked-tap feedback (a
dashed trace, a burst at the contact point and a flash on the blocker for about 0.6 seconds).

## 7. Checked and dropped

- "A blocked tap shows nothing" is wrong: the feedback is built; the screenshots missed its 0.6-second window. (D09)
- A difficulty cliff at Level 21 is not in the measured boards; the real early spike is Level 2. (BM-02)

## 8. Not checked

Sound and voice; the ad and purchase flows (the testers' build has none); TalkBack; 200% font; languages other than
English; the garden-complete screen and the lock-screen notification; start-up time; anything on a real phone.
