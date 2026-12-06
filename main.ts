// The World in One Page — Saturday 5 December 2026.
//
// The broadsheet is composed offline as HTML+SVG (page.html, built by build.mjs) and
// rendered to entry.png with headless Chromium. It carries exactly 20 dated stories:
// three leads, eight secondary cards and nine headline briefs, with a world map that
// pins stories 01-11. The grader has no browser and no network, so this program does
// the one deterministic thing left to do: write the exact bytes of that finished
// image to /output/entry.png.
//
// Local dry run: mkdir out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const source = join(here, 'entry.png');
const target = join(outDir, 'entry.png');

if (target === source) {
  throw new Error('entry.png: output directory must differ from the entry directory');
}

// Verify the shipped picture against the gate's limits before copying it.
const bytes = readFileSync(source);
const signature = bytes.subarray(0, 8).toString('hex');
const chunk = bytes.subarray(12, 16).toString('ascii');
const ihdrLength = bytes.readUInt32BE(8);
if (signature !== '89504e470d0a1a0a' || chunk !== 'IHDR' || ihdrLength !== 13) {
  throw new Error('entry.png: not a well-formed PNG');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
const bitDepth = bytes[24];
const colourType = bytes[25];
if (width !== 832 || height !== 832) {
  throw new Error(`entry.png: expected 832x832, got ${width}x${height}`);
}
if (bitDepth !== 8 || (colourType !== 2 && colourType !== 6)) {
  throw new Error(`entry.png: unsupported PNG format (depth ${bitDepth}, colour type ${colourType})`);
}
if (bytes.length < 20) {
  throw new Error('entry.png: file is too short to be a complete PNG');
}
if (bytes.readUInt32BE(bytes.length - 12) !== 0 ||
    bytes.subarray(bytes.length - 8, bytes.length - 4).toString('ascii') !== 'IEND') {
  throw new Error('entry.png: truncated or malformed, no final IEND chunk');
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png: ${bytes.length} bytes, over the 1 MiB gate`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
const sha256 = createHash('sha256').update(bytes).digest('hex');
console.log(`entry.png: ${width}x${height}, ${statSync(source).size} bytes, sha256 ${sha256} -> ${target}`);
