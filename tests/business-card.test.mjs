import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const readPage = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

test('QR files: three distinct SVGs exist', () => {
  const svgs = ['mentor', 'ulti', 'steppable'].map((n) => readPage('business-card/qr/' + n + '.svg'));
  for (const s of svgs) assert.ok(s.includes('<svg'), 'not an svg');
  assert.equal(new Set(svgs).size, 3);
});
