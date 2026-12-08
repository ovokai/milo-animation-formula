// Milo Animation Formula — make.fun entry
// Writes the scene-locked formula for "Milo the Orange Cat and the Rain
// Lantern" as a single text file. Deterministic: same output every run.
// Output dir comes from MAKEFUN_OUTPUT_DIR when set (the grader's /output),
// otherwise a local "output" folder next to the working directory.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 1: resolve the output directory (never delete or chmod the dir itself).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";

// Step 2: the formula text (filled in below).
const FORMULA = "MILO FORMULA — Prompt template: [LOCK] Milo, orange tabby cat, green eyes, white chest patch, red scarf, short legs, big round ears. [STYLE] Soft 3D Pixar look, warm amber light, teal rainy night, gentle film grain, 24fps. [SCENE] <one beat>. Workflow: 1) draw one character sheet, reuse it in every scene; 2) storyboard 6 scenes; 3) stills: SDXL, 30 steps, CFG 7, fixed seed 42, 1024x576; 4) animate: Runway Gen-4, motion 5, camera locked, 4s clips; 5) upscale to 1080p, grade warm highlights. SOUND LOCK: rain loop -18dB, lantern hum 220Hz sine -24dB, music-box waltz 90bpm, no dialogue, same mix in every scene. SCENES: 1 rainy street, Milo finds the lantern; 2 lantern flickers on; 3 Milo carries it home; 4 its glow spreads down the street; 5 neighbours gather in the light; 6 dawn, lantern still glowing. NEGATIVE: no extra limbs, no text, no watermark, no colour shift. QC: check every shot against the lock sheet; re-roll any drift.";

// Step 3: write entry.txt deterministically and make it world-readable.
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, FORMULA, "utf8");
chmodSync(file, 0o644);
console.log(`Wrote ${file} (${FORMULA.length} characters)`);
