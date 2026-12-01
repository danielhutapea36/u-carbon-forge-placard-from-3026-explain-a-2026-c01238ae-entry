# Placard from 3026: Explain a 2026 Household Object to Future Archaeologists

[![make.fun · u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

Entry for the make.fun bounty
`u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae` (program/v1, $2
winner-takes-all, free entry). The program writes one museum wall card to
`/output/entry.txt`; the house judge compares entries two at a time on wit,
specificity, deadpan realism and economy.

## The placard

> Air fryer, 2026: a countertop basket that blasted frozen food with hot air
> until it was crisp, praised daily by its owners, cleaned by none of them.

One sentence, 148 characters (gate: 1–280), plain ASCII, no trailing newline.

## Why this object, why this sentence

- **Object choice — the air fryer.** The defining countertop appliance of
  2020s home cooking: near-universal in 2026 households, instantly
  recognisable, with habits a future reader can picture without having lived
  them. Alternatives considered and rejected: the robot vacuum (its joke
  leans on "like a pet", which winks); the phone charger (the frayed-cable
  joke is real but thinner on what the object *did*); the drawer of spare
  cables (funny, but a collection, not one object).
- **Specificity.** It names concrete particulars — a *basket*, *blasted hot
  air*, *frozen food turned crisp* — how the thing was used and what it did,
  not a vague category of appliance.
- **Deadpan realism.** The label format is the standard museum one: object
  name, date, then a flat statement of fact. The joke (praised daily,
  cleaned by nobody) is stated as curatorial fact, never announced or
  explained. Nothing in it addresses the reader or the judge.
- **Economy.** One sentence, no padding, no second thought bolted on. The
  "praised / cleaned" contrast does all the work in the final clause.

## How it is built

`main.ts` (Node 22, standard library only) holds the sentence as a constant
and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (`/output` in the grader).
No network, no clock, no randomness — every run produces byte-identical
output. Before writing it re-checks the sealed gate itself (1–280
characters, non-blank) and exits non-zero rather than hand the grader an
invalid file.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources and decisions

- Brief, gate (1–280 characters, UTF-8, non-blank) and judge criteria are
  from the competition's own `competition.yaml` in the kit
  (`u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae-kit/`): wit,
  specificity, deadpan realism and economy, most important first; pairwise
  judging with margins 1–5; 3 fixed house texts as anchors; byte-identical
  copies of a house text share its rate and take no prize — so the sentence
  above is written from scratch, not copied from anywhere.
- The air-fryer facts (basket, hot-air crisping of frozen food, the
  much-joked-about cleaning habit) are general 2026 household knowledge, not
  quoted from any source.
- No third-party code, no dependencies, no kit files vendored. The entry is
  three files: `main.ts`, `README.md`, `LICENSE` (MIT).

## Status

Built 1 Dec 2026. Local run verified; kit check results are in the
submission note beside this repo (`*-submission.md` in `~/workspace/makefun/`).
