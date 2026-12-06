// Builds out/flows-sound-uiux.html; render.js prints it to PDF. Usage: node build.js && node render.js
// Arrow Bloom: engaging flows, sound and UI/UX (Claude, 6 Dec 2026). Approved by Ajay the same day ("approve all").
const fs = require("fs");
const path = require("path");
const K = require("./kit");
const S = require("./screens");
const { P, G, STYLES, ic, wordArt } = K;

const ACC = { res: G.DUSK[2], flow: G.MEADOW[2], snd: G.DAILY[2], ui: G.LAGOON[2], ok: G.AMBER[2] };
let n = 0;
function page(sec, acc, title, lede, body) {
  n++;
  return `<section class="page" style="--acc:${acc}"><div class="kick"><span><b>${sec}</b> &nbsp;·&nbsp; Arrow Bloom · flows, sound and UI/UX</span><span>v4 · approved by Ajay, 6 Dec 2026 · UI direction A</span></div>` +
    `${title ? `<h1>${title}</h1>` : ""}${lede ? `<p class="lede">${lede}</p>` : ""}${body}` +
    `<div class="foot"><span>Claude writes the specs · Gemini builds · Ajay approves. Mock-ups are illustrative; colours are the app's own.</span><span>${n}</span></div></section>`;
}
const box = (h, inner, cls = "") => `<div class="box ${cls}">${h ? `<h3>${h}</h3>` : ""}${inner}</div>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const so = (t) => `<p style="margin-top:5px;font-weight:700;color:var(--acc)">So in Arrow Bloom: <span style="color:${P.ink};font-weight:500">${t}</span></p>`;
const table = (heads, rows, widths) => `<table>${widths ? `<colgroup>${widths.map((w) => `<col style="width:${w}">`).join("")}</colgroup>` : ""}<tr>${heads.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

// A flow: id, name, goal, steps [title, text, hook], hooks, changes, measure.
function flow(f) {
  const steps = f.steps.map((s, i) => `<div class="st"><span class="n">${i + 1}</span><h4>${s[0]}</h4><p>${s[1]}</p>${s[2] ? `<span class="hk">${s[2]}</span>` : ""}</div>`).join('<div class="ar">›</div>');
  return `<div class="flow"><div class="fh"><h2><span class="acc">${f.id}</span> ${f.name}</h2><span class="g">Goal: ${f.goal}</span></div>` +
    `<div class="chain">${steps}</div><div class="trip">${box("What makes it engaging", ul(f.hooks))}${box("Change from today", ul(f.change))}${box("Measure (GA4, bot-filtered, n beside every rate)", ul(f.measure))}</div></div>`;
}

const F = {
  F2: { id: "F2", name: "The core loop: one board", goal: "every tap feels good; accuracy is rewarded, speed never.",
    steps: [["Look", "Big boards zoom 1–2.4× by pinch; a ‘1×’ pill appears when zoomed and resets.", "readable at any age"],
      ["Press", "The arrow lifts. A neutral dotted sightline shows its path to the edge. It never says free or blocked.", "helps reading, not solving"],
      ["Release", "Escape: the arrow slides out with a petal puff; the pluck climbs with the chain (in the app today).", "climbing notes"],
      ["Chain", "Clean escapes in a row, no clock. Praise at 3, 5, 8, 12, 16: Nice, Great, Excellent, Awesome, Unstoppable.", "the voice ladder"],
      ["Clear", "Last arrow out: the blooms left behind cascade across the board.", "the board literally blooms"]],
    hooks: ["The climbing pentatonic plucks (MusicEngine today) make a clean run sound like a melody.", "Each escape leaves a flower, so progress is visible.", "Voice only at milestones, so it stays special."],
    change: ["Today: the pluck climbs with the combo, the music thickens, a blocked tap thuds. Nothing is spoken or written; no trace stays on the board.", "New: sightline, zoom, petals, word art, voice ladder (WP-1 + sound)."],
    measure: ["Escapes and blocked taps per board.", "Highest praise tier reached (praise_shown).", "Boards per session."] },
  F3: { id: "F3", name: "Stuck and failing, kindly", goal: "no rage quits; a fail teaches and keeps progress in view.",
    steps: [["Blocked tap", "The arrow bumps, the board shakes 6 dp, one heart cracks. Soft low sound. The chain resets silently.", "no buzzer, no words"],
      ["Idle 20 s", "The Hint button glows. No pop-up.", "help without nagging"],
      ["Hint", "One free arrow pulses. 3 per board, then the bank; empty: ad (+2) or 80 coins (+1).", ""],
      ["Last heart", "‘So close!’: 11 of 13 cleared. Revive +2 hearts (ad or 150 coins, up to 3), Retry, Home.", "progress, not guilt"],
      ["Fail twice", "Second fail on the same board: the first hint on the retry is on the house.", "mercy hint (D6)"]],
    hooks: ["Showing ‘11 of 13’ turns a loss into a near-win.", "The mercy hint saves the players most likely to quit.", "Hearts are per board only: no energy, no waiting."],
    change: ["The low thud on a blocked tap exists today.", "New: shake and heart crack, idle glow, progress ring on the fail sheet (WP-5), mercy hint."],
    measure: ["Fail rate per level (n).", "Quit right after a fail.", "Revive and hint take-up."] },
  F4: { id: "F4", name: "Outcome and the next board", goal: "the clear feels big; the next board is one tap away.",
    steps: [["Overlay", "Springs in; the five stars land one by one on rising chimes.", ""],
      ["Praise", "By stars: 5★ Fabulous! · 4★ Excellent! · 3★ Great job! · 1–2★ Well done!", "never a negative word"],
      ["Coins", "An odometer counts up; ‘New best!’ when it is one.", ""],
      ["Progress", "Chest bar: ‘1★ to the Lagoon chest’.", "the goal gradient"],
      ["Next", "Next level is the big button. ‘2× coins’ is a small chip beside Replay and Home.", "one more"]],
    hooks: ["Staggered stars plus voice make five stars a moment.", "The nearly full chest bar pulls the next board."],
    change: ["Today ‘Watch Ad · 2× Coins’ sits above Next level at the same size: swap them.", "New: word art, odometer, chest bar on the sheet."],
    measure: ["Next-level taps / outcomes.", "2× opt-in rate (n).", "Boards per session."] },
  F5: { id: "F5", name: "Daily Bloom and the streak", goal: "a daily ritual that forgives a missed day.",
    steps: [["Reminder", "Opt-in, at the player's chosen time.", ""],
      ["Daily card", "Home shows today's board number and the streak flame.", ""],
      ["Play", "One board, the same for everyone (epoch 20 Oct 2026).", "shared puzzle"],
      ["Clear", "‘Brilliant!’ and streak +1. Milestones at 7, 30 and 100 days.", ""],
      ["Share", "Spoiler-free text: ‘Arrow Bloom Daily #48 · 5★ · 12-day streak’.", "word of mouth"],
      ["Missed a day", "A shield covers it. No shield: clear yesterday's board within 24 h to repair.", "streak repair (D6)"]],
    hooks: ["A streak gives a reason to come back tomorrow; shields and repair stop one bad day from ending it.", "Sharing a result spreads the game the way Wordle grids did."],
    change: ["Shields at 7 days and archive days exist.", "New: share text, streak repair, milestone moments."],
    measure: ["Daily start and complete.", "Streak length spread; shields used; repairs.", "Share taps."] },
  F6: { id: "F6", name: "The garden journey", goal: "there is always a visible next goal, for months.",
    steps: [["Gardens", "Opens at the current garden; cleared ones fold away.", ""],
      ["Chest track", "15, 30, 50, 80, 100★ fill as stars come in.", "collect"],
      ["Shaped boards", "Every 5th level: diamond, circle, lotus, crown, butterfly.", "variety"],
      ["Garden complete", "‘Full bloom!’, the chest opens, the next garden's colours are revealed.", "a reveal"],
      ["Endless", "After 2,000 levels, Endless keeps going.", ""]],
    hooks: ["Twelve garden colours make progress feel like travel.", "Stars per garden give perfectionists a second goal."],
    change: ["New: garden-complete moment and next-garden reveal; auto-scroll and folding (WP-4)."],
    measure: ["level_up per garden.", "Chest claims.", "Garden completion rate."] },
  F7: { id: "F7", name: "Session goals: quests and chests", goal: "a reason to play three more boards, then stop happy.",
    steps: [["Quests", "Three a day from five types: clear levels, escape arrows, perfect clears, reach a chain, Daily Bloom.", ""],
      ["Done", "A toast and a chime; Claim all in one tap.", ""],
      ["Lucky chest", "Every hour: +60 coins +1 hint (2× with an ad). A ring timer on Home.", ""],
      ["Achievements", "14, in the Quests tab, each with a progress bar.", "long goals"]],
    hooks: ["Short goals give a session a shape and an end.", "Progress bars show exactly how close the next reward is."],
    change: ["Exists today; new: segmented tabs, Claim all, ring timer (WP-4)."],
    measure: ["Quests done per day.", "Chest opens.", "Session length."] },
  F8: { id: "F8", name: "Self-expression and the shop", goal: "personal arrows, honest prices.",
    steps: [["Styles", "A carousel with a live preview board: Ink, Bamboo 250, Sakura 400, Amber 550, Amethyst 750, Moonlight 1,000 coins.", "show it off"],
      ["Buy and use", "One tap; the next board uses the style.", ""],
      ["Support", "Remove ads, hint packs ($0.99 and $2.99), Garden starter ($4.99). Restore purchases.", ""]],
    hooks: ["Teens and young adults play for self-expression; styles give them that.", "Coins earned in play buy styles, so play feels valuable."],
    change: ["New: live preview, prices on every card. No countdown offers, no fake discounts, no loot boxes."],
    measure: ["Coins spent; style in use.", "Purchase conversion (n).", "Shop visits per day."] },
  F9: { id: "F9", name: "Coming back", goal: "bring players back without nagging.",
    steps: [["Permission", "Ask for notifications after the first Daily Bloom clear, with one line on why. Never at first launch.", ""],
      ["One a day", "At most one message a day: Daily ready, or streak at risk when the streak is 3+.", ""],
      ["Away 3+ days", "‘Your garden misses you’ and a hint waiting (win-back alarms exist).", "a gift, not guilt"],
      ["Review", "After a 5★ clear, from day 1, after 3+ games. Never after a fail.", ""]],
    hooks: ["Asking at a moment of value raises opt-in.", "A small gift on return beats a guilt message."],
    change: ["Win-back alarms and review rules exist; new: permission timing, one-a-day cap, return gift."],
    measure: ["Opt-in rate; opens / sent (n).", "Return after 3+ days away.", "Rating trend."] },
  F10: { id: "F10", name: "Settings and comfort", goal: "everyone can play comfortably, at any age.",
    steps: [["Sound", "Sound effects, Music and Voice praise as three switches.", "voice is new"],
      ["Comfort", "Haptics, Reduce motion (also follows the system), Larger text (×1.2).", "new"],
      ["Reminders", "Daily Bloom reminder time.", ""],
      ["Help", "How to play, Language, Privacy, Rate.", ""]],
    hooks: ["Half of older gamers hit an accessibility problem; visible options fix that."],
    change: ["Today: Sound, Music, Haptics, reminders, help. New: Voice praise, Reduce motion, Larger text."],
    measure: ["settings_change by setting.", "Voice turned off in session 1."] },
  F11: { id: "F11", name: "Money, the respectful way", goal: "earn without the ad anger this genre is known for.",
    steps: [["Levels 1–3", "No ad buttons, no prices.", "trust first"],
      ["Out of hints", "Choice: ad (+2) or 80 coins (+1).", ""],
      ["Fail", "Revive: ad or 150 coins, up to 3.", ""],
      ["Outcome", "‘2× coins’ as a small chip.", ""],
      ["Shop", "Styles for coins; purchases clearly priced.", ""]],
    hooks: ["Rewarded ads are always the player's choice.", "No interstitials: Block Bloom's E1 test showed the cost."],
    change: ["Ad button never the biggest one; none before Level 3.", "1.0.1 stays offline: no ads, no analytics."],
    measure: ["Rewarded views per user (n).", "Ratings mentioning ads.", "Uninstalls."] },
};

const pages = [];

// 1. Cover
n++;
pages.push(`<section class="page" style="--acc:${ACC.flow};background:linear-gradient(135deg,${G.MEADOW[0]},${P.paper} 45%,${G.LAGOON[0]})">
<div class="kick"><span><b>Arrow Bloom</b> &nbsp;·&nbsp; version 1.1 design</span><span>v4 · approved by Ajay, 6 Dec 2026 · UI direction A</span></div>
<div style="display:flex;gap:26px;margin-top:16px">
 <div style="flex:1.05">
  <div style="font:900 50px/1 Nunito;margin-top:24px">ARROW <span style="color:${G.MEADOW[2]}">BLOOM</span></div>
  <h1 style="font-size:31px;margin-top:14px">Engaging flows, sound and UI/UX</h1>
  <p class="lede" style="font-size:13.5px;max-width:470px">What keeps players of every age coming back, turned into eleven flows, a voice-praise sound design (“Excellent!”, “Awesome!”, “Fabulous!”) and sixteen screens. Ajay approves. Then Claude writes the build specs and Gemini builds.</p>
  ${table(["Item", "Value"], [["Builds on", "Handoff checklist sections D–F, Gemini's answers Q1–Q4 (6 Dec), the live app on <i>feat/v1.1</i>"], ["Research", "26 public sources: AARP, ESA, Quantic Foundry, Duolingo, Wordle, Candy Crush audio, store reviews, Google Play and UK ICO rules"], ["Ships in", "1.1.0 (full SDK build). The offline 1.0.1 build is not changed."], ["Approved", "All 11 decisions approved by Ajay on 6 Dec 2026 (\u2018approve all\u2019); UI direction A, \u2018Closest to the screenshots\u2019, chosen the same evening. Build specs: specs-1.1.0/"]], ["24%", "76%"])}
  <div class="cols c3" style="margin-top:10px">${box("Part 1", "Research and principles<br><span class='small'>pages 3–7</span>")}${box("Part 2", "Eleven flows<br><span class='small'>pages 8–13</span>")}${box("Part 3", "Sound, UI, screens, approval<br><span class='small'>pages 14–27</span>")}</div>
 </div>
 <div style="flex:1;display:flex;gap:12px;align-items:flex-start;justify-content:center;padding-top:4px">
  <div style="margin-top:40px">${S.home().replace('zoom:0.6', 'zoom:0.5')}</div><div>${S.board().replace('zoom:0.6', 'zoom:0.5')}</div><div style="margin-top:56px">${S.outcome().replace('zoom:0.6', 'zoom:0.5')}</div>
 </div></div>
<div class="foot"><span>Claude writes the specs · Gemini builds · Ajay approves. Mock-ups are illustrative; colours are the app's own.</span><span>1</span></div></section>`);

// 2. In one page
pages.push(page("Summary", ACC.flow, "In one page", "Arrow Bloom plays well but feels quiet. The research says the same few things keep every age group playing; this design adds them without timers, pressure or ad spam.",
  `<div class="cols" style="grid-template-columns:1.1fr 1fr;gap:12px">
  <div>${box("What players feel today", ul(["The sound is already musical: each escape plucks a note that climbs with the combo, and a clear plays a rising run. But nothing is spoken or written on screen, and the board keeps no trace of the arrows that left.",
    "Home shows a decorative board and a cryptic capsule (‘100 Coins · 2★H’).",
    "On the clear sheet, ‘Watch Ad · 2× Coins’ sits above Next level at the same size.",
    "A fail does not yet show how close the player came (WP-5's comparison), so it reads as a loss, not a near-win.",
    "Accessibility is the system's only: no larger-text or reduce-motion switch in the app."]), "t")}
  <div style="height:8px"></div>
  ${box("The answer in four moves", `<ol style="margin:2px 0 0;padding-left:16px">
    <li><b>A win before the first level.</b> The Home board is live; Level 1 cannot be failed; ‘You did it!’ (F1).</li>
    <li><b>Celebrate accuracy, never speed.</b> Keep today's climbing notes; add a spoken ladder Nice → Great → Excellent → Awesome → Unstoppable; ‘Fabulous!’ for a perfect bloom (F2, F4, sound).</li>
    <li><b>Rituals that forgive.</b> Daily Bloom with shields, repair and share; chest bars and quests that end a session happy (F5–F7).</li>
    <li><b>Respect.</b> Rewarded ads only, none before Level 3, never the biggest button; larger text, reduce motion, zoom (F10, F11).</li></ol>`, "t")}</div>
  <div>${box("Approved by Ajay, 6 Dec 2026 (page 24)", ul(["D1 the eleven flows", "D2 day 0 on a live Home board (Gemini's option b)", "D3 voice praise on by default, proven by a 50/50 test", "D4 one English voice and English word art in all 7 languages",
    "D5 the voice made with a licensed AI voice", "D6 kindness rules: mercy hint, streak repair, idle hint glow", "D7 ad placement rules", "D8 a neutral sightline",
    "D9 three new settings", "D10 ship in 1.1.0 only", "D11 children stay out of the declared audience"]), "t")}
  <div style="height:8px"></div>
  ${box("Next: the build specs", ul(["Claude has written one build spec per work package for Gemini (specs-1.1.0/): files, steps, acceptance tests, screenshots to prove it.",
    "Order: Sound and voice → WP-1 board → WP-2 Home → WP-3 navigation → WP-4 hubs → WP-5 overlays → tablet layout.",
    "Gemini builds on <i>feat/v1.1</i>; Claude reviews; Ajay merges and releases.",
    "AB-BUG-04 (tablet screenshots of 1.0.1 for the ~12 Dec production gate) does not wait for this."]), "t")}</div></div>`));

// 3. Research: who plays
const bars = [["Have fun", 86], ["Relax", 79], ["Stay mentally sharp", 78], ["Be challenged, solve problems", 74]];
const barSvg = `<svg width="100%" viewBox="0 0 420 118">${bars.map(([l, v], i) => `<text x="0" y="${i * 28 + 16}" font-family="Inter" font-size="11" fill="${P.ink}">${l}</text><rect x="168" y="${i * 28 + 5}" width="${v * 2.3}" height="15" rx="4" fill="${ACC.res}"/><text x="${172 + v * 2.3}" y="${i * 28 + 16}" font-family="Inter" font-weight="800" font-size="11" fill="${P.ink}">${v}%</text>`).join("")}</svg>`;
const motive = [["Competition", "falls the most with age", "↓↓"], ["Excitement", "falls with age", "↓"], ["Completion", "about flat", "→"], ["Strategy", "changes least of all", "→"]];
pages.push(page("Research 1 of 3", ACC.res, "Who plays, and why", "Gamers are older than people think, puzzles are the genre that keeps them, and ‘stay sharp’ and ‘relax’ matter as much as fun.",
  `<div class="cols c4">${[["37", "average age of a US player in 2026 (36 in 2025)", "ESA Essential Facts"], ["49%", "of US adults 50+ play video games; 22% play every day", "AARP, Oct 2026"], ["73%", "of gamers 50+ play puzzle and logic games", "AARP, 2023"], ["80%", "play on mobile, the top platform in every age group", "ESA 2026, via press"]]
    .map(([a, b, c]) => box("", `<div class="num">${a}</div><p style="margin:4px 0 2px">${b}</p><span class="small">${c}</span>`, "t")).join("")}</div>
  <div class="cols" style="grid-template-columns:1.15fr 1fr;margin-top:10px">
   ${box("Why gamers 50+ play (AARP, 2023)", barSvg + `<p class="small">Top reasons, share of gamers 50+. The same survey found 73% play puzzle and logic games. AARP's 2024 study adds: half of gamers 40+ have hit an accessibility problem (confusing directions, hard-to-read fonts) and want the options easy to find.</p>`)}
   ${box("What changes with age (Quantic Foundry, 466,000+ gamers aged 13–64)", `${motive.map(([m, d, a]) => `<div class="row" style="display:flex;gap:8px;align-items:center;margin:4px 0"><b style="width:86px">${m}</b><span style="font:900 15px Inter;color:${ACC.res};width:24px">${a}</span><span>${d}</span></div>`).join("")}<p class="small" style="margin-top:6px">Thinking games keep players for decades; competition and speed lose them. That is why Arrow Bloom praises clean play, not fast play.</p>`)}
  </div>
  <div class="cols c3" style="margin-top:10px">
   ${box("Who plays puzzles", `<p>Puzzle players lean female and over 35 (Udonis; vendor data, weaker). Women aged 35–64 are close to half of casual mobile players (Gameloft).</p>`)}
   ${box("Teens", `<p>88% of teen boys and 73% of teen girls who game say personalising their character helps them express themselves (Deloitte, 2022). Playing with friends keeps them coming back.</p>`)}
   ${box("So the target is three tunings of one game", `<p>Calm for the 45-year-old who wants me-time, clear for the 70-year-old who wants to stay sharp, stylish for the 16-year-old who wants to show off.</p>`, "t")}
  </div>`));

// 4. Research: age matrix
pages.push(page("Research 2 of 3", ACC.res, "What engages each age group", "The same game, tuned so that nobody is shut out. Children are designed for but not targeted (see page 5).",
  table(["Age group", "Keeps them playing", "Makes them leave", "What Arrow Bloom does"], [
    ["<b>6–12</b><br><span class='small'>on a parent's phone; not our declared audience</span>", "Bright reactions, praise, simple goals, little reading", "Punishing failure, harsh sounds, text-heavy screens", "A text-free first board, kind failure sounds, spoken praise. No child-directed art, no chat, no loot boxes, no countdown offers."],
    ["<b>13–17</b>", "Self-expression, streaks and badges, quick sessions, moments worth sharing", "A babyish tone, slow pace, forced ads", "Arrow styles with a live preview, achievements, Daily share text, celebrations you can tap through."],
    ["<b>18–34</b>", "Mastery, long chains and perfect clears, collections, events", "Grind walls, pay-to-win, ad spam", "The chain ladder up to ‘Unstoppable!’, 5★ goals per garden, twelve gardens to collect, seasonal events later."],
    ["<b>35–54</b><br><span class='small'>the core of casual puzzles</span>", "Calm me-time, steady progress, a daily ritual, a cozy look", "Timers, energy systems, sudden difficulty spikes, aggressive ads", "No timer anywhere, no energy, hearts only per board, Daily Bloom, chests, rewarded-only ads."],
    ["<b>55+</b>", "Staying sharp, relaxing, routine, clarity, control", "Small text and targets, confusing directions, time pressure, ads that are hard to close", "Larger text, 48–64 dp targets, zoom, plain words, a mercy hint, no surprise purchase prompts."]],
  ["14%", "24%", "24%", "38%"]) +
  `<div class="cols c3" style="margin-top:10px">${box("Common to every age", `<p>Competence (I can do this), calm control (no clock), visible progress, a reason to return tomorrow, and kindness when you fail.</p>`, "t")}${box("Where ages pull apart", `<p>Teens and young adults want show-off and challenge; older players want clarity and calm. Optional layers (styles, chains, achievements) serve the first without burdening the second.</p>`, "t")}${box("What we never do", `<p>Timers, energy, guilt copy, fake urgency, ads before Level 3, interstitials, loot boxes, a child or cartoon voice.</p>`, "t")}</div>`));

// 5. Research: market lessons
pages.push(page("Research 3 of 3", ACC.res, "What the market teaches", "Four lessons from games that hold players for years, from the complaints in our own genre, and from the rules for all-age apps.",
  `<div class="cols c2" style="gap:10px">
  ${box("1 · Habit: a daily ritual that forgives", `<p><b>Duolingo</b> separated the daily goal from the streak: day-14 retention +3.3% and daily learners +1% (relative). Offering a streak wager lifted day-7 retention by 14%. Learners can hold up to two streak freezes for days off.</p><p><b>Wordle</b> spread through a spoiler-free share grid in chats and texts; one hard word ended 5.6 million streaks in a day, which shows how much a streak matters.</p>${so("Daily Bloom with shields, a 24-hour repair and share text (F5).")}`, "t")}
  ${box("2 · Celebration: juice, with restraint", `<p><b>Candy Crush</b> speaks praise words on cascades, and each extra row cleared in one move plays the same sound a semitone higher, so the game builds a musical climb.</p><p>Research on ‘juicy’ feedback warns that piling on amplified effects can drown the player's sense of competence.</p>${so("keep the climbing notes the app already plays; add spoken praise only at milestones, in our own words, never another game's catchphrases (F2, sound).")}`, "t")}
  ${box("3 · What players hate in arrow-escape games", `<p>Store reviews of the genre's leaders (one has about 9,400 Google Play reviews at 4.4★) like the puzzles and attack the money: ‘ads after every single level’, ads that are long and hard to close, inappropriate ads, ‘$10/month to remove the ads’, forced ads after level 25.</p>${so("rewarded ads only, always the player's choice, none before Level 3, never the biggest button; interstitials stay off (F11).")}`, "t")}
  ${box("4 · Rules for a game every age can play", `<p><b>Google Play:</b> if children are in the target audience, only Families-certified ad SDKs, no personalised ads, and a neutral age screen for mixed audiences. Child-targeted imagery or wording changes Google's view of the declared audience.</p><p><b>UK ICO games guidance:</b> no nudges against a child's interest, prompts to take breaks, risk-assess time-limited offers and random rewards.</p>${so("design for all ages, keep children out of the declared audience (D11), an adult warm voice, no countdown offers, no loot boxes.")}`, "t")}
  </div>`));

// 6. Principles
const PR = [["A win before the first level", "The Home board is live; Level 1 cannot be failed.", "F1"], ["Praise accuracy, never speed", "Chains count clean escapes, not seconds. No timers anywhere.", "F2"],
  ["Every tap sounds good", "Climbing notes (in the app today), petals and haptics on every escape; the voice is the cherry, not the cake.", "F2, sound"], ["Fail kindly, fail forward", "Show progress on a fail; a mercy hint; no guilt words.", "F3"],
  ["One more, never one too many", "Chest bars and quests pull the next board; the session still has an end.", "F4, F7"], ["A ritual that forgives", "Daily Bloom with shields, repair and a share line.", "F5"],
  ["Readable at 70, stylish at 17", "Larger text, big targets, zoom; styles and achievements to show off.", "F8, F10"], ["The player chooses the ad", "Rewarded only, after Level 3, never the biggest button.", "F11"]];
pages.push(page("Principles", ACC.flow, "Eight principles every screen follows", "Each one comes from the research and shows up in specific flows. When a build question has no spec answer, these decide it.",
  `<div class="cols c4" style="gap:10px">${PR.map(([t, d, f], i) => box("", `<div style="font:900 26px/1 Nunito;color:var(--acc)">${i + 1}</div><h2 style="margin-top:6px">${t}</h2><p>${d}</p><span class="tag a">${f}</span>`, "t")).join("")}</div>
  <div class="box" style="margin-top:12px;display:flex;gap:18px;align-items:center"><div style="flex:none">${wordArt("Excellent!", 40, "#FFC94D", "#F0435A", "pw")}</div><p style="margin:0">The test for any new feature: does it make a 45-year-old feel calm, a 70-year-old feel capable and a 16-year-old feel proud, without a clock, a guilt line or an ad they did not choose? If not, it does not ship.</p></div>`));

// 7. Loops
const rings = [["Months", "gardens · chests · styles", G.DUSK[2], 205], ["Days", "Daily Bloom · streak", G.DAILY[2], 158], ["Minutes", "next board · quests", G.MEADOW[2], 111], ["Seconds", "tap · chain · praise", G.LAGOON[2], 64]];
const ringSvg = `<svg width="430" height="430" viewBox="0 0 430 430">${rings.map(([t, d, c, r]) => `<circle cx="215" cy="215" r="${r}" fill="${c}" fill-opacity=".10" stroke="${c}" stroke-width="2.5"/><text x="215" y="${215 - r + 17}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="14" fill="${c}">${t}</text><text x="215" y="${215 - r + 31}" text-anchor="middle" font-family="Inter" font-size="9.5" fill="${P.ink}">${d}</text>`).join("")}${K.flower(215, 222, 24)}</svg>`;
pages.push(page("Flows", ACC.flow, "Four loops, like the rings of a flower", "Engagement works on four time scales. Each flow on the next pages strengthens one ring; together they give a reason to tap, to play one more, to return tomorrow and to stay for months.",
  `<div style="display:flex;gap:22px;align-items:flex-start"><div style="flex:none">${ringSvg}</div><div style="flex:1">` +
  table(["Flow", "Ring", "In one line"], [["F1 First launch to first win", "Seconds → minutes", "Touch a puzzle in under 3 s; first win in under a minute"], ["F2 The core loop", "Seconds", "Rising notes, chains and spoken praise"], ["F3 Stuck and failing", "Seconds", "Kind failure, progress shown, mercy hint"], ["F4 Outcome and next", "Minutes", "A big clear and a one-tap next board"],
    ["F5 Daily Bloom and streak", "Days", "A forgiving daily ritual worth sharing"], ["F6 Garden journey", "Months", "Twelve gardens, chests, shaped boards"], ["F7 Quests and chests", "Minutes", "A shape and an end for each session"], ["F8 Self-expression and shop", "Months", "Styles with a live preview, honest prices"],
    ["F9 Coming back", "Days", "One message a day at most; a gift on return"], ["F10 Settings and comfort", "All", "Voice, larger text, reduce motion"], ["F11 Money, the respectful way", "All", "Rewarded only, never pushy"]], ["38%", "20%", "42%"]) + `</div></div>`));

// 8. F1 with screens
const F1 = { id: "F1", name: "First launch to first win (day 0)", goal: "touch a puzzle in under 3 s, win in under a minute, clear Level 3 in the first session.",
  steps: [["Open", "Splash under 1 s. No sign-in, no permission prompts.", "nothing before play"], ["Home, day 0", "Wordmark and a live board; a tap ring points at a free arrow.", "the store promise, live"],
    ["Tap the board", "The arrow flies out, petals bloom, a chime and ‘Nice!’. The big button starts Level 1.", "a win before Level 1"], ["Level 1", "Five free arrows, one coach line, no heart at risk.", "can't fail"],
    ["First clear", "Full bloom, 5★, ‘You did it!’, coins. Next level is the big button.", "praise + one more"], ["Levels 2–3", "Teach ‘blocked’ once. The tab bar slides in after Level 1; Daily and chest cards after Level 3.", "reveal, don't dump"]] };
pages.push(page("Flows", ACC.flow, "", "",
  `<div class="fh" style="margin-top:6px"><h1 style="margin:0"><span class="acc">F1</span> First launch to first win</h1><span class="g">Goal: ${F1.goal}</span></div>
  <div class="chain" style="margin-top:6px">${F1.steps.map((s, i) => `<div class="st"><span class="n">${i + 1}</span><h4>${s[0]}</h4><p>${s[1]}</p><span class="hk">${s[2]}</span></div>`).join('<div class="ar">›</div>')}</div>
  <div style="display:flex;gap:14px;align-items:flex-start">
   <div style="flex:1;display:flex;flex-direction:column;gap:8px">${box("What makes it engaging", ul(["The first touch is play, not a menu: the board the store promised moves under the finger.", "A guaranteed first win builds the ‘I can do this’ feeling every age group needs.", "Features arrive one at a time, so nothing overwhelms on day 0."]))}
   ${box("Change from today", ul(["Home's board is decorative today; it becomes live.", "The capsule ‘100 Coins · 2★H’ becomes coins · hints · streak.", "Daily, chest and ad buttons no longer show in minute one.", "Gemini's Q4 answer: option (b), Home first (D2)."]))}
   ${box("Measure", ul(["Time to first tap: median under 3 s.", "tutorial_begin → tutorial_complete → level_end (Level 3).", "Day-1 retention against the 1.1.0 baseline (n)."]))}</div>
   <div style="display:flex;gap:12px">${[["Day 0 Home", S.day0()], ["Level 1 coach", S.l1()], ["First win", S.firstWin()]].map(([t, s]) => `<div style="text-align:center"><div class="small" style="font-weight:700;margin-bottom:4px">${t}</div>${s.replace("zoom:0.6", "zoom:0.55")}</div>`).join("")}</div>
  </div>`));

// 9-13. Flow pairs
[["F2", "F3"], ["F4", "F5"], ["F6", "F7"], ["F8", "F9"], ["F10", "F11"]].forEach(([a, b]) => pages.push(page("Flows", ACC.flow, "", "", `<div style="height:6px"></div>${flow(F[a])}${flow(F[b])}`)));

// 14. Sound map
const notes = ["A", "C", "D", "E", "G", "A", "C", "D"];
const staff = `<svg width="100%" viewBox="0 0 520 120">${[0, 1, 2, 3, 4].map((i) => `<line x1="10" x2="510" y1="${30 + i * 14}" y2="${30 + i * 14}" stroke="${P.border}" stroke-width="1.5"/>`).join("")}${notes.map((nn, i) => { const x = 40 + i * 58, y = 100 - i * 9.5; return `<ellipse cx="${x}" cy="${y}" rx="9" ry="7" fill="${ACC.snd}" transform="rotate(-18 ${x} ${y})"/><line x1="${x + 8}" y1="${y}" x2="${x + 8}" y2="${y - 32}" stroke="${ACC.snd}" stroke-width="2"/><text x="${x}" y="${y + 20}" text-anchor="middle" font-family="Inter" font-size="10" font-weight="700" fill="${P.ink}">${i + 1} · ${nn}</text>`; }).join("")}</svg>`;
pages.push(page("Sound 1 of 3", ACC.snd, "Every event has a sound, a feel and, at milestones, a voice", "Most of the sound exists today in MusicEngine's synthesized style and stays. New: the voice lines (the only recorded clips), star chimes, coin ticks, chest and fanfare. Every voice line also shows as word art, so nothing depends on hearing it.",
  `<div style="display:flex;gap:14px"><div class="tight" style="flex:2.1">` + table(["Event", "Sound", "Haptic", "Voice (English)", "Status"], [
    ["Press an arrow", "Soft tick", "Light tick (Press.kt)", "—", "Today + tick"], ["Escape", "Pluck on A minor pentatonic; pitch by column, two steps up per chain (cap about 1.5 octaves); add a petal puff", "Light", "—", "Today + puff"],
    ["Chain grows", "Music arpeggio gets denser", "—", "—", "Today"], ["Chain 3 · 5 · 8 · 12 · 16", "Sparkle", "Medium", "Nice! · Great! · Excellent! · Awesome! · Unstoppable!", "New"],
    ["Blocked tap", "Low thud and a heart crack; no buzzer", "Double", "— (never a negative word)", "Today + crack"], ["Hint", "High ping", "Light", "—", "Today"],
    ["Board clear", "Rising run, stretched into a 1.2 s bloom swell", "Heavy", "5★ Fabulous! · 4★ Excellent! · 3★ Great job! · 1–2★ Well done!", "Today + voice"],
    ["Stars land", "Five rising chimes", "Light each", "—", "New"], ["Coins", "Odometer ticks (12 at most) and a clink", "—", "—", "New"],
    ["First clear ever", "Board clear", "Heavy", "You did it!", "New"], ["Daily Bloom clear", "Three-note bloom motif", "Heavy", "Brilliant!", "New"],
    ["Streak 7 · 30 · 100", "Flame whoosh", "Medium", "On a roll! · Amazing streak!", "New"], ["Clear after a revive", "Board clear", "Heavy", "What a comeback!", "New"],
    ["Garden complete", "Three-second fanfare", "Heavy", "Full bloom!", "New"], ["Fail", "Two soft falling notes", "—", "So close!", "New"], ["Chest opens", "Pop and shimmer", "Medium", "—", "New"]],
    ["16%", "35%", "11%", "26%", "12%"]) + `</div><div style="flex:1">${box("Climbing notes: the chain you can hear (keep)", staff + `<p class="small">In the app today (MusicEngine): every escape plucks a note on the A minor pentatonic scale, so any run sounds musical and never sour. Pitch follows the column and climbs two steps per chain; the music thickens as the chain grows. A blocked tap resets the chain, so the climb starts again. Keep it: the voice ladder sits on top. Candy Crush lifts its cascades a semitone at a time in the same spirit.</p>`, "t")}
  <div style="height:8px"></div>${box("Mix", ul(["Music ducks 8 dB while a voice line plays.", "Voice clips about 2 dB above effects; effects never clip.", "Haptics follow the system setting and the in-app switch.", "Three haptic types only: tick, double, heavy."]), "t")}</div></div>`));

// 15. Voice ladder
const ladder = [["3", "Nice!", 30], ["5", "Great!", 34], ["8", "Excellent!", 38], ["12", "Awesome!", 42], ["16", "Unstoppable!", 44]];
pages.push(page("Sound 2 of 3", ACC.snd, "The praise ladder: ‘Excellent!’, ‘Awesome!’, ‘Fabulous!’", "The voice rewards clean play. It climbs with the chain, crowns the clear, and stays quiet the rest of the time, so it never wears out.",
  `<div style="display:flex;gap:16px;align-items:flex-start"><div style="flex:1.1">${box("During a board: clean escapes in a row (no clock)", `<div style="display:flex;align-items:flex-end;gap:6px;height:190px;margin-top:6px">${ladder.map(([c, w, s], i) => `<div style="flex:1;text-align:center"><div style="display:flex;justify-content:center">${wordArt(w, s * 0.62, "#FFC94D", "#F0435A", "l" + i)}</div><div style="height:${30 + i * 26}px;background:linear-gradient(${ACC.snd},${G.DAILY[0]});border-radius:8px 8px 0 0;margin:2px 6px 0"></div><div style="font:800 11px Inter;margin-top:3px">×${c}</div></div>`).join("")}</div>`, "t")}
  <div style="height:8px"></div>${box("At the end of a board", `<div style="display:flex;gap:10px;align-items:center;justify-content:space-around">${[["5★ perfect", "Fabulous!"], ["4★", "Excellent!"], ["3★", "Great job!"], ["1–2★", "Well done!"]].map(([a, w], i) => `<div style="text-align:center">${wordArt(w, 24, "#FFC94D", "#F0435A", "e" + i)}<div class="small">${a}</div></div>`).join("")}</div><p class="small" style="margin-top:4px">Specials: ‘You did it!’ (first clear ever), ‘Brilliant!’ (Daily Bloom), ‘On a roll!’ and ‘Amazing streak!’ (streak 7 / 30 / 100), ‘What a comeback!’ (clear after a revive), ‘Full bloom!’ (garden complete), ‘So close!’ (fail, soft).</p>`, "t")}</div>
  <div style="flex:1">${box("Rules that keep it special", ul(["One line at a time, at least 2.5 s apart. A board-clear line replaces a chain line still waiting.",
    "Each chain tier speaks once per board: at most 3 chain lines and 1 clear line per board.", "Two takes per line; never the same take twice in a row.",
    "Silent on blocked taps, hints and menus. Never a negative word.", "Word art always shows, voice or not: deaf and hard-of-hearing players, and phones on mute, get the same moment.",
    "Reduce motion: word art fades in instead of bouncing.", "The voice follows the Sound and Voice praise switches and the media volume."]), "t")}
  <div style="height:8px"></div>${box("Our own words", `<p>Generic praise words (Nice, Great, Excellent, Awesome, Fabulous, Brilliant) plus one of our own, ‘Full bloom!’. We never use another game's catchphrases, such as Candy Crush's ‘Sweet’, ‘Tasty’ or ‘Divine’ (copyright note 03).</p>`, "t")}</div></div>`));

// 16. Voice production
pages.push(page("Sound 3 of 3", ACC.snd, "Making the voice, and proving it works", "About 17 lines, two takes each: roughly 34 short clips, under half a megabyte in total.",
  `<div class="cols c3">
  ${box("Casting brief", ul(["One warm, upbeat adult voice: smiling, natural, never shouting.", "Not a child or a cartoon: it suits every age and keeps the game clear of ‘made for children’ signals (D11).",
    "0.4–1.0 s per line, two takes each, same energy across the set.", "Ajay picks the voice from three samples."]), "t")}
  ${box("Delivery to Gemini", ul(["OGG Vorbis, mono, 48 kHz, about 96 kbps.", "Peak −1 dBFS, matched loudness, lead silence trimmed to 10 ms.", "Played with SoundPool, preloaded at start, next to MusicEngine's synthesized sounds.", "File names by line and take, for example <i>voice_excellent_1.ogg</i>."]), "t")}
  ${box("Where the voice comes from (D5)", `<p><b>A · AI voice with a commercial licence</b> (recommended): fast, cheap re-takes, same voice for new lines later; keep the licence terms next to the files.</p><p><b>B · A hired voice actor</b> with a games buyout licence: the warmest result, slower, needs a quote.</p><p><b>C · The phone's text-to-speech:</b> no cost, but robotic and different on every phone. Not recommended.</p>`, "t")}
  ${box("Languages (D4)", `<p><b>Recommended for 1.1.0:</b> one English voice and English word art in all seven languages, as many puzzle and rhythm games do; these strings are marked not to translate.</p><p><b>Later, if the data asks:</b> voice and word art per language (de, es, ja, ko, pt-BR, tr), each checked by a native speaker.</p>`, "t")}
  ${box("Prove it (D3, 1.1.0 only)", ul(["Remote Config <i>voice_default</i>: on for 50% of new installs, off for 50%, for 14 days.", "Read day-1 and day-7 retention, boards per session and voice-off rate per language from BigQuery (experiment user property + app version), as Block Bloom's Q14 answer showed.", "n beside every rate, GA4 bot-filtered (Law 1)."]), "t")}
  ${box("Decide after the test", ul(["Keep the voice on by default if retention is not worse and fewer than 1 in 4 new players mute it in their first session.", "If many mute it, keep word art and rising notes and make the voice opt-in.", "1.0.1 (offline) gets no voice: it has no Remote Config to test with."]), "t")}
  </div>`));

// 17. UI system
const sw = (name, hex, dark) => `<div style="flex:1;min-width:0"><div style="height:30px;border-radius:8px;background:${hex};border:1px solid ${P.border}"></div><div style="font:700 8.6px Inter;margin-top:2px">${name}</div><div class="small" style="font-size:8px">${hex}</div></div>`;
const garden = Object.entries(G).map(([k, [t, b, a]]) => `<div style="flex:1;min-width:0;border-radius:8px;overflow:hidden;border:1px solid ${P.border}"><div style="height:34px;background:linear-gradient(${t},${b})"></div><div style="height:7px;background:${a}"></div><div style="font:700 7.6px Inter;padding:2px 3px">${k === "INFINITE" ? "Endless" : k[0] + k.slice(1).toLowerCase()}</div></div>`).join("");
pages.push(page("UI system", ACC.ui, "The UI kit: the app's own colours, one type pair, big targets", "Always-light paper, navy ink and twelve garden tints stay (our identity under copyright note 03). What changes is hierarchy, size and motion.",
  `<div class="cols" style="grid-template-columns:1.3fr 1fr;gap:12px"><div>
  ${box("Core colours", `<div style="display:flex;gap:6px">${[["Paper", P.paper], ["Card", P.card], ["Soft", P.soft], ["Border", P.border], ["Ink", P.ink], ["Text 2", P.text2], ["Muted", P.muted], ["Heart", P.heart], ["Star", P.gold], ["Gold text", P.goldText], ["Petal", P.petal], ["Petal gold", P.petalGold]].map(([a, b]) => sw(a, b)).join("")}</div>`)}
  <div style="height:8px"></div>${box("Garden tints (top, bottom, accent), Endless and Daily", `<div style="display:flex;gap:5px">${garden}</div><p class="small" style="margin-top:4px">Accents keep 4.5:1 contrast on white for text. The page fades from a trace of the garden's tint to white; cards are white with no border; a clear takes the full garden colour.</p>`)}
  <div style="height:8px"></div>${box("Arrow styles (ArrowStyles.kt)", `<div style="display:flex;gap:8px">${STYLES.map(([nm, pr, t, h]) => `<div style="flex:1;text-align:center"><svg width="64" height="24" viewBox="0 0 60 26"><polyline points="6,20 6,8 40,8" fill="none" stroke="${t}" stroke-width="5"/><polygon points="54,8 40,1 40,15" fill="${h}"/></svg><div style="font:700 9px Inter">${nm}</div><div class="small">${pr ? pr.toLocaleString("en-US") + " coins" : "owned"}</div></div>`).join("")}</div>`)}
  </div><div>
  ${box("Type", `<div style="font:900 24px/1.1 Nunito">Nunito Black</div><p class="small">Word art and big numbers only (English, so Latin glyphs are enough). Open font licence.</p><div style="font:700 16px/1.2 Inter;margin-top:6px">Roboto (system) for all UI text</div><p class="small">Covers Japanese and Korean. Sizes 32 · 24 · 20 · 16 · 14 sp; nothing under 12 sp; tabular digits for counters.</p>`)}
  <div style="height:8px"></div>${box("Shape and touch", ul(["Cards 20 dp radius, no border, a soft shadow; chips 12 dp; pill buttons 56 dp (primary) and 48 dp (soft tint).", "Every target at least 48 dp; the game dock: three 64 dp icon buttons, 36 dp apart, each with a spoken label.", "Screen margin 20 dp, 4 dp grid; the main action sits in the thumb's half of the screen.", "Never colour alone: blocked = bump + outline + heart; stars have shape."]))}
  <div style="height:8px"></div>${box("Motion", ul(["200–300 ms; overlays spring in; stars land 120 ms apart.", "Screens slide by direction; scroll position kept per tab (WP-3).", "Reduce motion: 150 ms fades, no bounce, no shake (a red outline instead)."]))}
  </div></div>`));

// 18-22. Screens
const scr = (items, zoom = 0.6) => `<div class="screens">${items.map(([t, s, caps]) => `<div class="scol">${s.replace("zoom:0.6", "zoom:" + zoom)}<div class="cap"><h3>${t}</h3>${ul(caps)}</div></div>`).join("")}</div>`;
pages.push(page("Screens 1 of 5", ACC.ui, "Home and the board", "", scr([
  ["Home, returning player", S.home(), ["Capsule: coins · hints · streak.", "Garden card: tint, level, star ring, chest bar, live mini board, one big Play.", "Daily and Lucky chest side by side; quests below."]],
  ["Board in play", S.board(), ["‘Excellent!’ sits under the board, never over an arrow; voice plays with it.", "The pressed arrow lights up in the garden colour; a dotted path shows where it flies.", "Flowers where arrows left; three 64 dp icon buttons."]],
  ["Blocked tap and hint", S.stuck(), ["Red bump back toward the blocker, a heart breaks; soft sound, no words.", "After 20 s idle the Hint button glows.", "The hint pulses one free arrow."]]], 0.62)));
pages.push(page("Screens 2 of 5", ACC.ui, "The moments: clear, fail, garden complete", "", scr([
  ["Outcome: perfect bloom", S.outcome(), ["Full screen in the garden colour; ‘Fabulous!’ and five stars land one by one; then ‘No hearts lost · No hints’.", "One white card: the cleared board in flowers, coin odometer, New best, chest bar ‘1★ to chest’.", "Next level is the big white button; 2× coins, Replay and Home sit under it."]],
  ["Fail: so close", S.fail(), ["Progress ring: 11 of 13 cleared.", "Revive +2 hearts: an ad or 150 coins, equal buttons.", "Retry is free; second fail here gives a mercy hint."]],
  ["Garden complete", S.gardenDone(), ["‘Full bloom!’: twenty levels drawn as a bed of flowers.", "The 100★ chest opens: +400 coins, +4 hints.", "The next garden is revealed in its own colours."]]], 0.62)));
pages.push(page("Screens 3 of 5", ACC.ui, "Gardens, Daily Bloom and quests", "", scr([
  ["Gardens", S.gardens(), ["Opens at the current garden.", "Chest track 15–100★ with claimed marks.", "Cleared levels show stars; the next garden is teased in its colours."]],
  ["Daily Bloom calendar", S.calendar(), ["Streak hero with shield status.", "Cleared days bloom; a shield-saved day shows a shield; today has a ring.", "One button to play; share in the corner."]],
  ["Quests", S.quests(), ["Today and Achievements tabs.", "Progress bars and rewards on every quest; Claim when done.", "The next achievement's progress below."]]], 0.62)));
pages.push(page("Screens 4 of 5", ACC.ui, "Shop, settings and messages", "", scr([
  ["Shop", S.shop(), ["Style preview on a real board.", "All six styles with prices; the one in use is marked.", "Purchases clearly priced; Restore purchases."]],
  ["Settings", S.settings(), ["New: Voice praise, Reduce motion, Larger text.", "Sound, Music and Voice are separate switches.", "Reminder time is one tap."]],
  ["Notifications (one a day at most)", S.lock(), ["Daily: the main message, at the player's time.", "Chest nudge: only instead of the daily one.", "Win-back after 3+ days, with a gift."]]], 0.62)));
pages.push(page("Screens 5 of 5", ACC.ui, "Tablets and large screens", "Play asks us to remove the portrait lock (advisory on 1.0.1, version code 5). A two-pane landscape layout makes that safe and gives tablet players a better board.",
  `<div style="display:flex;gap:16px;align-items:flex-start"><div>${S.tablet().replace("zoom:0.5", "zoom:0.52")}</div><div style="flex:1;display:flex;flex-direction:column;gap:8px">
  ${box("Layout rules", ul(["Width 600 dp or more: board left on the page with the praise under it; panel right (level, hearts, arrows left, chain, chest bar, buttons).", "Portrait phones keep today's single column.", "The board scales to the height; zoom still works.", "Edge-to-edge with proper insets (the Android 15 advisory)."]), "t")}
  ${box("Share text (F5)", `<div style="font:600 11px/1.5 Inter;background:${P.soft};border-radius:8px;padding:8px">Arrow Bloom Daily #48 ✿<br>★★★★★ · no hints<br>12-day streak<br><span style="color:${P.text2}">(store link)</span></div><p class="small" style="margin-top:4px">Spoiler-free: no board layout, so it can go in any chat.</p>`, "t")}
  ${box("Store screenshots", `<p class="small">Tablet screenshots for the current 1.0.1 build (AB-BUG-04) are made now, from the build players get. After 1.1.0 ships, new phone and tablet screenshots come from these screens.</p>`, "t")}</div></div>`));

// 23. Accessibility + measurement
pages.push(page("Quality", ACC.ui, "All-ages checklist and how we will measure", "Gemini's builds are reviewed against this list; the numbers decide what stays.",
  `<div class="cols" style="grid-template-columns:1fr 1.15fr;gap:12px"><div>${box("All-ages checklist (every screen)", ul(["Text 14 sp or more; body 16 sp; Larger text ×1.2; layouts survive 200% system font size.",
    "Targets 48 dp or more; primary 56 dp; dock 64 dp with 12 dp gaps.", "Zoom on every board; no timer anywhere; no energy; hearts only per board.",
    "Never colour alone; word art for every voice line; Reduce motion honoured.", "Plain words: ‘Arrows fly the way they point.’",
    "Ads: the player's choice, standard rewarded formats that close easily, none before Level 3.", "Nothing child-directed: no chat, no loot boxes, no countdown offers, no cartoon voice.",
    "All seven languages fit at 130% text (German and Turkish run longest)."]), "t")}</div>
  <div>${table(["What", "How (GA4 recommended events where they exist)", "Watch for"], [
    ["Time to first tap", "first_open → first hero-board tap", "Median under 3 s"], ["Day-0 funnel", "tutorial_begin → tutorial_complete → level_end (Level 3)", "Baseline in week 1, then up"],
    ["Retention", "Day-1 and day-7 cohorts, bot-filtered", "Up against 1.1.0 today; n beside every rate"], ["Session depth", "level_start per session", "Up"],
    ["Praise", "praise_shown (tier)", "At least one per board, median"], ["Voice", "settings_change (voice off)", "Under 1 in 4 in session 1"],
    ["Daily habit", "daily start and complete; streak length", "Share of players with a 7+ streak"], ["Money", "rewarded views, purchases", "No rise in ad complaints or uninstalls"]], ["19%", "47%", "34%"])}
  <p class="small" style="margin-top:6px">Event names follow GA4's recommended game events (tutorial_begin, tutorial_complete, level_start, level_end, earn_virtual_currency, spend_virtual_currency, unlock_achievement) and reuse names already in the app where they exist. The Gemini specs list the exact parameters.</p></div></div>`));

// 24. Decisions
const D = [["D1", "Approve the eleven flows (F1–F11) as the target.", "Approve", "Trim flows for a smaller first release"],
  ["D2", "Day 0 lands on Home with a live board (Gemini's option b); tab bar after Level 1; Daily and chest after Level 3.", "Approve", "Straight into Level 1, Home after the first win"],
  ["D3", "Voice praise on by default, proven by a 50/50 Remote Config test for 14 days.", "Approve", "Off by default (opt-in)"],
  ["D4", "One English voice and English word art in all seven languages for 1.1.0.", "Approve", "Voice and word art per language now (7× the clips and checks)"],
  ["D5", "Make the voice with a licensed AI voice; Ajay picks from three samples.", "Approve", "Hire a voice actor (quote needed)"],
  ["D6", "Kindness rules: mercy hint after a second fail; streak repair within 24 h; idle hint glow.", "Approve", "Leave out"],
  ["D7", "Ads: rewarded only; none before Level 3; never the biggest button; 2× coins becomes a chip; interstitials stay off.", "Approve", "Keep today's layout"],
  ["D8", "The sightline is neutral: it shows the path, not whether it is free.", "Approve", "Colour it red or green (makes boards trivial)"],
  ["D9", "Three new settings: Voice praise, Larger text, Reduce motion.", "Approve", "Rely on system settings only"],
  ["D10", "Ship all of this in 1.1.0 only; the offline 1.0.1 is not ported.", "Approve", "Port to an offline 1.0.2"],
  ["D11", "Keep children out of the Play target audience; design for all ages without child-directed art or voice.", "Approve", "Join Families: certified ad SDKs only, no personalised ads, neutral age screen"]];
pages.push(page("Approval", ACC.ok, "Eleven decisions, all approved", "Ajay replied ‘approve all’ on 6 Dec 2026: every decision is approved as Claude recommended. The same evening Ajay chose UI direction A, ‘Closest to the screenshots’ (the three direction files are in directions/). Gemini builds from the specs in specs-1.1.0/: S0 first, then S1–S8.",
  table(["#", "Decision", "Claude recommends", "Alternative", "Ajay, 6 Dec"], D.map(([a, b, c, d]) => [`<b>${a}</b>`, b, `<b style="color:${G.MEADOW[2]}">${c}</b>`, d, `<b style="color:${G.MEADOW[2]};font-size:15px">✓</b>`]), ["5%", "50%", "11%", "28%", "6%"]) +
  `<div class="cols c3" style="margin-top:10px">${box("Then Claude", `<p>Writes one build spec per work package for Gemini (files, steps, acceptance tests, screenshots to prove it), in the order on page 2, and reviews each build.</p>`, "t")}${box("Then Gemini", `<p>Builds on <i>feat/v1.1-engagement-upgrade</i>, never on main; posts screenshots and test output; answers questions in the notes repo.</p>`, "t")}${box("Ajay", `<p>Approves this document; later merges and releases. Every Play Console step still needs a one-line go.</p>`, "t")}</div>`));

// 25. Sources
const SRC = [
  ["AARP Research: Gamers 50-plus (2023)", "aarp.org/research/topics/technology/info-2023/2023-gamers-50-plus.html"],
  ["AARP Research: Gaming for All, accessibility preferences (2024)", "aarp.org/pri/topics/technology/internet-media-devices/gamer-accessibility-preferences-older-adults/"],
  ["AARP press release: gaming study (22 Oct 2026)", "aarp.org/press/releases/2026-10-22-aarp-gaming-study/"],
  ["ESA: 2025 Essential Facts", "theesa.com/annual-esa-study-reveals-video-games-universal-appeal-across-generations/"],
  ["GamesBeat: average age of gamers hits 37 (ESA 2026)", "gamesbeat.com/average-age-of-gamers-hits-37-while-67-of-americans-play-esa-ceo-interview/"],
  ["CEPRO: ESA Essential Facts summary (older players and puzzles)", "cepro.com/news/esa-essential-facts-about-u-s-video-game-industry-report-finds-60-of-adults-are-gamers/618975/"],
  ["Quantic Foundry: Gamer Motivation insight report", "quanticfoundry.com/insight-report/"],
  ["PC Gamer: study analyses gaming tastes as we age", "pcgamer.com/study-analyses-gaming-tastes-as-we-age"],
  ["Udonis: puzzle games report (vendor blog)", "blog.udonis.co/mobile-marketing/mobile-games/puzzle-games-report"],
  ["Gameloft: Mothers who game", "gameloft.com/for-brands/news/mothers-who-game-the-new-face-of-casual-play"],
  ["Deloitte: Gen Z teens and gaming", "deloitte.com/us/en/insights/industry/technology/gen-z-teens-gaming.html"],
  ["Duolingo: Improving the streak", "blog.duolingo.com/improving-the-streak"],
  ["Duolingo: How the streak builds habit", "blog.duolingo.com/how-duolingo-streak-builds-habit"],
  ["Duolingo: How streaks keep learners committed", "making.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals"],
  ["TechCrunch: Wordle and New York Times user growth", "techcrunch.com/2022/05/04/wordle-new-york-times-user-growth"],
  ["Today via AOL: the Wordle word that ended 5.6 million streaks", "aol.com/exclusive-wordle-puzzle-ended-5-013624721.html"],
  ["Game Developer: Why Candy Crush Saga is so engaging, an audio breakdown", "gamedeveloper.com/audio/why-candy-crush-saga-is-so-engaging-an-audio-breakdown"],
  ["KIT: study of juicy game feedback", "publikationen.bibliothek.kit.edu/1000171104/152952099"],
  ["arXiv 2011.09201: juiciness in games", "arxiv.org/abs/2011.09201"],
  ["Gamebrain: Arrows – Puzzle Escape reviews", "gamebrain.co/game/arrows-puzzle-escape"],
  ["Gamebrain: Arrow Out Puzzle reviews", "gamebrain.co/game/arrow-out-puzzle"],
  ["Google Play: Families policy", "support.google.com/googleplay/android-developer/answer/9893335"],
  ["Google Play: target audience and app content", "support.google.com/googleplay/android-developer/answer/9867159"],
  ["UK ICO: top tips for games designers (Children's code)", "ico.org.uk/for-organisations/childrens-code-hub/top-tips-for-games-designers-how-to-comply-with-the-children-s-code"],
  ["JMIR mHealth 2023: usability guidelines for older adults (review)", "mhealth.jmir.org/2023/1/e43186"],
  ["JMIR Serious Games 2021: mobile game guidelines for adults 50+", "games.jmir.org/2021/2/e24449"]];

// UI v2 (6 Dec, afternoon): Ajay shared five store screenshots of another arrow game: "keep on similar lines".
// Three designers drew the same three screens; their renders are in assets/v2. Words only about the other game.
const img = (v, w) => `<img src="../assets/v2/direction-${v}.png" style="width:${w}px;display:block;border-radius:12px;border:1px solid ${P.border}">`;
pages.push(page("UI v2 · 1 of 2", ACC.ui, "UI v2: board first, in our own garden colours",
  "You shared five store screenshots of another arrow game and asked for our UI on similar lines. Three designers drew the same three screens, and each has its own file in directions/. You chose A, ‘Closest to the screenshots’, on 6 Dec (evening). Every screen in this PDF is drawn in A.",
  `<div style="display:flex;gap:14px;align-items:flex-start"><div style="flex:none">${img("A", 700)}</div><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px">
  ${box("What we take: the genre's best habits", ul(["The board is the hero, straight on the page: arrows and dots only; grid lines stay off until # is tapped.", "A calm top bar (back, Level, settings) over soft chips: arrows left, hearts, chain.", "Three round buttons without labels: Hint (with its count), Grid, Restart.", "A tapped arrow lights up with a dotted path; a hint makes the whole arrow glow.", "A bold full-screen moment when the board is cleared."]), "t")}
  ${box("What stays ours", ul(["The garden's colours on every screen: a trace of its tint on the page, its accent on chips and buttons, the full colour on a clear (Lagoon blue here, Meadow green, Sakura pink…).", "Flowers where arrows escaped, on the board and on the cleared board.", "Orange word art with the praise voice; stars, coins, the chest; Nunito and Inter."]), "t")}
  ${box("Never copied", "<p class='small' style='margin:0'>Their captions and wording, level layouts, board shapes, icon, palette and store-screenshot layout (03-COPYRIGHT-AND-DIFFERENTIATION.md).</p>")}
  </div></div>`));
pages.push(page("UI v2 · 2 of 2", ACC.ui, "The two directions not chosen, and what A keeps from them",
  "You chose A on 6 Dec (evening) after comparing the three files in directions/. A is built with these grafts from B and C; the box below is what changes in the code.",
  `<div style="display:flex;gap:16px">
  <div style="flex:1;min-width:0">${img("B", 495)}<h3 style="margin-top:7px">B · Bloom identity (not chosen)</h3>${ul(["A white board card on the garden tint, thick round lines, buttons with labels, word art above the board.", "<b>A keeps:</b> flowers where arrows escaped, coins and the chest bar on the clear card, word art with the voice."])}</div>
  <div style="flex:1;min-width:0">${img("C", 495)}<h3 style="margin-top:7px">C · Every age (not chosen)</h3>${ul(["One status bar with ‘5 left’, round back and settings buttons, word art above the board, a light clear screen with plain checks.", "<b>A keeps:</b> the ‘No hearts lost · No hints’ checks; praise that never covers an arrow (A puts it under the board)."])}</div>
  </div>
  <p class="small" style="margin:6px 0 0"><b>To watch in A:</b> on the blue Lagoon garden the clear screen reads close to the other game's. Every clear keeps its own garden's colour, our flowers, word art and wording; never their captions, layouts or icon.</p><div class="box t" style="margin-top:8px"><h3>Build changes for Gemini, checked against the 1.1 code (ArrowCanvas.kt)</h3><p class="small" style="margin:0">Lines stay as today: 0.13 of a cell, at most 5 dp, butt ends and sharp corners, the tail past the cell centre; dots at most 3 dp radius (A's file drew thinner lines; today's width reads better at every age and needs no code change). The board sits straight on the page, with no card; the page fades from a trace of the garden tint to white. A pressed arrow shows a dotted path to the edge. Chips are soft and tinted, 12 dp corners: ‘↗ 5’ (TalkBack: ‘5 arrows left’), bare hearts, a filled ‘Chain ×8’. The round buttons are 64 dp, icons only, each with a content description. Orange praise word art sits under the board, never over an arrow. A clear fills the screen in the garden colour, with one white card (the board in flowers, coins, New best, chest bar) and a white Next level. Flowers where arrows escaped are new.</p></div>`));

pages.push(page("Sources", ACC.res, "Sources", "Read on 6 Dec 2026. AARP, ESA, Duolingo, Google and the ICO are primary sources; vendor blogs and review aggregators are marked as weaker evidence and only used for direction.",
  `<div class="cols c2" style="gap:4px 18px">${SRC.map(([t, u], i) => `<div style="font-size:9.6px;line-height:1.35;padding:2px 0;border-bottom:1px solid ${P.border}"><b>${i + 1}.</b> ${t}<br><span style="color:${P.text2}">https://${u}</span></div>`).join("")}</div>
  <p class="small" style="margin-top:8px">Internal inputs: 09-CLAUDE-HANDOFF-CHECKLIST.md (sections D–F), 10-questions-for-gemini.md (Q1–Q4), 03-COPYRIGHT-AND-DIFFERENTIATION.md, and the live app on feat/v1.1-engagement-upgrade (colours, styles, quests, settings).</p>`));

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Arrow Bloom: flows, sound and UI/UX (6 Dec 2026)</title><style>${K.CSS}${K.DIRCSS[K.dir()]}</style></head><body>${pages.join("\n")}<script>addEventListener('load',()=>{const q=new URLSearchParams(location.search).get('p');if(q)document.querySelectorAll('.page').forEach((e,i)=>{if(i+1!=q)e.remove()});const r=[];document.querySelectorAll('.page').forEach((p,i)=>{const pb=p.getBoundingClientRect();let m=0;p.querySelectorAll('*').forEach(e=>{if(e.closest('.foot'))return;const b=e.getBoundingClientRect();if(b.height>0&&b.width>0)m=Math.max(m,b.bottom-pb.top)});if(m>pb.height-20)r.push((i+1)+':+'+Math.round(m-pb.height+20)+'px')});document.body.setAttribute('data-overflow',r.join(' ')||'none')})</script></body></html>`;
const out = path.join(__dirname, "..", "out", "flows-sound-uiux.html");
fs.writeFileSync(out, html, "utf8");
console.log(`pages=${pages.length} -> ${out}`);
