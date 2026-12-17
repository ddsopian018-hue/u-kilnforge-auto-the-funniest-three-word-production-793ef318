import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Backup Was Decorative (restore found only a screenshot of the database)";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
console.log(line);
