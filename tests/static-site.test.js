import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const read = relative => readFile(new URL(`../${relative}`, import.meta.url), 'utf8');

test('the archive preserves the published legacy URLs', async () => {
  const archive = await read('posts/index.html');
  const legacy = [
    'development/games/threejs/2026/05/28/gravity-games-phase-one.html',
    'projects/updates/2026/05/17/first-breath-wip.html',
    '2025/10/08/l1-diamond-nitrogen-factory.html',
    '2025/10/01/castle-ledger-ledger.html',
    'development/games/webgl/2025/09/30/rapid-fire-free-throws.html',
    'development/games/2025/09/19/minesweeper-from-the-trenches.html',
    'announcement/updates/2025/09/18/ai-authored-redesign-announcement.html',
    'angular/javascript/2016/03/03/learning-angular-through-blog-comments.html',
    'tiy/machine_learning/music/2016/03/03/machine-learning-with-music.html',
    'raspberry/git/server/practice/2016/02/21/setup-of-a-git-remote.html',
    '2015/11/27/first-blog-post.html',
    'jekyll/comments/update/2015/02/24/new-disqus-comments.html',
  ];
  for (const url of legacy) {
    assert.ok(archive.includes(`href="/${url}"`), url);
    await access(new URL(`../${url}`, import.meta.url));
  }
});

test('Medium summaries disclose authorship first and distinguish source dates from publication', async () => {
  const summaries = [
    ['lunar-mass-launchers', '2026-11-25', 8],
    ['giant-fusion', '2026-11-02', 3],
    ['aerocyclers', '2026-10-18', 7],
    ['stealth-in-space', '2026-05-18', 2],
  ];
  const archive = await read('posts/index.html');
  const dates = [...archive.matchAll(/<time datetime="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(dates, [...dates].sort().reverse());
  for (const [slug, date, count] of summaries) {
    const html = await read(`posts/${slug}/index.html`);
    const header = html.match(/<header class="post-header">([^]*?)<\/header>/)[1];
    assert.match(header, /<\/h1>\s*<p class="ai-disclosure"><strong>AI-written summary\.<\/strong>/);
    assert.ok(header.includes(`class="source-date" datetime="${date}"`));
    assert.match(header, /class="published-date" datetime="2026-12-09"/);
    const sources = html.match(/<section class="post-sources"[^]*?<\/section>/)[0];
    assert.equal([...sources.matchAll(/<li>/g)].length, count);
    assert.equal([...archive.matchAll(new RegExp(`href="/posts/${slug}/"`, 'g'))].length, 1);
  }
});
