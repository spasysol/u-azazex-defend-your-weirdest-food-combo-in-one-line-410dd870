import { mkdirSync, writeFileSync } from "node:fs";

// Kit gate for this bounty: entry must be 1-199 characters.
const MIN_LEN = 1;
const MAX_LEN = 199;

const LINE =
  "I put hot sauce on vanilla ice cream because the cold carries the heat like a taxi, and the spoon gets to be the passenger who never pays.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (line.length < MIN_LEN) {
    throw new Error(
      `entry too short: ${line.length} chars, minimum is ${MIN_LEN}`,
    );
  }
  if (line.length > MAX_LEN) {
    throw new Error(
      `entry too long: ${line.length} chars, maximum is ${MAX_LEN}`,
    );
  }
}

validate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
