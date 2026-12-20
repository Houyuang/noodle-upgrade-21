import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One sentence, one upgrade: a yolk-and-Kewpie emulsion sauce.
// Beat 1: whisk yolk, measured mayo and grated garlic.
// Beat 2: temper slowly with hot broth (fault prevention, no scrambling).
// Beat 3: toss the noodles until garlicky silk coats each springy strand
// (final beat is a visible, tastable image, not a verdict word).
const entry =
  "Whisk 1 egg yolk with 1 tbsp (15g) Kewpie mayo and grated garlic, tempering slowly with hot broth, then toss the noodles until garlicky silk coats each springy strand.";

// Gate self-check: UTF-8 text, 1-180 characters, exactly one sentence
// (a single full stop, at the end; no abbreviation points inside).
const periods = (entry.match(/\./g) || []).length;
if (
  entry.length < 1 ||
  entry.length > 180 ||
  !entry.trim() ||
  periods !== 1 ||
  !entry.endsWith(".")
) {
  console.error(`gate check failed: ${entry.length} chars, ${periods} periods`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
