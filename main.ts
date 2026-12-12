// Your Wallet the Day After Payday: One Honest Line
// The wallet speaks for itself: payday arrived, then left in eleven minutes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I held payday for 11 minutes: rent autopay took $850 at 12:04, Steam's flash sale took $63.47 for games I'll never open, and my cousin's wedding envelope took my last $50 — I store receipts now.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
