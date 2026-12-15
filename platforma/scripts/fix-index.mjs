import fs from 'node:fs';
const p = 'curso/index.html';
let s = fs.readFileSync(p, 'utf8');
s = s.replace(/(href|src)="(?!https?:|#|\.\.\/|\/)/g, '$1="../');
s = s.replace(/href="\.\.\/leccion-(\d+)\.html"/g, (m, n) => (parseInt(n, 10) > 24 ? 'href="index.html"' : `href="leccion-${n}.html"`));
fs.writeFileSync(p, s, 'utf8');
console.log('index fixed');