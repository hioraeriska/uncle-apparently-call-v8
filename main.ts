import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opening = "Sorry—Nurse Delgado rang me at 8:54, not my sister, ";
const closing = "so by 9:03 I was signing as \"Uncle, apparently.\"";
const excuse = opening + closing;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
