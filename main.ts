// A McDonald's-style cheeseburger squeezed into one followable line.
// Each step stays in cooking order: bun, patty with its cheese, stack, wrap.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const steps: string[] = [
  "Steam soft sesame bun",
  "sear thin 50g beef 45s/side+1g salt,melt American cheese on patty",
  "bottom bun:5g ketchup,2g mustard,5g diced onion,2 pickles,patty,top",
  "wrap",
];

const recipeLine: string = steps.join(";");

// Best-effort save: a read-only output folder must never crash the run.
function saveLine(targetDir: string): void {
  try {
    mkdirSync(targetDir, { recursive: true });
    writeFileSync(join(targetDir, "entry.txt"), recipeLine + "\n", "utf8");
  } catch {
    // Ignore write failures; the line is still printed below.
  }
}

saveLine(join(process.cwd(), "output"));
if (existsSync("/output")) {
  saveLine("/output");
}

console.log(recipeLine);
