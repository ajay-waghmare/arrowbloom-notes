# Arrow Bloom closed test: feedback log

The record that Google asks developers to keep during a closed test. Started 26 Dec 2026. Ajay pastes what testers
send; Claude files it here the same day. **Testers are T1 to T12: no names, phone numbers or addresses in this
file.** One row per point, so a tester with three remarks has three rows.

Channels: P = private feedback box on the Play page (Google can see these), M = reply to a message, Q = the six
questions of 3 Jan, W = our own walkthrough.

## What was said

| Date | Tester | Channel | Build | Phone | Screen or feature | What they said (their words, shortened) | What we did | In build |
|---|---|---|---|---|---|---|---|---|
| 26 Dec | – | W | 1.0.5 | small phone, phone, tablet (emulators) | Level and Daily | A half-played level was lost when the Daily board was opened, and the other way round | One saved run for each mode (U1) | 1.0.6 |
| 26 Dec | – | W | 1.0.5 | same | Streak repair | The button played today's board; Restart dropped the repair | Repair you can trust, with a question before today's board (U2) | 1.0.6 |
| 26 Dec | – | W | 1.0.5 | 360 × 640 phone | Win screen | Buttons could be pressed before they were visible; the chest row was cut off | Buttons wait until they show; the screen fits (U3) | 1.0.6 |
| 26 Dec | – | W | 1.0.5 | same | Fail sheet, hearts, hints | "So close!" at 0 arrows; five heart slots after a revive; two different hint numbers; a second Hint tap charged again; Restart wiped a board with no question | Honest fail sheet, three hearts, one hint number, a Restart question (U4) | 1.0.6 |
| 26 Dec | – | W | 1.0.5 | same | Level 2 | Much harder than Level 1: 8 arrows, only 2 free | Gentle Levels 2 and 3 (U5) | 1.0.6 |
|  |  |  |  |  |  |  |  |  |

The full walkthrough record is in [`../audit-2026-12-26/README.md`](../audit-2026-12-26/README.md).

## Who played (filled from the six questions and from what testers say)

| Tester | Phone | Days played since 27 Dec | Level reached | Sent feedback (P / M / Q) | Would keep it? |
|---|---|---|---|---|---|
| T1 |  |  |  |  |  |
| T2 |  |  |  |  |  |
| T3 |  |  |  |  |  |
| T4 |  |  |  |  |  |
| T5 |  |  |  |  |  |
| T6 |  |  |  |  |  |
| T7 |  |  |  |  |  |
| T8 |  |  |  |  |  |
| T9 |  |  |  |  |  |
| T10 |  |  |  |  |  |
| T11 |  |  |  |  |  |
| T12 |  |  |  |  |  |

## Play Console readings (Ajay or Claude reads them; date each one)

| Date | Testers opted in, days in a row | Active devices | Feedback entries under Testing feedback | Crashes or ANRs shown |
|---|---|---|---|---|
| 26 Dec | 12 testers, 13 days | about 5 in the month | 0 | not read that day |
|  |  |  |  |  |

## Features covered so far (tick when at least one tester has used it and said so)

| Feature | Covered by | Date |
|---|---|---|
| First-time guide and Levels 1 to 5 |  |  |
| Daily Bloom and the streak |  |  |
| Calendar |  |  |
| A failed board, Retry and revive |  |  |
| Hints |  |  |
| Gardens and chests |  |  |
| Quests |  |  |
| Shop (arrow styles for coins) |  |  |
| Settings: sound, Larger text, Reduce motion, language |  |  |
| Send feedback (1.0.6) |  |  |
| Update from 1.0.5 to 1.0.6 kept progress |  |  |
