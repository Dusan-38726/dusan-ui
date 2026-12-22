// Run before pushing a change: `npm run check`.
// 1. Type-checks the package.
// 2. Builds the gallery (every component drawn by the real code); a broken export fails the build.
// 3. Every component the package exports must be shown in the gallery, so a new component can't be added
//    without being drawn and looked at.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const run = (cmd, args) => execFileSync(cmd, args, { cwd: root, stdio: 'inherit' });

run('npx', ['tsc', '--noEmit', '-p', '.']);
run('node', ['gallery/build.mjs']);
run('node', ['scripts/placement.test.mjs']);

const index = readFileSync(path.join(root, 'src/index.ts'), 'utf8');
const gallery = readFileSync(path.join(root, 'gallery/App.tsx'), 'utf8');
// Exported names that start with a capital letter are components; the rest are tokens and helpers.
const exported = [...index.matchAll(/export \{([^}]*)\}/g)]
  .flatMap((m) => m[1].split(','))
  .map((n) => n.trim().split(/\s+as\s+/).pop())
  .filter((n) => /^[A-Z][A-Za-z]*$/.test(n) && !n.startsWith('type '));
// Things that are not drawn on their own: the theme type, and parts drawn through their parent.
const skip = new Set(['ListLines', 'Theme', 'ToastProps', 'ToastOptions', 'TabsItem', 'ToggleOption', 'SliderLevel', 'AlertChoice', 'ThemeProvider', 'Toaster', 'GLASS_CIRCLE', 'Glass', 'FilterPillText', 'FilterPillLabel', 'Text']);
const missing = exported.filter((n) => !skip.has(n) && !new RegExp(`<${n}[\\s>/]`).test(gallery));
if (missing.length) {
  console.error(`Not drawn in the gallery: ${missing.join(', ')}`);
  process.exit(1);
}
console.log(`ok: ${exported.length - skip.size} components exported and drawn in the gallery.`);
