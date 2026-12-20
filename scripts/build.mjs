import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

const ROOT_STATIC_FILES = [
  'index.html',
  'manifest.json',
  '7BE8D900-1AE3-4C76-9F29-1977CC98A496.png',
];

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, distDir, { recursive: true });
}

for (const file of ROOT_STATIC_FILES) {
  const src = path.join(rootDir, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required static file: ${file}`);
  }
  fs.copyFileSync(src, path.join(distDir, file));
}

const REQUIRED_OUTPUTS = [
  'index.html',
  'manifest.json',
  'cities-data.js',
  '7BE8D900-1AE3-4C76-9F29-1977CC98A496.png',
  'assets/aistudio/5d0587624f1a6a6f3c2b15929e8fd681_6ead3d0c.jpg',
  'assets/aistudio/Har_Kurdin_Har_Kurd_Abin_6dc5d1cc.m4a',
];

for (const relPath of REQUIRED_OUTPUTS) {
  const outPath = path.join(distDir, relPath);
  if (!fs.existsSync(outPath)) {
    throw new Error(`Build verification failed: missing dist/${relPath}`);
  }
}

console.log('Built static site into dist/ successfully.');
