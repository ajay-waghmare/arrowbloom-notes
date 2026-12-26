# Arrow Bloom: draft answers for the production application

Claude, 26 Dec 2026. Google's form has three parts and eight prompts
([help page](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en), read 26 Dec 2026). The
prompts below are in Google's order, in the help page's wording; the form itself may word them a little differently.

**How to use this.** Each answer is written as it should read on Wed 6 Jan. Every `[CONFIRM: ...]` is filled that day
from [feedback-log.md](feedback-log.md) and from Play Console. If a sentence is not true on 6 Jan, it is cut, not
softened. The help page states no length limit; keep each answer near the length shown, and shorten it if the form
shows a limit. Leaving the page before pressing Next loses what was typed, so paste from this file.

## Part 1 · About your closed test

### 1. How easy was it to recruit testers? (a choice from a list)

Pick the option that is true. The page does not list the options.

Note for Ajay: the testers came from the list of people who had agreed to test Block Bloom. Finding 12 was not the
hard part; getting them to play was. If the form has a text box for how they were recruited, write:

> I invited people who had already agreed to test my first game, by `[CONFIRM: message, email or both]`. 12 joined
> and stayed in the test.

### 2. Tester engagement: did testers use all features, and did their use match what you expect from real players?

> 12 testers stayed in the test throughout. In the first weeks most of them installed the game and few played it, so
> from 27 Dec I sent each tester one short task a day: the first levels and the first-time guide; then Daily Bloom
> and the Calendar; then failing a board on purpose, hints and the revive; then Gardens, Quests, the Shop's arrow
> styles and Settings (Larger text, Reduce motion). Between 27 Dec and 6 Jan, `[CONFIRM: N]` testers played on
> `[CONFIRM: N]` or more days. `[CONFIRM from the log's feature table: "Every feature was used by at least one tester"
> or name what was not used.]`
>
> Their use was close to what I expect from players: a few minutes at a time, one to five boards a day
> `[CONFIRM from the six questions]`. Two differences: testers tried things on purpose that players meet by chance,
> such as failing a board; and the test build has no ads. The public release adds optional rewarded videos, which I
> will check in internal testing before it is released.

The last sentence is a recommendation: it is true, it answers "observed differences", and it avoids a surprise when
the public build is uploaded. Ajay may cut it; nothing else changes.

### 3. Summarise the feedback from testers, and say how it was collected

> I collected feedback in three ways: the private feedback box on the game's Play page, replies to my daily
> messages, and six fixed questions on 3 Jan (phone, days played, what was confusing, what broke, level reached,
> would they keep the game). I kept a dated log. `[CONFIRM: N]` testers sent written feedback.
>
> Main points: `[CONFIRM: 3 to 5 real items from the log, in the testers' own terms]`.
>
> I also walked through every screen on a small phone, a normal phone and a tablet. That found: a half-played level
> was lost when the Daily board was opened; streak repair was unreliable; buttons on the win screen could be pressed
> before they were visible; the second level was much harder than the first.

## Part 2 · About your game

### 4. Target audience (be specific)

> Teens and adults, 13 and over, who like calm logic puzzles they can play for a few minutes at a time, such as on a
> commute or in a break. It suits older players as well: there is no timer, and Settings has Larger text and Reduce
> motion. It is not designed for children.

`[CONFIRM: this matches the age groups declared in Play Console (13–15, 16–17, 18 and over).]`

### 5. What makes your game unique

> Every arrow that escapes grows a flower, so a solved board turns into a small garden, and gardens fill as the
> player moves on. The game praises careful play, never speed: there is no timer. A board cannot become unsolvable,
> a mistake costs a heart, not the level, and a missed day of the daily puzzle can be repaired. It plays offline, in
> seven languages, with large-text and reduced-motion options.

`[CONFIRM against the build that ships: "plays offline" stays true for 1.1.0 (ads are optional); seven languages: en, de, es, ja, ko, pt-BR, tr.]`

### 6. Estimated installs in the first year (a choice from a list)

Pick the **lowest** range that the form offers. The January plan expects a few hundred installs, not thousands.

## Part 3 · About your production readiness

### 7. Changes made because of the closed test

> Five updates went to testers during the test. 1.0.2 (9 Dec): redesigned screens with a clearer board, sound,
> large-text and reduced-motion settings, and tablet layouts. 1.0.3 (10 Dec): a crash in the Shop fixed, cards that
> are easier to read, more levels. 1.0.4 and 1.0.5 (10 Dec): a guide for first-time players, flowers that are easier
> to see, a real voice for praise. 1.0.6 (1 Jan): a half-played level and a half-played Daily
> board are now both kept; streak repair works after a restart; buttons on the win screen wait until they are
> visible and the screen fits small phones; a question before a board is restarted; gentler second and third levels;
> a "Send feedback" row in Settings. `[CONFIRM: keep only what the released 1.0.6 contains; add the items that came
> from testers, by name of the problem.]`

### 8. How you decided the game is ready for production

> 1.0.6 has been with testers for `[CONFIRM: N]` days. In that time `[CONFIRM from Play Console and the log: "no
> crash or freeze was reported or shown" or the real count]`. `[CONFIRM: N]` of 12 testers said they would keep the
> game. The automated tests pass on every build (rules, saved games, every language), and I checked each screen on a
> small phone and a tablet, with large text, before each update. The problems found in testing are fixed, and what is
> left is polish that I can ship in updates.

`[CONFIRM: the last clause is true only if the 6 Jan rule in the README is met.]`

## Do not write

- A number that is not in the log or in Play Console.
- "All testers", "daily" or "no crashes" unless the log shows exactly that.
- Anything about ratings, rewards or installs promised by others.
- Praise of the game in sales language. The reviewer wants evidence of testing.
