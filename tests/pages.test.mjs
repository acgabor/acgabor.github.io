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

// values of href="#x" links, without the leading #
const fragmentRefs = (html) =>
  [...html.matchAll(/\bhref="#([^"]+)"/g)].map((m) => m[1]);

const resolves = (pageRel, ref) =>
  fs.existsSync(path.resolve(root, path.dirname(pageRel), ref.split(/[?#]/)[0]));

const hasId = (html, id) => new RegExp('\\bid="' + id + '"').test(html);

const indexOfOrFail = (html, needle) => {
  const i = html.indexOf(needle);
  assert.ok(i !== -1, 'missing: ' + needle);
  return i;
};

// ---------- programming page ----------
const PROG = 'programming/index.html';

test('programming page: every local file reference resolves', () => {
  const html = readPage(PROG);
  const missing = localRefs(html).filter((r) => !resolves(PROG, r));
  assert.deepEqual(missing, []);
});

test('programming page: every #fragment link has a matching id', () => {
  const html = readPage(PROG);
  const missing = fragmentRefs(html).filter((f) => !hasId(html, f));
  assert.deepEqual(missing, []);
  assert.ok(hasId(html, 'page-top'));
});

test('programming page: About Me is gone', () => {
  const html = readPage(PROG);
  assert.ok(!hasId(html, 'about'));
  assert.ok(!html.includes('href="#about"'));
});

test('programming page: no Google Fonts and theme loaded after freelancer', () => {
  const html = readPage(PROG);
  assert.ok(!html.includes('fonts.googleapis.com'));
  assert.ok(indexOfOrFail(html, '../css/theme.css') > indexOfOrFail(html, '../css/freelancer.css'));
});

test('programming page: keeps portfolio, support, contact and lang en', () => {
  const html = readPage(PROG);
  assert.match(html, /<html lang="en"/);
  for (const id of ['portfolio', 'support', 'contact']) assert.ok(hasId(html, id), id);
  assert.equal((html.match(/id="portfolio-modal-/g) || []).length, 8);
});

test('programming page: does not link to the other subpage', () => {
  assert.ok(!readPage(PROG).includes('penzugyi-mentor'));
});

test('programming page: Formspree form is replaced by mailto markup', () => {
  const html = readPage(PROG);
  for (const gone of ['<form', 'formspree', 'contact_me', 'jqBootstrapValidation', 'vajdagabor1991@gmail.com']) {
    assert.ok(!html.includes(gone), 'still contains ' + gone);
  }
  assert.ok(html.includes('data-mail'));
  assert.ok(html.includes('data-mail-text'));
  assert.ok(indexOfOrFail(html, '../js/contact.js') > indexOfOrFail(html, '../js/site.js'));
  assert.ok(html.includes('<noscript>'));
});

// ---------- mentor page ----------
const MENTOR = 'penzugyi-mentor/index.html';

test('mentor page: every local reference and #fragment resolves', () => {
  const html = readPage(MENTOR);
  assert.deepEqual(localRefs(html).filter((r) => !resolves(MENTOR, r)), []);
  assert.deepEqual(fragmentRefs(html).filter((f) => !hasId(html, f)), []);
});

test('mentor page: no forms, no external fonts, no literal address, no link to programming', () => {
  const html = readPage(MENTOR);
  for (const bad of ['<form', 'fonts.googleapis.com', 'vajdagabor1991@gmail.com', 'programming']) {
    assert.ok(!html.includes(bad), 'contains ' + bad);
  }
});

// ---------- home page ----------
const HOME = 'index.html';

test('home page: every local reference resolves', () => {
  assert.deepEqual(localRefs(readPage(HOME)).filter((r) => !resolves(HOME, r)), []);
});

test('home page: links to both subpages and hides the mentor door in English', () => {
  const html = readPage(HOME);
  const anchor = (href) => (html.match(new RegExp('<a[^>]*href="' + href + '"[^>]*>')) || [''])[0];
  assert.ok(anchor('programming/'), 'missing programming link');
  assert.ok(anchor('penzugyi-mentor/'), 'missing mentor link');
  assert.ok(/\bclass="[^"]*\bhu-only\b/.test(anchor('penzugyi-mentor/')));
  assert.ok(!/\bhu-only\b/.test(anchor('programming/')));
});

test('home page: Hungarian default and script order', () => {
  const html = readPage(HOME);
  assert.match(html, /<html lang="hu"/);
  const head = html.slice(0, html.indexOf('</head>'));
  assert.ok(head.indexOf('js/site.js') !== -1 && head.indexOf('js/home.js') > head.indexOf('js/site.js'));
});

test('home page: no external fonts, no forms', () => {
  const html = readPage(HOME);
  assert.ok(!html.includes('fonts.googleapis.com'));
  assert.ok(!html.includes('<form'));
});

test('flag images exist', () => {
  for (const f of ['img/flags/hu.svg', 'img/flags/gb.svg']) {
    const svg = fs.readFileSync(path.join(root, f), 'utf8');
    assert.ok(svg.length > 100, f + ' is too small');
    assert.ok(svg.trimStart().startsWith('<svg'), f + ' is not an svg');
  }
});

test('mentor page: mobile menu closes when a link is tapped', () => {
  const html = readPage(MENTOR);
  const menu = html.slice(html.indexOf('id="mentorMenu"'), html.indexOf('</nav>'));
  const links = menu.match(/<a [^>]*href="#[^"]*"[^>]*>/g) || [];
  assert.equal(links.length, 4);
  for (const tag of links) {
    assert.ok(tag.includes('data-toggle="collapse"') && tag.includes('data-target=".navbar-collapse.show"'), tag);
  }
});

test('mentor page: offer blocks and CTAs are wired', () => {
  const html = readPage(MENTOR);
  assert.ok((html.match(/\bdata-offer\b/g) || []).length >= 2);
  const ctas = html.match(/<[^>]*\bdata-cta-label\b[^>]*>/g) || [];
  assert.ok(ctas.length >= 2);
  const order = ['../js/site.js', '../js/mentor.js', '../js/contact.js'].map((s) => indexOfOrFail(html, s));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
});
