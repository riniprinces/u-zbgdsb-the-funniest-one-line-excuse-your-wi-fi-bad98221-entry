// One-line entry: the router explains itself, deadpan, and stops talking.
import * as fs from "node:fs";
import * as path from "node:path";

const EXCUSE: string =
  "Sorry, I dropped your call: your boss said 'let's circle back,' and I'm a router, not a roundabout.";
const LIMIT = 160;

function checkExcuse(text: string): void {
  const problems: string[] = [];
  if (text.trim() !== text) problems.push("leading or trailing whitespace");
  if (/[\r\n]/.test(text)) problems.push("more than one line");
  if (text.length === 0) problems.push("empty");
  if (text.length > LIMIT) problems.push(`${text.length} chars, over ${LIMIT}`);
  if (problems.length > 0) {
    throw new Error(`Invalid entry: ${problems.join("; ")}`);
  }
}

function saveExcuse(text: string): string {
  const candidates = ["/output/entry.txt", path.join(process.cwd(), "entry.txt")];
  let lastError: unknown = null;
  for (const target of candidates) {
    try {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, `${text}\n`, { encoding: "utf8" });
      return target;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Could not write entry.txt");
}

checkExcuse(EXCUSE);
const writtenTo = saveExcuse(EXCUSE);
process.stdout.write(`${EXCUSE}\n`);
process.stdout.write(`Wrote ${EXCUSE.length}/${LIMIT} characters to ${writtenTo}\n`);
