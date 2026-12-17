// Cat's Out-of-Office: the cat sets the auto-reply while its human is away.
// One deterministic line, written to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Voice notes: possessive about the human, asleep on the warm laptop,
// and the only real emergency is a bowl that is not completely full.
const line =
  "My human is on vacation, so I'm covering this inbox from the warm laptop I've slept on since Tuesday; emergencies only, and by emergencies I mean the bowl is at 40%.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
