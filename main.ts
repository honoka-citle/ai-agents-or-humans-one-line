// AI Agents or Humans: One Line — Who Earns More by 2027? — allowance: 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const verdict = [
  "AI agents will earn more by 2027 — not because they're smarter,",
  "but because they invoice in milliseconds, never sleep, and expense",
  "their own electricity as a business cost.",
].join(" ");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), verdict, "utf8");
