// The Thursday Wire — entry publisher for the make.fun news-image bounty.
//
// This program does one small job: it takes the finished front-page image
// (entry.png, sitting next to this file), sanity-checks it against the
// competition's size limits, and copies it into the output directory that
// the runner points at through MAKEFUN_OUTPUT_DIR ("/output" by default).
//
// Only the Node.js standard library is used, so `node main.ts` is all it
// takes to run it.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The bounty gate: the picture may be at most 1024x1024 pixels and the
// file at most 1 MiB. Anything bigger scores zero, so we refuse early.
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;
const MAX_BYTES = 1_048_576;

// Every PNG file starts with this fixed eight-byte signature.
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(message: string): never {
  console.error(`thursday-wire: refusing to publish — ${message}`);
  process.exit(1);
}

// entry.png lives in the same directory as this script.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");

let image: Buffer;
try {
  image = readFileSync(sourcePath);
} catch {
  fail(`could not read ${sourcePath}`);
}

// Check the size cap before trusting anything else about the file.
if (image.length > MAX_BYTES) {
  fail(`entry.png is ${image.length} bytes, over the ${MAX_BYTES}-byte limit`);
}

// A real PNG announces itself with the magic bytes above.
const looksPng = PNG_MAGIC.every((byte, i) => image[i] === byte);
if (!looksPng) {
  fail("entry.png does not start with the PNG signature");
}

// The first chunk after the signature must be IHDR — its label sits in
// bytes 12–15. Checking it means the offsets below really do hold the
// dimensions and not some other chunk's payload.
const ihdrLabel = image.toString("ascii", 12, 16);
if (ihdrLabel !== "IHDR") {
  fail(`expected the IHDR chunk first, found "${ihdrLabel}"`);
}

// The IHDR chunk holds the width and height as big-endian 32-bit
// integers at byte offsets 16 and 20.
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width > MAX_WIDTH || height > MAX_HEIGHT) {
  fail(`entry.png is ${width}x${height}, over the ${MAX_WIDTH}x${MAX_HEIGHT} limit`);
}

// Copy the verified image into the output directory, creating the
// directory (and any missing parents) first.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, join(outDir, "entry.png"));

console.log(`thursday-wire: entry.png ${width}x${height}, ${image.length} bytes — copied to ${outDir}`);
