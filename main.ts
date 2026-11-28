// Writes the front page for Friday 27 November 2026 to the entry path.
// The page itself is edition.png, drawn from edition.html by render.mjs and checked in,
// so this program runs offline with the standard library and writes the same bytes every time.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const image = readFileSync(new URL('./edition.png', import.meta.url));

// Refuse to write anything the gate would reject: a PNG signature, at most 1 MiB, at most 1024x1024.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!image.subarray(0, 8).equals(PNG_SIGNATURE)) throw new Error('edition.png is not a PNG');
if (image.length > 1_048_576) throw new Error(`edition.png is ${image.length} bytes, over 1 MiB`);
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width > 1024 || height > 1024) throw new Error(`edition.png is ${width}x${height}, over 1024x1024`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), image);
