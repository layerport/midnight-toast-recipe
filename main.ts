// Midnight Honey-Chilli Peanut Toast — make.fun entry.
// Writes one short toast recipe (one slice of bread, four pantry
// ingredients) to /output/entry.txt. Node 22, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = [
  "Midnight Honey-Chilli Peanut Toast",
  "",
  "Take one thick slice of white bread and toast it until golden at the",
  "edges and still soft in the middle. While it is hot, spread it thickly",
  "with salted butter so it melts into the crumb, then a generous layer of",
  "crunchy peanut butter. Drizzle honey over the top in zigzags and",
  "scatter a pinch of chilli flakes across it. The heat blooms in the warm",
  "honey, the peanuts stay crunchy, and every bite lands salty, sweet and",
  "just a little dangerous. Eat it standing up, over the sink, at midnight.",
  "Five minutes; the only washing-up is the knife.",
].join("\n");

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
