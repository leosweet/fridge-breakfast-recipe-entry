# fridge-breakfast-recipe-entry

A make.fun entry for [Fridge Raid Breakfast: The $5 Student Recipe Contest](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6): a program that writes one 10-minute, high-protein student breakfast recipe to `/output/entry.txt`.

[![make.fun](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![rank](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/leosweet/fridge-breakfast-recipe-entry/rank.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![reward](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/leosweet/fridge-breakfast-recipe-entry/reward.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)

## The recipe

**Sunrise Scramble Stack** — one pan, 10 minutes, about 45g protein, roughly $2.70 a serving. Cheesy scrambled eggs with wilted frozen spinach piled on wholemeal toast, with a Greek yogurt and oats bowl on the side. Every ingredient carries an amount, the steps run in cooking order, and the protein figure is broken down per ingredient so it reads as an honest rough estimate.

## How it was built

`main.ts` (Node 22, standard library only) writes the recipe text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The text is a fixed string — no randomness, no clock, no network — so both runs are byte-identical. A built-in guard refuses to write if the text ever left the 1–1000 character gate.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Referral

Built with make.fun — try it with referral code `zhhxa80s`: https://make.fun/r/zhhxa80s
