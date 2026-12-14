// Builds the gallery into one self-contained HTML file: gallery/dist/index.html
import { build } from 'esbuild';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

const entry = `
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { AppRegistry } from 'react-native';
import App from './App';
AppRegistry.registerComponent('gallery', () => App);
AppRegistry.runApplication('gallery', { rootTag: document.getElementById('root') });
`;

const result = await build({
  stdin: { contents: entry, resolveDir: here, sourcefile: 'entry.tsx', loader: 'tsx' },
  bundle: true,
  write: false,
  minify: true,
  format: 'iife',
  jsx: 'automatic',
  platform: 'browser',
  target: 'es2020',
  define: { 'process.env.NODE_ENV': '"production"', __DEV__: 'false', 'process.env.EXPO_OS': '"web"' },
  alias: {
    'react-native': 'react-native-web',
    'expo-blur': path.join(here, 'shims/expo-blur.ts'),
    'react-native-reanimated': path.join(here, 'shims/reanimated.tsx'),
  },
  resolveExtensions: ['.web.tsx', '.web.ts', '.web.jsx', '.web.js', '.tsx', '.ts', '.jsx', '.js', '.json'],
  loader: { '.js': 'jsx' },
  logLevel: 'warning',
  nodePaths: [path.join(root, 'node_modules')],
});

const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>dusan-ui gallery</title>
<style>html,body,#root{margin:0;min-height:100%;background:#0b0b0b}body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif}</style></head>
<body><div id="root"></div><script>${js}</script></body></html>`;
mkdirSync(path.join(here, 'dist'), { recursive: true });
writeFileSync(path.join(here, 'dist/index.html'), html);
console.log('wrote gallery/dist/index.html', Math.round(html.length / 1024), 'KB');
