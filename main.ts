import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const entry = "Yes, that's your hair — no, it doesn't get a vote today. You've got kind eyes, a 9 o'clock start, and someone who saved you the good mug.";

if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error('The entry must be a single line.');
}
if (entry.trim().length === 0) {
  throw new Error('The entry must not be empty or whitespace-only.');
}
if (Array.from(entry).length > 140) {
  throw new Error('The entry must not exceed 140 characters.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
await mkdir(outputDir, { recursive: true });
// Preserve the exact entry bytes: do not append a trailing newline.
await writeFile(join(outputDir, 'entry.txt'), entry, 'utf8');
