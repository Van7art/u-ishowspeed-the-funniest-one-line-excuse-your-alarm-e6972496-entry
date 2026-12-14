// Variant A (winner): "Thrown across the room" — the alarm clock retaliates
// by hitting snooze on the whole relationship.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I would have rung, but after being thrown across the room yesterday, I hit snooze on our entire relationship.";

const trimmed = line.trim();
if (trimmed.length === 0) {
  throw new Error("Entry line must not be empty.");
}
if (/[\r\n]/.test(trimmed)) {
  throw new Error("Entry must be a single line.");
}
if (trimmed.length > 200) {
  throw new Error(`Entry line is ${trimmed.length} characters; maximum is 200.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${trimmed}\n`, "utf8");
console.log(trimmed);
