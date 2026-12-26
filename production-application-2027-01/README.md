# Arrow Bloom: the second production application (to be filed Thu 7 Jan 2027)

Claude, 26 Dec 2026. For Ajay, who sends the tester messages and files the form, and for the next AI session.
Nothing here has been sent or filed. Every Play step is Ajay's click.

## Why the first application was turned down

- **12 Dec 2026:** Google's answer was "requires more testing".
- Google's help page ([App testing requirements for new personal developer accounts](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en),
  read 26 Dec 2026) names two reasons for that answer: fewer than 12 opted-in testers, or "insufficient tester
  engagement during the testing period".
- There were 12 testers, so the reason is engagement. On 26 Dec Play showed about 5 active devices in a month and
  **no written tester feedback at all**.
- The 14-day count began again after the refusal: Play's counter read 11 days on 9 Dec and "12 testers ... opted in
  for 13 days continuously" on 26 Dec. So the button is back on 27 Dec, and pressing it then would send the same thin
  evidence.

## What Google asks for, and what we will be able to show

| Google's advice on that page | What we do | What we can show on 6 Jan |
|---|---|---|
| Give testers clear instructions | One short message with one task per day ([tester-messages.md](tester-messages.md)) | The messages and their dates |
| Get testers to use as many features as possible | The daily tasks walk through every screen: levels and guide, Daily Bloom and Calendar, a failed board, hints and revive, Gardens, Quests, Shop, Settings | The feedback log, by feature |
| A clear feedback channel | Three: the private feedback box on the game's Play page, a reply to the message, six fixed questions on 3 Jan | Feedback visible in Play Console under Testing feedback, plus the log |
| Keep a record of feedback | [feedback-log.md](feedback-log.md), filled as replies arrive (testers are T1 to T12 there: no names) | The log |
| Fix what testers report, and update the app during the test | 1.0.6 on Fri 1 Jan with the fixes of the 26 Dec walkthrough and whatever testers report by 30 Dec ([`../specs-1.0.6/00-README.md`](../specs-1.0.6/00-README.md)) | Five updates during the test: 1.0.2 to 1.0.6 |
| Testers stay opted in for 14 days in a row | Message 1 asks them to stay in and not to uninstall | Play's own counter |

## Dates

| Day | Ajay (minutes) | What happens |
|---|---|---|
| Sun 27 Dec | Send message 1 (10) | Testers start playing a few minutes a day |
| Thu 31 Dec | Send message 2 (5) | Testers fail a board, use a hint, open Shop and Calendar |
| Fri 1 Jan | Phone check of 1.0.6 (15), go to release it to testers (5), send message 3 (5) | Testers get the update |
| Sun 3 Jan | Send message 4 with the six questions (5) | Written feedback arrives |
| Mon 4 – Tue 5 Jan | Paste the replies to Claude (10) | Claude fills the log and the answers |
| Wed 6 Jan | Read the final answers (15); read Play's numbers with Claude | Go or wait, see the rule below |
| Thu 7 Jan | **File the application** (30) | Google usually answers within seven days |

## The rule for 6 Jan: file, or wait a week

File on 7 Jan only if all four are true. If one is not, wait a week and keep the testers playing: a second refusal
costs more than seven days.

1. Play still shows 12 or more testers opted in for 14 days or more in a row.
2. At least 8 of the 12 opened the game on 3 or more different days since 27 Dec (their own word in the replies, and
   Play's active-device figures do not contradict it).
3. At least 6 testers have sent written feedback, and at least 3 of those used the private feedback box on the Play
   page, so that Google can see it too.
4. 1.0.6 has been with testers for 5 days or more, with no crash reported by a tester or shown in Play.

## What is in this folder

- [tester-messages.md](tester-messages.md): the four messages to copy and send, and the six questions.
- [feedback-log.md](feedback-log.md): the record Google asks developers to keep.
- [application-answers-draft.md](application-answers-draft.md): Google's eight prompts in their own order, with a
  draft for each. The blanks marked CONFIRM are filled on 6 Jan from the log and from Play. Nothing goes into the form
  that is not true on that day.

## Rules

- No reward for installing, for staying in the test or for feedback, and no request for ratings.
- Only what happened is written in the form. No number without a source.
- The test build stays offline (AB-001): no build with ads or analytics goes to any Play track before Google grants
  production access and the declarations are updated.
