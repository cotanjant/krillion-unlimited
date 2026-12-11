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
const marker = '/*__PROMPTS_JSON__*/[]';
const gsapMarker = '/*__GSAP_JS__*/';
if (!template.includes(marker) || !template.includes(gsapMarker)) {
  throw new Error('Marker(s) not found in template.html');
}

const jsonStr = JSON.stringify(cleaned).replace(/<\/script>/gi, '<\\/script>');
const finalHtml = template.replace(gsapMarker, () => gsapMin).replace(marker, () => jsonStr);

const outPath = path.join(__dirname, 'index.html');
fs.writeFileSync(outPath, finalHtml, 'utf8');

console.log(`Built ${outPath}`);
console.log(`Prompts: ${cleaned.length}`);
console.log(`GSAP inline: ${(gsapMin.length / 1024).toFixed(1)} KB`);
console.log(`File size: ${(finalHtml.length / 1024).toFixed(1)} KB`);
