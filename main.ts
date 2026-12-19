import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const files = readdirSync(inputDir);
const inputFile = files.find((name) => name.endsWith('.in'));
if (!inputFile) process.exit(1);
const id = inputFile.slice(0, -3);

// Patterns and replacements are pure ASCII, and every non-ASCII byte is >= 0x80,
// so latin1 preserves all bytes exactly while avoiding UTF-8 decode/encode work.
const text = readFileSync(join(inputDir, inputFile)).toString('latin1');
const sanitized = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

writeFileSync(join(outputDir, `${id}.out`), sanitized, 'latin1');
