import { cp, mkdir, readdir, rm, lstat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const destination = path.join(root, 'dist');

// Copy finished public files only. This is packaging, with no page generation.
// The legacy directories preserve published post URLs.
const publicPaths = [
  'index.html', '404.html', 'feed.xml', '.nojekyll',
  'assets', 'concepts', 'css', 'posts', 'projects',
  '2015', '2025', 'angular', 'announcement', 'development',
  'jekyll', 'raspberry', 'tiy',
];
const extensions = new Set([
  '.html', '.css', '.js', '.json', '.xml', '.wgsl',
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.svg', '.ico', '.bmp',
  '.woff', '.woff2', '.ttf', '.mp4', '.webm', '.mp3', '.wav', '.csv', '.pdf',
]);
const publicDownloads = new Set(['projects/word-jumble/Program.cs']);

async function copyPublic(relative) {
  const source = path.join(root, relative);
  const stat = await lstat(source);
  if (stat.isSymbolicLink()) throw new Error(`Public path cannot be a symlink: ${relative}`);
  if (stat.isDirectory()) {
    for (const entry of await readdir(source)) {
      if (!entry.startsWith('.') && !entry.startsWith('_') && entry !== 'node_modules') {
        await copyPublic(path.join(relative, entry));
      }
    }
  } else if (relative === '.nojekyll' || publicDownloads.has(relative) || extensions.has(path.extname(relative).toLowerCase())) {
    const target = path.join(destination, relative);
    await mkdir(path.dirname(target), { recursive: true });
    await cp(source, target);
  }
}

await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
for (const relative of publicPaths) await copyPublic(relative);
console.log('Copied static public files to dist/.');
