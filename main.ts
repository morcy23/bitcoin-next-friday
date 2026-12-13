import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, "$51,250: after a month of heavy selling, dip-buyers are defending higher lows, so a relief bounce back through the $50k level is the path of least resistance.\n");
