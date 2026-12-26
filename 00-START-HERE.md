# Arrow Bloom — Architecture & Decision Baseline

Created 19 Oct 2026.

## 1. Project Identity
- **Working Name**: Arrow Bloom (Package: `com.aweagle.arrowbloom`)
- **Publisher**: AW EagleCraft
- **Inspiration**: Easybrain's *Arrow Puzzle: Tap Puzzle Games* (50M+ downloads, 4.5★)
- **Genre**: 2D Spatial Logic & Arrow Escape Puzzle
- **Target Audience**: Casual logic puzzle, brain training, offline commuters

---

## 2. Core Technical Decisions (Stored for Permanence)

### Decision A: Kotlin Native (Android) over Flutter or Unity
- **Rationale**:
  1. **Download Size**: Unity/Flutter engines add 25–65 MB of overhead (Easybrain's APK is 73 MB). Kotlin Native with Jetpack Compose Canvas produces a tiny **~8–12 MB APK**, which dramatically increases organic store conversion in markets with cellular/metered data.
  2. **Zero Startup Latency**: Instant cold-start (0.0s) vs engine splash screens.
  3. **Infrastructure Reuse**: Directly reuses the existing, production-hardened toolchain built for Block Bloom (AGP 8.13, Google Play Publisher API scripts, BillingClient 8.0, AdMob 23.2.0, Firebase SDK 33.7.0).

### Decision B: Zero-Backend Architecture ($0/month hosting forever)
- **Rationale**:
  1. **Offline-First**: Players demand casual puzzles that work 100% offline (airplanes, metro, poor signal).
  2. **$0 Infrastructure Cost**: Scales from 10 to 1,000,000 players without AWS/GCP server hosting bills.
  3. **Deterministic Local Math**: Levels are procedurally verified via a Backward Raycast DAG Generator. Daily challenges generate deterministically from the current date seed (`seed = YYYYMMDD`).
  4. **Managed Cloud Services**: Google Play handles payments; AdMob handles ads; Firebase handles analytics and crash reporting at zero server cost.

### Decision C: Build Directory Isolated from OneDrive
- To prevent file-lock conflicts with OneDrive sync on Windows, Gradle build output is directed to:
  `layout.buildDirectory.set(file("${System.getProperty("user.home")}/.build-arrowbloom/${project.name}"))`

---

## 3. Repositories & Mandatory Bug / Go-Live Trackers (`GEMINI.md` Law 7)
- **Codebase**: `ArrowBloom` (`https://github.com/ajay-waghmare/ArrowBloom.git`)
- **Engineering Memory**: `arrowbloom-notes` (`https://github.com/ajay-waghmare/arrowbloom-notes.git`)
- **Mandatory Before ANY Code/Release Change (Every Prompt, Chat & AI):** Read `ArrowBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md`, `ArrowBloom/active-bug-list.md`, and `ArrowBloom/bug-list.md` (mirrored in `blockbloom-notes/active-bug-list.md` & `bug-list.md`). Keep stacking new bugs/incidents; remove resolved items from `active-bug-list.md` while keeping permanent `[FIXED in vcNN]` records in `bug-list.md`.

---

## 4. State as of 20 Oct 2026
- **1.0.0 is publish-ready** on branch `release/2026-10-20` (compileSdk / targetSdk 36, versionCode 1). `main` is still the 19 Oct scaffold until Ajay merges.
- Build output lives in `~/.build-arrowbloom/app`; the signed bundle is `outputs/bundle/release/app-release.aab`. Signing needs `keystore.properties` at the repo root (gitignored, never committed).
- Store kit is in the code repo under `store/` (icon, feature graphic, screenshots, `listing_v1.json`).
- What ships and what does not: see `02-PLAY-STORE-LAUNCH-CHECKLIST.md`. Why it is not a clone: `03-COPYRIGHT-AND-DIFFERENTIATION.md`.
- The "Inspiration" in section 1 is market context only; nothing of that game's art, text, sounds or levels is in this repo.

## 5. From 20 Oct 2026: personal laptop, notes rule
- Work continues on Ajay's **personal laptop**. Start there with `05-HANDOVER-PERSONAL-LAPTOP.md`
  (clone, files to carry by hand, tools, proof checks, next steps).
- **Mandatory:** every decision and every change is written to this repo (journal + affected doc), committed
  and pushed in the same session, with the code branch. See README.
- Current build: 4 (1.0.0, versionCode 4) on branch `release/2026-10-20-line-arrows`; drafts on internal and
  closed testing; build 1 live there. Next free versionCode: 5.

## 6. Current State (`Dec 6, 2026 · 10:30 IST`) & Claude Handoff
- **START HERE FOR CLAUDE:** Read [`09-CLAUDE-HANDOFF-CHECKLIST.md`](09-CLAUDE-HANDOFF-CHECKLIST.md) (synced across `arrowbloom-notes`, `blockbloom-notes`, `BlockBloom`, and `ArrowBloom`).
- **Closed Alpha (`release/2026-10-20-line-arrows`):** `1.0.1 (5)` (`vc5`, `VIBRATE`-only offline, zero SDKs) is `completed` on `internal` + `alpha` with **`12/12` testers at `7/14` continuous days** (`~Dec 12` **Apply for production**). Never add SDKs to this branch before Production approval (`Incident #AB-001`).
- **`1.1.0` Dev (`feat/v1.1-engagement-upgrade`):** Full-SDK build (`86c37cb`) with `AB-BUG-01` JIT ads & `AB-BUG-03` `6`-locale translations fixed; now unlocked for **`AB-BUG-02` whole-app UI/UX redesign** + `AB-BUG-05` fixes (`versionCode >= 6` post-`~Dec 12`).
- **`1.1.0` design APPROVED (Ajay, 6 Dec):** [`ui-ux-2026-12/ArrowBloom-Flows-Sound-UIUX-2026-12-06.pdf`](ui-ux-2026-12/ArrowBloom-Flows-Sound-UIUX-2026-12-06.pdf): D1–D11 as recommended, UI direction A (chosen the same evening; PDF v4), and every open-question default. **Gemini builds from the specs in [`specs-1.1.0/`](specs-1.1.0/00-README.md)**: S0 on the release branch first (before ~12 Dec), then S1–S8 on `feat/v1.1-engagement-upgrade`. Claude reviews each spec's merge request.
- **UI direction A chosen (Ajay, 6 Dec, evening: "We will go with A only"):** the three direction files stay in [`ui-ux-2026-12/directions/`](ui-ux-2026-12/directions/) as the record; the design PDF is v4, and `specs-1.1.0/` (S1, S3, S4, S5, S7, S8 and `img/`) is redrawn in A. S0 is DONE (6 Dec, live run complete). Gemini builds S1–S8 in order and verifies each spec itself with [`specs-1.1.0/SELF-CHECK.md`](specs-1.1.0/SELF-CHECK.md); Claude reviews only when Ajay asks.
- **Flower options for Ajay (9 Dec, Claude):** [`ui-ux-2026-12/flower-options/ArrowBloom-Flower-Options-2026-12-09.pdf`](ui-ux-2026-12/flower-options/ArrowBloom-Flower-Options-2026-12-09.pdf): today + 6 options (1 garden blossom, 2 bud then bloom, 3 rim garden (Claude's pick), 4 petal puff, 5 colour trail, 6 flower tiles). `1.0.3 (vc7)` ships option 1 as the interim; Ajay picks the final one.
- **`1.0.3 (vc7)` on internal + alpha (10 Dec 00:10 IST, Claude):** 40,000 levels, Shop crash fix, garden-colour flowers, readable cards. Read `journal/2026-12-09.md` (night session) before touching `feat/v1.1`: AB-TASK-11 (cherry-pick 3 commits) and AB-BUG-09 (real voice) are next.
- **`1.0.4 (vc8)` on internal + alpha (10 Dec ~08:10 IST, Claude):** Ajay picked the **rim garden** flowers and **voice A**, and asked for an **FTU guide**; both are in 1.0.4 (the voice is not: AB-BUG-09, generator ready). Read `journal/2026-12-10.md`.
- **`1.0.5 (vc9)` on internal + alpha (10 Dec ~08:25 IST, Claude):** the real praise voice (voice A, Kokoro `af_heart`) replaces the placeholder chimes; AB-BUG-09 fixed. Gemini's AB-TASK-11 is now 5 commits; `1.1.0` needs versionCode 10+.
- **Marketing kit + growth cards (10 Dec 2026, Claude):** [`marketing-2026-12/README.md`](marketing-2026-12/README.md): Arrow cards GT-03, 06, 15-19, 21, icon options, store graphics, 1.1.0 listing copy, ASO research. Master list of 25 cards, self-check and DAU-100 plan: blockbloom-notes `01-blockbloom/growth-tasks-2026-12/`. Organic only in December. Ajay picks the icon, title and feature graphic.
- **Revenue plan (10 Dec 2026), both games:** [blockbloom-notes revenue-plan-2026-12](https://github.com/ajay-waghmare/blockbloom-notes/blob/journal/01-blockbloom/revenue-plan-2026-12/README.md). For Arrow: ship the monetised 1.1.0 as the first production build (recommendation; Ajay decides).
- **Experience audit (26 Dec 2026, Claude, on Ajay's ask for a world-class experience):** [`audit-2026-12-26/README.md`](audit-2026-12-26/README.md). The redesign landed (14 of 16 screens checked on a device, no crash). **Three flow-breaking problems come first:** runs are lost when a Daily and a Level overlap, streak repair plays today's board and loses the repair on Restart, and the 1.1.0 branch still has the Shop crash (AB-TASK-11 not done). Ranked order of work in section 5. **GEMINI: BUILD 1.0.6 FROM [`specs-1.0.6/00-README.md`](specs-1.0.6/00-README.md)** (U1–U5, approved by Ajay 26 Dec, and **all twelve defaults approved the same day: "Go with all the defaults"**; the only thing still to come from Ajay is the feedback address, given to Gemini directly; **22 pictures of the new states are in [`specs-1.0.6/img/README.md`](specs-1.0.6/img/README.md), and the specs were corrected after drawing them: read "Changes after the pictures" in the README before building**; start Wed 30 Dec after Block Bloom 1.22.0 reaches 20%; testers get it by Fri 1 Jan; order U1, U2, U3, the feedback row, U4, the rest of U5), then the public build from [`specs-1.1.0/S9`](specs-1.1.0/S9-port-and-prove-the-public-build.md). **Production gate: 13 of 14 days on 26 Dec; Claude advised not applying on 27 Dec; the plan is testers on 1.0.6 by Fri 1 Jan, a week of real use and written feedback, and the second application on Thu 7 Jan; the tester messages, the feedback log, the draft answers and the go-or-wait rule for 6 Jan are in [`production-application-2027-01/`](production-application-2027-01/README.md)** ([`journal/2026-12-26.md`](journal/2026-12-26.md)).
