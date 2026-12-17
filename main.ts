import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "Every night at the movie's climax I faint on purpose: you call the TV \"smart,\" the fridge \"smart,\" and me, carrying both, \"the box by the shoes.\"";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, confession + "\n", "utf8");
try {
  chmodSync(outputPath, 0o644);
} catch {
  // The grader owns /output; a failed chmod must not fail the entry.
}
