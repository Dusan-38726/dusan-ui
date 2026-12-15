// Checks where a dropdown opens (src/placeMenu.ts). Run by `npm run check`.
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(mkdtempSync(path.join(tmpdir(), 'place-')), 'placeMenu.mjs');
const res = await build({ entryPoints: [path.join(root, 'src/placeMenu.ts')], bundle: true, write: false, format: 'esm' });
writeFileSync(out, res.outputFiles[0].text);
const { placeMenu } = await import(pathToFileURL(out).href);

const layer = { layerWidth: 400, layerHeight: 800 };
const anchor = { x: 40, y: 100, w: 120, h: 40 };

// room below: opens 6pt under the anchor, lined up with its left edge
let p = placeMenu({ anchor, menuHeight: 200, width: 180, ...layer });
assert.deepEqual(p, { left: 40, top: 146, width: 180, maxHeight: 800 - 8 - 146 });

// no room below, room above: opens above, its bottom 6pt over the anchor
p = placeMenu({ anchor: { x: 40, y: 700, w: 120, h: 40 }, menuHeight: 200, width: 180, ...layer });
assert.equal(p.top, 700 - 6 - 200);

// fits neither side: keeps the larger side and scrolls (more room below here)
p = placeMenu({ anchor: { x: 40, y: 300, w: 120, h: 40 }, menuHeight: 900, width: 180, ...layer });
assert.equal(p.top, 346);
assert.equal(p.maxHeight, 800 - 8 - 346);

// fits neither side, more room above: opens above and scrolls, its top kept below the margin
p = placeMenu({ anchor: { x: 40, y: 500, w: 120, h: 40 }, menuHeight: 900, width: 180, ...layer });
assert.equal(p.top, 8);
assert.equal(p.maxHeight, 500 - 6 - 8);

// right-aligned: its right edge on the anchor's right edge
p = placeMenu({ anchor: { x: 200, y: 100, w: 120, h: 40 }, align: 'right', menuHeight: 100, width: 180, ...layer });
assert.equal(p.left, 200 + 120 - 180);

// kept inside the layer on both sides
p = placeMenu({ anchor: { x: 0, y: 100, w: 40, h: 40 }, align: 'right', menuHeight: 100, width: 180, ...layer });
assert.equal(p.left, 8);
p = placeMenu({ anchor: { x: 380, y: 100, w: 20, h: 40 }, align: 'left', menuHeight: 100, width: 180, ...layer });
assert.equal(p.left, 400 - 180 - 8);

// a menu wider than the layer is cut to fit it
p = placeMenu({ anchor, menuHeight: 100, width: 900, ...layer });
assert.equal(p.width, 400 - 16);

// no width: one edge is lined up and the content decides the rest
p = placeMenu({ anchor, menuHeight: 100, ...layer });
assert.deepEqual([p.left, p.right, p.width], [40, undefined, undefined]);
p = placeMenu({ anchor: { x: 200, y: 100, w: 120, h: 40 }, align: 'right', menuHeight: 100, ...layer });
assert.deepEqual([p.left, p.right], [undefined, 400 - 320]);

// the status bar and home bar are kept clear
p = placeMenu({ anchor: { x: 40, y: 740, w: 120, h: 40 }, menuHeight: 300, width: 180, ...layer, topInset: 50, bottomInset: 34 });
assert.equal(p.top, 740 - 6 - 300);
console.log('ok: dropdown placement');
