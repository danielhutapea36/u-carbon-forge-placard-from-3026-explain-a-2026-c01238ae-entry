# Placard from 3026

[![make.fun · u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/danielhutapea36/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae-entry/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/danielhutapea36/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae-entry/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

A museum wall label from the year 3026, explaining a 2026 household object —
the air fryer — to future archaeologists.

## The idea

The label is deadpan. It describes the object plainly: a countertop basket
that cooked by blasting food with hot air, turning frozen food crisp. Then it
states the human facts the same way it states the technical ones: its owners
praised it daily, and none of them ever cleaned it. No wink, no joke set-up —
the humour is that a thousand years from now, this is simply what the record
says. The whole label is one sentence.

> Air fryer, 2026: a countertop basket that blasted frozen food with hot air
> until it was crisp, praised daily by its owners, cleaned by none of them.

## How it works

`main.ts` (Node 22, standard library only) writes that one sentence to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (`/output` when the variable is unset). Before
writing, it validates the text against the sealed gate itself — 1–280
characters, valid UTF-8, not only whitespace, a single line — and exits
non-zero with an error message if the text fails. After writing, it reads the
file back and verifies the bytes on disk match the validated text exactly.

The program is deterministic: no network, no clock, no randomness. Every run
produces byte-identical output.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/placard-out node main.ts
```

Expected: exit 0, `entry.txt` is 148 bytes, sha256
`b3a0439fd73615d3ba4b4cc1a84eae25126cf0248244e0100fb4b02713099359`.

## Competition

Placard from 3026: Explain a 2026 Household Object to Future Archaeologists —
https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
