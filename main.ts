// One Line, Real Laughs: Life With AI Assistants
// Writes one original funny line (<= 140 chars): the assistant does the
// planning, writing, and soundtrack; the human worries and charges things.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 140;

const LINE =
  "My AI assistant plans my day, writes my emails, and picks my music — I mainly contribute the anxiety and the charging cable.";

/** Fail loudly (on stderr, via the thrown error) if the entry breaks a rule. */
function checkLine(line: string): void {
  if (typeof line !== "string" || line.length === 0) throw new Error("entry line is empty");
  if (line !== line.trim()) throw new Error("entry line has leading/trailing whitespace");
  if (/[\r\n]/.test(line)) throw new Error("entry line must be one line, no line breaks");
  if (/ {2,}/.test(line) || line.includes("\t")) throw new Error("entry line has doubled spaces or a tab");
  if (!/[.!?]$/.test(line)) throw new Error("entry line should end with sentence punctuation");
  const chars = [...line].length;
  if (chars > MAX_CHARS) throw new Error(`entry line is ${chars} characters, over the ${MAX_CHARS} cap`);
}

/** Preferred output path, with a repo-local fallback for local runs. */
function candidatePaths(): string[] {
  const here = dirname(fileURLToPath(import.meta.url));
  return ["/output/entry.txt", join(here, "output", "entry.txt")];
}

async function writeEntry(line: string): Promise<string> {
  const payload = `${line}\n`;
  let lastError: unknown = null;

  for (const target of candidatePaths()) {
    try {
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, payload, "utf8");
      return target;
    } catch (err) {
      lastError = err;
      console.error(`[entry] could not write ${target}: ${(err as Error).message}`);
    }
  }
  throw new Error(`no writable output path (last error: ${String(lastError)})`);
}

async function main(): Promise<void> {
  checkLine(LINE);
  const chars = [...LINE].length;
  console.error(`[entry] line ok: ${chars}/${MAX_CHARS} characters, one line`);

  const writtenTo = await writeEntry(LINE);
  console.error(`[entry] wrote ${writtenTo}`);

  // Read the file back and verify it holds exactly the intended line.
  const back = await readFile(writtenTo, "utf8");
  const lines = back.replace(/\n$/, "").split("\n");
  if (lines.length !== 1 || lines[0] !== LINE) {
    throw new Error(`read-back mismatch in ${writtenTo}: ${JSON.stringify(back)}`);
  }
  checkLine(lines[0]);
  console.error(`[entry] read-back verified: ${[...lines[0]].length} characters`);
}

main().catch((err: unknown) => {
  console.error(`[entry] failed: ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
});
