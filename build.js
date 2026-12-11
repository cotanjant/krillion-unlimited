const fs = require('fs');
const path = require('path');

const p1 = require('./data/prompts_part1.js');
const p2 = require('./data/prompts_part2.js');
const p3 = require('./data/prompts_part3.js');
const rawPrompts = [...p1, ...p2, ...p3];

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/ı/g, 'i').replace(/İ/g, 'i')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['’`".,!?():;&/\\-]/g, ' ')
    .replace(/\b(the|a|an)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function dedupePipe(str, seen) {
  if (!str) return '';
  const out = [];
  for (const item of str.split('|')) {
    const t = item.trim();
    const n = norm(t);
    if (!t || !n || seen.has(n)) continue;
    seen.add(n);
    out.push(t);
  }
  return out.join('|');
}

const cleaned = rawPrompts.map(item => {
  const seen = new Set();
  seen.add(norm(item.k[0]));
  // Keep higher-priority explicit tiers clean (krillion > tooClever > plankton > schooler > rare > deepCut)
  // Wait: if an item is explicitly marked tooClever, keep it in tooClever; if plankton, keep in plankton!
  const tc = dedupePipe(item.tc, seen);
  const p = dedupePipe(item.p, seen);
  const s = dedupePipe(item.s, seen);
  const r = dedupePipe(item.r, seen);
  const d = dedupePipe(item.d, seen);

  const obj = { id: item.id, pack: item.pack, q: item.q, k: item.k, p, tc, s, r, d };
  if (item.archive) obj.archive = item.archive;
  if (item.hint) obj.hint = item.hint;
  if (item.a && Object.keys(item.a).length) obj.a = item.a;
  return obj;
});

const template = fs.readFileSync(path.join(__dirname, 'src/template.html'), 'utf8');
const gsapMin = fs.readFileSync(path.join(__dirname, 'vendor/gsap.min.js'), 'utf8').replace(/<\/script>/gi, '<\\/script>');
const vt323LatinB64 = fs.readFileSync(path.join(__dirname, 'vendor/fonts/vt323-latin-400-normal.woff2')).toString('base64');
const vt323LatinExtB64 = fs.readFileSync(path.join(__dirname, 'vendor/fonts/vt323-latin-ext-400-normal.woff2')).toString('base64');
const fontsCss = [
  `/* vt323-latin-ext-400-normal */`,
  `@font-face { font-family: 'VT323'; font-style: normal; font-display: block; font-weight: 400; src: url(data:font/woff2;base64,${vt323LatinExtB64}) format('woff2'); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }`,
  `/* vt323-latin-400-normal */`,
  `@font-face { font-family: 'VT323'; font-style: normal; font-display: block; font-weight: 400; src: url(data:font/woff2;base64,${vt323LatinB64}) format('woff2'); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }`
].join('\n');

const marker = '/*__PROMPTS_JSON__*/[]';
const gsapMarker = '/*__GSAP_JS__*/';
const fontsMarker = '/*__FONTS_CSS__*/';
if (!template.includes(marker) || !template.includes(gsapMarker) || !template.includes(fontsMarker)) {
  throw new Error('Marker(s) not found in template.html');
}

const jsonStr = JSON.stringify(cleaned).replace(/<\/script>/gi, '<\\/script>');
const finalHtml = template
  .replace(fontsMarker, () => fontsCss)
  .replace(gsapMarker, () => gsapMin)
  .replace(marker, () => jsonStr);

const outPath = path.join(__dirname, 'index.html');
fs.writeFileSync(outPath, finalHtml, 'utf8');

console.log(`Built ${outPath}`);
console.log(`Prompts: ${cleaned.length}`);
console.log(`Fonts CSS inline: ${(fontsCss.length / 1024).toFixed(1)} KB`);
console.log(`GSAP inline: ${(gsapMin.length / 1024).toFixed(1)} KB`);
console.log(`File size: ${(finalHtml.length / 1024).toFixed(1)} KB`);
