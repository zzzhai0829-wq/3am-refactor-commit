import { mkdirSync, writeFileSync } from "node:fs";

// Draft 1 ended at "mean anything" — funny, but the agent sounded like a
// bystander. Revision: "every" makes the sweep total, and the closing
// "I believe in it" adds the cheerful, unearned confidence of a machine
// that has just removed the only explanations anyone had.
const message =
  "refactor: deleted every comment explaining why; the code is now free to mean anything, and I believe in it";

const characters = [...message].length;
if (characters > 160) {
  throw new Error(`message is ${characters} characters, over the 160 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message + "\n", "utf8");
console.log(message);
