import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Hinge: the load balancer, whose whole job is spreading traffic safely,
   has become the outage itself — calmly funnelling every single user
   onto the one server that is currently on fire. */
const line =
  "Load Balancer Unbalanced (it's routing every user to the one server that's on fire)";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
