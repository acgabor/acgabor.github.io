import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const readPage = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

// src/href values that point at files in the repo (no external URLs, mailto, data or #-only links)
const localRefs = (html) =>
  [...html.matchAll(/\b(?:src|href)="([^"]*)"/g)]
    .map((m) => m[1])
    .filter((v) => v && !/^(https?:|mailto:|data:|#|\/\/)/.test(v));

const resolves = (pageRel, ref) =>
  fs.existsSync(path.resolve(root, path.dirname(pageRel), ref.split(/[?#]/)[0]));

const indexOfOrFail = (html, needle) => {
  const i = html.indexOf(needle);
  assert.ok(i !== -1, 'missing: ' + needle);
  return i;
};

const CARD = 'business-card/index.html';

test('card page: local references resolve', () => {
  assert.deepEqual(localRefs(readPage(CARD)).filter((r) => !resolves(CARD, r)), []);
});

test('card page: hu, noindex, theme + mail scripts in order, no literal address', () => {
  const html = readPage(CARD);
  assert.match(html, /<html lang="hu"/);
  assert.ok(html.includes('<meta name="robots" content="noindex">'));
  assert.ok(indexOfOrFail(html, 'card.css') > indexOfOrFail(html, '../css/theme.css'));
  assert.ok(indexOfOrFail(html, '../js/contact.js') > indexOfOrFail(html, '../js/site.js'));
  assert.ok(!html.includes('vajdagabor1991'));
  assert.equal((html.match(/data-mail-text/g) || []).length, 2);
});

test('card page: two sheets with the approved copy', () => {
  const html = readPage(CARD);
  assert.equal((html.match(/class="sheet\b/g) || []).length, 2);
  for (const s of ['Pénzügyi mentor', 'Szoftverfejlesztő', 'Vajda Gábor', 'Játékaim', 'Ulti', 'Steppable',
    'Átlátható pénzügyek', 'nyugodt hétköznapok.', 'acgabor.github.io/penzugyi-mentor', 'acgabor.github.io/programming']) {
    assert.ok(html.includes(s), 'missing: ' + s);
  }
});

test('card page: each QR image declares the URL it encodes', () => {
  const html = readPage(CARD);
  const urls = [...html.matchAll(/<img[^>]*\bdata-url="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(urls, [
    'https://acgabor.github.io/penzugyi-mentor/',
    'https://play.google.com/store/apps/details?id=com.acgabor.ulti',
    'https://play.google.com/store/apps/details?id=com.acgabor.steppable',
  ]);
});

test('card css: print page is 96mm x 56mm without margin', () => {
  const css = readPage('business-card/card.css');
  assert.match(css, /@page\s*\{[^}]*size:\s*96mm\s+56mm/);
  assert.match(css, /@page\s*\{[^}]*margin:\s*0/);
});

test('card page: game names are rotated and carry no "Google Play" label next to the QR', () => {
  const html = readPage(CARD);
  const css = readPage('business-card/card.css');
  assert.ok(!/class="store"/.test(html), 'Google Play label still in the tiles');
  assert.match(css, /\.game-name\s*\{[^}]*writing-mode:\s*vertical-rl/);
});

test('card css: every QR box is at least 20mm so the printed modules stay scannable', () => {
  const css = readPage('business-card/card.css');
  const widths = [...css.matchAll(/\.qr(?:-large)?\s*\{[^}]*?\bwidth:\s*([\d.]+)mm/g)].map((m) => Number(m[1]));
  assert.ok(widths.length >= 1);
  for (const w of widths) assert.ok(w >= 20, 'QR box is ' + w + 'mm');
});

test('QR files: three distinct SVGs exist', () => {
  const svgs = ['mentor', 'ulti', 'steppable'].map((n) => readPage('business-card/qr/' + n + '.svg'));
  for (const s of svgs) assert.ok(s.includes('<svg'), 'not an svg');
  assert.equal(new Set(svgs).size, 3);
});

test('QR files: modules are filled shapes, not strokes (stroked QR paths print blank in the PDF)', () => {
  for (const n of ['mentor', 'ulti', 'steppable']) {
    const svg = readPage('business-card/qr/' + n + '.svg');
    assert.ok(!/\bstroke=/.test(svg), n + ' still uses stroke');
    assert.ok(/<path fill="#173B2C" d="M/.test(svg), n + ' has no filled dark path');
  }
});
