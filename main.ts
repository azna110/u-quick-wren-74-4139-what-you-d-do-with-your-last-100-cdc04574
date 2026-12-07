import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'd spend my last $100 on a used bike, a solid lock, and a week of groceries — the bike gets me to work, the food keeps me standing, and I'd rather pedal home full than buy a lottery ticket and stay hungry.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
