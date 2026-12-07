import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
for (const sub of ['curso/practica', 'curso/repaso', 'curso/juegos']) {
  const dir = path.join(root, sub);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.html')) continue;
    const p = path.join(dir, f);
    let s = fs.readFileSync(p, 'utf8');
    const before = s;
    // Normaliza cualquier profundidad a 2 (../../)
    s = s.replace(/(href|src)="(?:\.\.\/)+/g, '$1="../../');
    // Lecciones: desde curso/repaso o curso/practica → ../leccion-XX.html
    s = s.replace(/href="(?:\.\.\/)+leccion-(\d+)\.html"/g, (m, n) => (parseInt(n, 10) > 24 ? 'href="../index.html"' : `href="../leccion-${n}.html"`));
    if (s !== before) fs.writeFileSync(p, s, 'utf8');
  }
}
console.log('normalized');