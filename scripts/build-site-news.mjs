// HB-1042: write the "latest news" block into the home pages from content/news-cards.json.
// Usage: node scripts/build-site-news.mjs          (rewrite the block in every home page)
//        node scripts/build-site-news.mjs --check  (exit 1 if a page is out of date)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const START = '<!-- SITE-NEWS:START -->';
const END = '<!-- SITE-NEWS:END -->';
const ANCHOR = '<section id="okinawa-business">';
const SHOW = 3;
// 'all' = the page switches language in place, so it carries every variant.
const PAGES = [
  ['index.html', 'all'],
  ['tw/index.html', 'zh-hant'],
  ['ja/index.html', 'ja'],
  ['en/index.html', 'en'],
  ['de/index.html', 'en'],
  ['ko/index.html', 'en'],
  ['th/index.html', 'en'],
];
const LANGS = ['zh-hans', 'zh-hant', 'ja', 'en'];
const HEADING = { 'zh-hans': '最新新闻', 'zh-hant': '最新消息', ja: '最新ニュース', en: 'Latest news' };
const HTML_LANG = { 'zh-hans': 'zh-CN', 'zh-hant': 'zh-TW', ja: 'ja', en: 'en' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const { articles } = JSON.parse(fs.readFileSync(path.join(root, 'content/news-cards.json'), 'utf8'));
const latest = articles.slice(0, SHOW);
for (const a of latest) for (const l of LANGS) if (!a.title[l] || !a.description[l] || !a.urls[l]) throw new Error(`${a.id}: missing ${l}`);

const CSS =
  '<style>.site-news h2{margin-bottom:26px}.site-news-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:16px}' +
  '.site-news-card{background:var(--paper);border:1px solid var(--line);padding:24px 26px}.site-news-card time{font-size:13px;color:var(--ink-soft)}' +
  '.site-news-card h3{font-size:17px;line-height:1.6;margin:6px 0 8px}.site-news-card h3 a{color:var(--ink);text-decoration:none}.site-news-card h3 a:hover{text-decoration:underline}' +
  '.site-news-card p{font-size:14.5px;color:var(--ink-soft)}' +
  '.site-news [data-news-lang]{display:none}html[lang="zh-CN"] .site-news [data-news-lang="zh-hans"],html[lang="zh-TW"] .site-news [data-news-lang="zh-hant"],' +
  'html[lang="ja"] .site-news [data-news-lang="ja"],html:not([lang="zh-CN"]):not([lang="zh-TW"]):not([lang="ja"]) .site-news [data-news-lang="en"]{display:block}</style>';

function variant(l, wrap) {
  const cards = latest
    .map((a) => `<article class="site-news-card"><time datetime="${a.date}">${a.date}</time><h3><a href="${esc(a.urls[l])}">${esc(a.title[l])}</a></h3><p>${esc(a.description[l])}</p></article>`)
    .join('');
  const inner = `<h2>${HEADING[l]}</h2><div class="site-news-list">${cards}</div>`;
  return wrap ? `<div data-news-lang="${l}" lang="${HTML_LANG[l]}">${inner}</div>` : inner;
}

function block(mode) {
  const body = mode === 'all' ? LANGS.map((l) => variant(l, true)).join('') : variant(mode, false);
  return `${START}\n<section id="site-news" class="site-news alt">${CSS}<div class="wrap">${body}</div></section>\n${END}\n`;
}

let stale = 0;
for (const [file, mode] of PAGES) {
  const p = path.join(root, file);
  const html = fs.readFileSync(p, 'utf8');
  const i = html.indexOf(START);
  let next;
  if (i >= 0) {
    const j = html.indexOf(END, i);
    if (j < 0) throw new Error(`${file}: end marker missing`);
    next = html.slice(0, i) + block(mode) + html.slice(j + END.length + 1);
  } else {
    const k = html.indexOf(ANCHOR);
    if (k < 0 || html.indexOf(ANCHOR, k + 1) >= 0) throw new Error(`${file}: anchor not found exactly once`);
    next = html.slice(0, k) + block(mode) + html.slice(k);
  }
  if (next !== html) {
    stale++;
    if (!process.argv.includes('--check')) fs.writeFileSync(p, next);
  }
}
if (process.argv.includes('--check')) {
  if (stale) { console.error(`site news block out of date in ${stale} page(s)`); process.exit(1); }
  console.log('site news block up to date');
} else console.log(`site news: ${latest.length} card(s), ${stale} page(s) rewritten`);
