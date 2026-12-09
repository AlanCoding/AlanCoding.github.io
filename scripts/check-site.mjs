import { access, readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const origin = 'https://alancoding.github.io';
// Other repositories publish their own Pages sites on the same origin.
const siblingSites = ['/gravity-games/'];
const errors = [];
const files = await readdir(root, { recursive: true });
const htmlFiles = files.filter(name => name.endsWith('.html'));
const idsByPath = new Map();

for (const name of htmlFiles) {
  const text = await readFile(path.join(root, name), 'utf8');
  if (!/^<!doctype html>/i.test(text)) errors.push(`${name}: missing HTML doctype`);
  if (/\{%|\{\{/.test(text)) errors.push(`${name}: unexpanded template syntax`);
  if (/<script\b[^>]*src=["'][^"']*disqus|id=["']disqus_thread/i.test(text)) errors.push(`${name}: active comment integration`);
  idsByPath.set(name, new Set([...text.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1])));
}

let checkedLinks = 0;
for (const name of htmlFiles) {
  const text = (await readFile(path.join(root, name), 'utf8'))
    .replace(/<!--[^]*?-->/g, '').replace(/<script\b[^]*?<\/script>/gi, '');
  const pageURL = new URL('/' + name, origin);
  for (const match of text.matchAll(/\b(?:href|src|poster)\s*=\s*["']([^"']+)["']/g)) {
    const raw = match[1].replaceAll('&amp;', '&');
    const url = new URL(raw, pageURL);
    if (url.origin !== origin || siblingSites.some(prefix => url.pathname.startsWith(prefix))) continue;
    let relative = decodeURIComponent(url.pathname).replace(/^\//, '');
    let target = path.join(root, relative);
    try {
      if ((await stat(target)).isDirectory()) {
        relative = path.join(relative, 'index.html');
        target = path.join(root, relative);
      }
      await access(target);
      checkedLinks++;
      if (url.hash && idsByPath.has(relative) && !idsByPath.get(relative).has(decodeURIComponent(url.hash.slice(1)))) {
        errors.push(`${name}: missing anchor ${raw}`);
      }
    } catch {
      errors.push(`${name}: missing public target ${raw}`);
    }
  }
}

// Packaging must never expose authoring materials or repository instructions.
for (const name of files) {
  if (/\.(?:md|markdown|scss|py|pyc|prompt|db)$/i.test(name) || /(?:^|\/)(?:_scratch|node_modules|\.git)(?:\/|$)/.test(name)) {
    errors.push(`Private authoring file in publication: ${name}`);
  }
}
await access(path.join(root, '.nojekyll'));
const feed = await readFile(path.join(root, 'feed.xml'), 'utf8');
if (/\{%|\{\{|<generator>/i.test(feed)) errors.push('feed.xml: unresolved or obsolete generator content');
for (const [, link] of feed.matchAll(/<link>https:\/\/alancoding.github.io([^<]*)<\/link>/g)) {
  const relative = link.endsWith('/') ? `${link}index.html` : link;
  try { await access(path.join(root, relative)); }
  catch { errors.push(`feed.xml: missing post ${link}`); }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${htmlFiles.length} static pages, ${checkedLinks} internal links, RSS targets, and publication exclusions.`);
}
