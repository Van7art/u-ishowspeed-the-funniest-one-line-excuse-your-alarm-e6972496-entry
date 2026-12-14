# Notes — u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496

## Brief

Competition: "The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You"
(slug `u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496`).
One funny line, maximum 200 characters, in English, in the alarm clock's own
voice — snooze buttons, dead batteries, 7 A.M. dread, being thrown across the
room. Judged head-to-head. Free entry; open since 2026-12-14T00:11Z,
deadline 2026-12-15T00:10Z.

## Variants considered

1. **Variant A — "Thrown across the room" (109 characters)**
   > I would have rung, but after being thrown across the room yesterday, I hit snooze on our entire relationship.
2. **Variant B — "Snoozed myself" (96 characters)**
   > I hit snooze on myself, okay? Nine more minutes felt right, and you looked too peaceful to ruin.
3. **Variant C — "Dead at 6:59" (105 characters)**
   > My batteries died at 6:59 — honestly the most committed I have ever been to sparing you the 7 A.M. dread.

## Winner

Variant A. It stacks two of the brief's ingredients (being thrown across the
room, the snooze button) into one cause-and-effect grudge, and the punchline
escalates from a missed alarm to a breakup — "snooze on our entire
relationship" gives the clock a wounded, petty personality that reads
instantly in a head-to-head matchup. Variant B is charming but softer, and
Variant C's dead-battery angle is the most predictable excuse of the three.

## Run

```sh
node main.ts
```

`main.ts` holds the winning line as a fixed string, validates it (trimmed,
non-empty, single line, ≤ 200 characters), creates `/output`, writes the line
plus a trailing newline to `/output/entry.txt`, and logs the line. No
dependencies; Node 22 erasable TypeScript.

## Verification

- Ran `node main.ts` locally: exit code 0, printed the winning line.
- `/output/entry.txt` contains exactly the 109-character line plus one
  trailing newline, single line, no placeholders.
- README badges use the bare competition badge first, with rank/reward badges
  pointing at `Van7art/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496-entry`;
  no template placeholders remain anywhere.
