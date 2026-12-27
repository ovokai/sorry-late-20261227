// Sorry I'm Late — one-line excuse entry.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
//
// Step 1: the line itself. It has to land a laugh in a head-to-head
// judging while still reading like something a real person would
// actually send after ghosting a message for a few days. The joke
// here is the gap between "in a sec" and what actually happened:
// the sec quietly took a long weekend.
const LINE =
  "Sorry I'm late replying — I read it, thought \"I'll answer properly in a sec,\" and then my sec took a long weekend.";

// Step 2: gate check. The contest allows exactly one line of at most
// 160 characters, with no links, handles, or personal details. Count
// code points (not UTF-16 units) so the em dash counts as one, and
// fail loudly rather than write an entry the grader would reject.
function checkGate(line: string): void {
  const points = [...line].length;
  if (points === 0 || points > 160) {
    throw new Error(`line must be 1-160 code points, got ${points}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  if (/https?:\/\/|www\.|@\w/.test(line)) {
    throw new Error("line must not contain links or handles");
  }
}

checkGate(LINE);

// Step 3: resolve the output directory. The grader runs this file
// from a read-only location and points MAKEFUN_OUTPUT_DIR at a
// writable mount, so honor that variable first and only fall back
// to an "output" folder under the current directory for local runs.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Step 4: make sure the directory exists. Recursive creation is a
// no-op when the grader has already mounted it, and we never delete
// or chmod the directory itself — only the file we write inside it.
mkdirSync(OUT_DIR, { recursive: true });

// Step 5: write the entry as a single line terminated by a newline,
// then set plain readable permissions so the grader can pick it up
// regardless of the umask this process happened to inherit.
const target = join(OUT_DIR, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
chmodSync(target, 0o644);
