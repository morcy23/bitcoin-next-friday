// Bitcoin next Friday: one number, one reason. Writes entry.txt only.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync(
  "/output/entry.txt",
  "BTC $51,250 on Friday Dec 18: Extreme Fear capitulation and a weekly close below the 50-week average leave trend funds short into thin year-end liquidity, so a further flush toward the $50k psychological level is more likely than a sustained recovery this week.\n",
);
