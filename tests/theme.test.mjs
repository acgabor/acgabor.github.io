import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cssDir = path.join(root, 'css');
const css = fs.existsSync(path.join(cssDir, 'theme.css'))
  ? fs.readFileSync(path.join(cssDir, 'theme.css'), 'utf8')
  : '';

const fontFaces = () => css.match(/@font-face\s*\{[^}]*\}/g) || [];

function token(name) {
  const m = css.match(new RegExp('--' + name + '\\s*:\\s*(#[0-9A-Fa-f]{6})'));
  assert.ok(m, 'missing token --' + name);
  return m[1];
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test('every font file referenced by theme.css exists', () => {
  const urls = [...css.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1].replace(/['"]/g, ''));
  assert.ok(urls.length >= 8, 'expected at least 8 font urls, got ' + urls.length);
  for (const u of urls) {
    assert.ok(fs.existsSync(path.resolve(cssDir, u)), 'missing font file ' + u);
  }
});

test('Lora and Nunito Sans are declared with latin and latin-ext subsets', () => {
  for (const family of ['Lora', 'Nunito Sans']) {
    const blocks = fontFaces().filter((b) => b.includes("'" + family + "'"));
    assert.ok(blocks.length >= 2, family + ' needs at least two @font-face blocks');
    assert.ok(blocks.some((b) => b.includes('U+0100-')), family + ' lacks latin-ext');
    assert.ok(blocks.some((b) => b.includes('U+0000-00FF')), family + ' lacks latin');
    assert.ok(blocks.every((b) => b.includes('font-display: swap')), family + ' lacks font-display: swap');
  }
});

test('text and button colours meet 4.5:1 contrast', () => {
  const pairs = [
    ['pm-ink', 'pm-cream'],
    ['pm-evergreen', 'pm-cream'],
    ['#FFFFFF', 'pm-cta'],
    ['#FFFFFF', 'pm-cta-hover'],
    ['pm-cream', 'pm-evergreen'],
    ['pm-cream', 'pm-evergreen-deep'],
    ['#FFFFFF', 'pm-moss-deep'],
  ];
  const val = (x) => (x.startsWith('#') ? x : token(x));
  for (const [fg, bg] of pairs) {
    const ratio = contrast(val(fg), val(bg));
    assert.ok(ratio >= 4.5, fg + ' on ' + bg + ' is ' + ratio.toFixed(2));
  }
});

test('focused and hovered buttons keep white text on their coloured background', () => {
  // a:focus (specificity 0,1,1) would otherwise paint the label in the same colour as the focused button background
  for (const state of ['hover', 'focus', 'active']) {
    for (const btn of ['.btn-primary', '.btn-secondary']) {
      const rules = (css.match(/[^{}]+\{[^}]*\}/g) || []).filter((r) =>
        r.split('{')[0].split(',').some((s) => s.trim() === btn + ':' + state)
      );
      assert.ok(
        rules.some((r) => /(^|[\s;{])color:\s*#fff\b/i.test(r.split('{')[1])),
        btn + ':' + state + ' needs an explicit white text colour'
      );
    }
  }
});
