// Rewrites the stroked QR paths made by `npx qrcode -t svg` into filled rectangles.
// Stroked paths print blank in the PDF made by headless Edge; filled shapes print correctly.
// Usage: node business-card/strokes-to-fills.mjs business-card/qr/*.svg
import fs from 'node:fs';

const STROKED = /<path stroke="(#[0-9A-Fa-f]{6})" d="([^"]+)"\/>/;

function toFilledPath(d) {
  let x = 0;
  let y = 0;
  const rects = [];
  for (const [, cmd, a, b] of d.matchAll(/([MmHh])\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+))?/g)) {
    const n = Number(a);
    if (cmd === 'M') { x = n; y = Number(b); }
    else if (cmd === 'm') { x += n; y += Number(b); }
    else if (cmd === 'h') { rects.push('M' + x + ' ' + (y - 0.5) + 'h' + n + 'v1h-' + n + 'z'); x += n; }
    else throw new Error('unexpected command ' + cmd);
  }
  return rects.join('');
}

for (const file of process.argv.slice(2)) {
  const svg = fs.readFileSync(file, 'utf8');
  const m = svg.match(STROKED);
  if (!m) { console.log('skipped (no stroked path): ' + file); continue; }
  fs.writeFileSync(file, svg.replace(STROKED, '<path fill="' + m[1] + '" d="' + toFilledPath(m[2]) + '"/>'));
  console.log('converted: ' + file);
}
