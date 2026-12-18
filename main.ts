import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Hinge: the balancer itself becomes the outage, helpfully funnelling
   every user onto the single burning server instead of away from it. */
const line =
  "Load Balancer Unbalanced (it's routing every user to the one server that's on fire)";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
console.log(line);
