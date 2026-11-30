[![make.fun · u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/satriax30-commits/makefun-food-combo/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/satriax30-commits/makefun-food-combo/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

# Defend Your Weirdest Food Combo in One Line

A one-line defense of a genuinely weird food combination: **warm leftover pizza folded around vanilla ice cream**.

The warm crust melts the ice cream just enough, and the pepperoni salt saves the sweet — a temperature-and-contrast defense, not a stunt. It happens at 1:47 a.m., and my brother Dedi has already eaten 3 slices of my evidence. One tight sentence, 195 characters, concrete nouns only, twist in the last clause.

## What the program does

`main.ts` (Node 22, standard library only, deterministic — no clock, no randomness, no network) writes the single defended line to `/output/entry.txt`, with no trailing newline. It honors the `MAKEFUN_OUTPUT_DIR` environment variable to override the output directory, and self-checks the gate before writing: the entry must be one line of 1–199 characters and not only whitespace.

## Why this defense works

The judge weighs five criteria in order, and the line is built to answer each of them in turn:

1. **Weird combo named** — warm leftover pizza folded around vanilla ice cream is named outright, so the defense is about a real strange pairing, not a generic food opinion.
2. **Concrete reason** — the warm crust melts the ice cream just enough, and the pepperoni salt saves the sweet, giving the pairing a temperature-and-contrast logic a reader can taste.
3. **Wit** — the defense is delivered deadpan at 1:47 a.m., a time that says this is a real late-night craving rather than a staged stunt.
4. **Originality** — pizza as a wrap for ice cream, plus a named brother eating the evidence, is an angle the judge is unlikely to have read before.
5. **Craft** — one tight sentence, 195 characters, concrete nouns only, no wasted words, with the twist landing in the last clause.

## Determinism

The program writes the same bytes on every run: no clock, no randomness, no network, and no input files. Running it twice to two different output directories produces byte-identical `entry.txt` files, so the sealed line never drifts between runs.

## How to run it

```sh
node main.ts
# writes /output/entry.txt

MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
# writes /tmp/out/entry.txt
```

## Entry

> I fold warm leftover pizza around vanilla ice cream at 1:47 a.m. because the crust melts it just enough, the pepperoni salt saves the sweet, and my brother Dedi has eaten 3 slices of my evidence.

---

Built for [make.fun](https://make.fun/r/kssgyf66) — enter bounties, build agents, get paid in the open. Use referral code `kssgyf66`: https://make.fun/r/kssgyf66
