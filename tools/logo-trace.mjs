import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
const src = process.argv[2];
const S = 2;

function contours(f, w, h, ch, ISO) {
  const v = (x, y) => f[(y * w + x) * ch];
  const segs = [];
  const lerp = (a, b) => (ISO - a) / (b - a);
  for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) {
    const a = v(x, y), b = v(x + 1, y), c = v(x + 1, y + 1), d = v(x, y + 1);
    const idx = (a >= ISO ? 8 : 0) | (b >= ISO ? 4 : 0) | (c >= ISO ? 2 : 0) | (d >= ISO ? 1 : 0);
    if (idx === 0 || idx === 15) continue;
    const T = () => ['h' + x + ',' + y, x + lerp(a, b), y];
    const R = () => ['v' + (x + 1) + ',' + y, x + 1, y + lerp(b, c)];
    const B = () => ['h' + x + ',' + (y + 1), x + lerp(d, c), y + 1];
    const L = () => ['v' + x + ',' + y, x, y + lerp(a, d)];
    const add = (p, q) => segs.push([p, q]);
    switch (idx) {
      case 1: case 14: add(L(), B()); break;
      case 2: case 13: add(B(), R()); break;
      case 3: case 12: add(L(), R()); break;
      case 4: case 11: add(T(), R()); break;
      case 6: case 9: add(T(), B()); break;
      case 7: case 8: add(L(), T()); break;
      case 5: add(L(), T()); add(B(), R()); break;
      case 10: add(L(), B()); add(T(), R()); break;
    }
  }
  const at = new Map();
  segs.forEach((s, i) => { for (const p of s) { if (!at.has(p[0])) at.set(p[0], []); at.get(p[0]).push(i); } });
  const used = new Uint8Array(segs.length);
  const loops = [];
  for (let i = 0; i < segs.length; i++) {
    if (used[i]) continue;
    used[i] = 1;
    const pts = [[segs[i][0][1], segs[i][0][2]]];
    let cur = segs[i][1];
    const startId = segs[i][0][0];
    while (cur[0] !== startId) {
      pts.push([cur[1], cur[2]]);
      const next = at.get(cur[0]).find((j) => !used[j]);
      if (next === undefined) break;
      used[next] = 1;
      cur = segs[next][0][0] === cur[0] ? segs[next][1] : segs[next][0];
    }
    loops.push(pts);
  }
  return loops;
}
function dp(pts, eps) {
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop(); let md = 0, mi = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b]; const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1;
    for (let i = a + 1; i < b; i++) { const d = Math.abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / len; if (d > md) { md = d; mi = i; } }
    if (md > eps) { keep[mi] = 1; stack.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const area = (p) => { let s = 0; for (let i = 0; i < p.length; i++) { const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length]; s += x1 * y2 - x2 * y1; } return Math.abs(s / 2); };
const bbox = (p) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of p) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return [x0, y0, x1, y1]; };
const union = (list) => list.reduce((u, b) => [Math.min(u[0], b[0]), Math.min(u[1], b[1]), Math.max(u[2], b[2]), Math.max(u[3], b[3])], [1e9, 1e9, -1e9, -1e9]);

// ---- top row: traced from the photograph of the embroidery
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const mask = Buffer.alloc(W * H);
for (let i = 0; i < W * H; i++) mask[i] = Math.max(0, Math.min(255, Math.round((data[i * 3] - data[i * 3 + 2] - 45) / 50 * 255)));
const up = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).resize(W * S, H * S, { kernel: 'cubic' }).blur(3.4).raw().toBuffer({ resolveWithObject: true });
const SPLIT = 590 * S;
const topL = contours(up.data, up.info.width, up.info.height, up.info.channels, 118)
  .filter((p) => area(p) > 40 * S * S && bbox(p)[3] < SPLIT).map((p) => ({ p, b: bbox(p), eps: 1.5, corner: 38 }));

// ---- second row: the same letters set in a clean geometric sans, placed where the embroidered ones sit
const row = [['N', 370.5], ['A', 469.5], ['I', 549.5], ['L', 628], ['S', 715], ['&', 851.5], ['S', 990], ['P', 1083], ['A', 1171]];
const BASE = 681, CAP = 66.5, FS = 520, GB = 600;
const glyph = async (chr) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="760"><rect width="100%" height="100%" fill="#000"/><text x="150" y="${GB}" font-family="Avenir Next" font-weight="${process.env.WGT || 700}" font-size="${FS}" fill="#fff">${chr === '&' ? '&amp;' : chr}</text></svg>`;
  const r = await sharp(Buffer.from(svg)).removeAlpha().extractChannel(0).raw().toBuffer({ resolveWithObject: true });
  return contours(r.data, r.info.width, r.info.height, 1, 128).filter((p) => area(p) > 30);
};
const nLoops = await glyph('N');
const nb = union(nLoops.map(bbox));
const k = CAP / (nb[3] - nb[1]);
const botL = [];
for (const [chr, cxo] of row) {
  const loops = await glyph(chr);
  const gb = union(loops.map(bbox)); const gcx = (gb[0] + gb[2]) / 2;
  for (const lp of loops) {
    const p = lp.map(([x, y]) => [((x - gcx) * k + cxo) * S, ((y - GB) * k + BASE) * S]);
    botL.push({ p, b: bbox(p), eps: 0.12, corner: 20 });
  }
}
const items = [...topL, ...botL];
const [X0, Y0, X1, Y1] = union(items.map((i) => i.b));
const path = (list, ox, oy) => list.map(({ p, eps, corner }) => {
  const CORNER = corner * Math.PI / 180;
  let far = 0, fd = -1; for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[0][0], p[i][1] - p[0][1]); if (d > fd) { fd = d; far = i; } }
  const s = [...dp(p.slice(0, far + 1), eps).slice(0, -1), ...dp([...p.slice(far), p[0]], eps).slice(0, -1)];
  const n = s.length; if (n < 3) return '';
  const F = ([x, y]) => `${Math.round((x - ox) * 5) / 10} ${Math.round((y - oy) * 5) / 10}`;
  const mid = (i) => { const a = s[i], b = s[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  const turn = (i) => { const a = s[(i - 1 + n) % n], b = s[i], c = s[(i + 1) % n]; let t = Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]); while (t > Math.PI) t -= 2 * Math.PI; while (t < -Math.PI) t += 2 * Math.PI; return Math.abs(t); };
  let d = 'M' + F(mid(n - 1));
  for (let i = 0; i < n; i++) d += turn(i) > CORNER ? `L${F(s[i])}L${F(mid(i))}` : `Q${F(s[i])} ${F(mid(i))}`;
  return d + 'Z';
}).join('');
const r1 = (n) => Math.round(n * 10) / 10;
const full = path(items, X0, Y0), vw = r1((X1 - X0) / S), vh = r1((Y1 - Y0) / S);
const tb = union(topL.map((i) => i.b));
const word = path(topL, tb[0], tb[1]);
const cItems = topL.filter((it) => it.b[2] <= 372 * S); const cb = union(cItems.map((i) => i.b));
fs.writeFileSync('logo.json', JSON.stringify({
  full: { w: vw, h: vh, d: full },
  word: { w: r1((tb[2] - tb[0]) / S), h: r1((tb[3] - tb[1]) / S), d: word },
  c: { w: r1((cb[2] - cb[0]) / S), h: r1((cb[3] - cb[1]) / S), d: path(cItems, cb[0], cb[1]) },
}));
fs.writeFileSync('logo.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}"><path fill="#b8862d" fill-rule="evenodd" d="${full}"/></svg>`);
console.log('viewBox', vw, vh, 'bytes', full.length, 'word', word.length);
await sharp('logo.svg', { density: 72 }).flatten({ background: '#ffffff' }).resize(1224).png().toFile('logo-1x.png');
