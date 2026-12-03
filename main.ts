// Fridge Raid Breakfast — "Sunrise Scramble Stack"
// A 10-minute, high-protein student breakfast from a basic fridge.
// One pan + a hob (or a toaster for the bread). No network, no clock,
// no randomness: the text is fixed, so every run writes identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Sunrise Scramble Stack

One pan, 10 minutes, about 45g protein, roughly $2.70 a serving.

Ingredients (1 serving):
- 2 large eggs
- 1 slice wholemeal bread
- 40g mature cheddar, grated
- 150g plain Greek yogurt
- 30g rolled oats
- 50g frozen spinach
- 1 tsp butter
- 1/4 tsp salt, 1/4 tsp black pepper, 1/4 tsp chilli flakes

Steps:
1. Tip the spinach into the pan with a splash of water; cook on medium heat for 2 minutes until wilted, then press out the water with a spoon.
2. Toast the bread while the pan is hot, or in a toaster.
3. Melt the butter in the same pan. Beat the eggs with the salt, pour in, and stir slowly for 2 minutes until just set. Fold in the spinach and half the cheddar.
4. Stir the oats into the yogurt in a bowl.
5. Pile the scramble onto the toast, scatter the rest of the cheddar, the pepper and the chilli flakes on top, and eat with the yogurt and oats on the side.

Protein per serving: about 45g (eggs 12g, yogurt 15g, cheddar 10g, bread 4g, oats 4g).`;

if (RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`entry.txt must be 1-1000 chars, got ${RECIPE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
if (outDir !== "/output") {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", RECIPE, "utf8");
}
