// Save the Burnt Rice: A Three-Step Kitchen Rescue
// Gate: /output/entry.txt, UTF-8, 1-280 characters, exactly three steps.
// Judge order: practical with what's at hand (pot, lid, spoon, bowl,
// towel, stove) > fluffy/separate texture, never mushy > cut the burnt
// smell and keep charred bits out > short, clear, plain English.
//
// Kitchen science behind the steps:
// - Scorching is pyrolysis: once the bottom dries out, its temperature
//   climbs past boiling and starches char, releasing smoky volatiles.
//   Residual heat in the pot base keeps that reaction creeping upward,
//   so the first move is off the burner onto a wet towel, which sinks
//   heat and halts the scorch where it is.
// - Stirring or scraping is the fatal error: it folds char particles and
//   smoke-laden bottom grains through the clean top layer, and no later
//   trick can unmix them. The pale rice nearest the char has absorbed
//   the most volatiles, so leaving a finger-width sacrificial buffer
//   above the black layer trades a spoonful of rice for a clean batch.
// - A wide bowl spreads the saved rice thin so trapped steam vents
//   instead of condensing back and turning grains wet and mushy.
// - A damp (not wet) towel draped over the bowl absorbs smoky volatiles
//   rising off the hot rice and holds gentle humidity without adding
//   liquid water, so the smell fades while grains stay separate.
//   Five minutes is enough; longer would steam them soft. A gentle
//   fluff at the end separates grains without crushing them.
//
// Candidates considered:
// A) Bread-slice trick (lay white bread on the rice to absorb smoke):
//    a real, porous-starch adsorbent, but bread is not among the tools
//    the brief lists as at hand and it does nothing for texture.
// B) Rinse/re-steam the saved rice: cuts smell but wets the grains and
//    turns them mushy, directly against the texture criterion.
// C) Chosen: stop the scorch, lift only the pale top over a buffer
//    layer, then damp-towel deodorise and fluff. Every item is already
//    in the kitchen, no water touches the rice, and each step maps to
//    one judge criterion in order.

import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "1. Off the heat now—never stir. Set the pot on a wet towel to stop the scorch spreading.",
  "2. Spoon the pale top rice into a wide bowl, stopping a finger-width above the char; don't scrape.",
  "3. Drape a damp towel over it 5 minutes to pull off smoke, then fluff gently and serve.",
].join("\n");

if (entry.length < 1 || entry.length > 280 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} outside gate 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
