import { mkdirSync, writeFileSync } from "node:fs";

// What the rice cooker has been waiting to say, after years on the counter.
// Final: the burnt crust it has silently forgiven, scraped off its own floor
// night after night — and the turn lands in the last few words.
const LINE: string =
  "Seven years I've scraped your burnt rice off my floor and said nothing — tonight I'm burnt out, and you're eating the crust.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
