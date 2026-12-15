import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'assets') walk(p); }
    else if (e.name.endsWith('.html')) files.push(p);
  }
})(root);

let bad = 0; let checked = 0;
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  const dir = path.dirname(f);
  for (const m of html.matchAll(/(?:href|src)="([^"#][^"]*)"/g)) {
    let u = m[1];
    if (/^(https?:|mailto:|data:)/.test(u)) continue;
    u = u.split('#')[0];
    if (!u) continue;
    checked += 1;
    if (!fs.existsSync(path.resolve(dir, u))) { bad += 1; console.log('BROKEN', path.relative(root, f), '->', u); }
  }
}
console.log('HTML files:', files.length, 'links checked:', checked, 'broken:', bad);

const l1 = fs.readFileSync(path.join(root, 'curso', 'leccion-01.html'), 'utf8');
console.log('l1 links to l2:', l1.includes('leccion-02.html'));
console.log('l1 has pager:', l1.includes('class="pager"'));
console.log('l1 bytes:', l1.length);