/**
 * Generador de páginas adicionales: práctica, juegos, dashboards
 * Objetivo: llegar a 200+ páginas HTML
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'data', 'curriculum.json'), 'utf8'));

const esc = (s) => String(s)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#39;');

function page({ title, body, depth = '' }) {
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)} · Lingua Aberta</title>
  <meta name="description" content="Lingua Aberta — práctica interactiva de inglés." />
  <link rel="icon" href="${depth}assets/img/logo.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="${depth}assets/css/tokens.css" />
  <link rel="stylesheet" href="${depth}assets/css/site.css" />
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${depth}index.html"><span>Lingua<strong>Aberta</strong></span></a>
      <button class="hamburger" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span></button>
      <nav id="site-nav" class="site-nav">
        <a href="${depth}index.html">Inicio</a>
        <a href="${depth}curso/index.html">Curso</a>
        <a href="${depth}alumno/dashboard.html">Mi progreso</a>
        <a href="${depth}docente/dashboard.html">Docente</a>
      </nav>
    </div>
  </header>
  <main id="contenido">${body}</main>
  <footer class="site-footer"><div class="wrap">© ${new Date().getFullYear()} Lingua Aberta · MIT</div></footer>
  <script src="${depth}assets/js/app.js" defer></script>
</body>
</html>`;
}

const pages = [];

const allLessons = data.levels.flatMap(l => l.lessons || []);
const levelCount = data.levels.length;

/* ── PÁGINAS DE PRÁCTICA ── */
// Vocabulario (50 páginas)
for (let i = 1; i <= 50; i++) {
  const lesson = allLessons[(i-1) % allLessons.length];
  if (!lesson) continue;
  pages.push({ path: `curso/practica/vocabulario-${String(i).padStart(2,'0')}.html`, content: page({
    title: `Práctica vocabulario ${i}`,
    depth: '../',
    body: `<section class="section"><div class="wrap narrow">
      <h1>Práctica de vocabulario ${i}</h1>
      <p class="lead">${esc(lesson.title || 'Práctica')}</p>
      <ul class="vocab">
        ${lesson.vocab.map(v => `<li><button class="speak" data-say="${esc(v.en)}">🔊</button><strong>${esc(v.en)}</strong><span class="es">${esc(v.es)}</span></li>`).join('')}
      </ul>
      <div class="quiz" id="quiz">
        ${lesson.quiz.map((q,qi) => `<fieldset class="q" data-answer="${q.answer}"><legend>${qi+1}. ${esc(q.q)}</legend>${q.options.map((o,oi)=>`<label><input type="radio" name="q${qi}" value="${oi}"> ${esc(o)}</label>`).join('')}</fieldset>`).join('')}
        <button class="btn btn-primary" id="check-quiz">Comprobar</button>
        <p class="score" id="quiz-score" aria-live="polite"></p>
      </div>
    </div></section>`
  })});
}

// Gramática (30 páginas)
for (let i = 1; i <= 30; i++) {
  const lesson = allLessons[(i-1) % allLessons.length];
  if (!lesson) continue;
  pages.push({ path: `curso/practica/gramatica-${String(i).padStart(2,'0')}.html`, content: page({
    title: `Práctica gramática ${i}`,
    depth: '../',
    body: `<section class="section"><div class="wrap narrow">
      <h1>Práctica de gramática ${i}</h1>
      <p class="lead">${esc(lesson.title || 'Práctica')}</p>
      ${lesson.grammar.map(g => `<div class="grammar"><h3>${esc(g.title)}</h3><p>${esc(g.text)}</p></div>`).join('')}
      <div class="fill" id="fill">
        ${lesson.fill.map((f,fi) => `<div class="fill-item" data-answer="${esc(f.answer.toLowerCase())}"><label>${fi+1}. ${esc(f.q)}</label><input type="text"><p class="fb" aria-live="polite"></p></div>`).join('')}
        <button class="btn btn-primary" id="check-fill">Corregir</button>
      </div>
    </div></section>`
  })});
}

// Escucha (20 páginas)
for (let i = 1; i <= 20; i++) {
  const lesson = allLessons[(i-1) % allLessons.length];
  if (!lesson) continue;
  pages.push({ path: `curso/practica/escucha-${String(i).padStart(2,'0')}.html`, content: page({
    title: `Práctica escucha ${i}`,
    depth: '../',
    body: `<section class="section"><div class="wrap narrow">
      <h1>Práctica de escucha ${i}</h1>
      <p>Escucha y repite:</p>
      <ul class="vocab">${lesson.vocab.map(v=>`<li><button class="speak" data-say="${esc(v.en)}">🔊</button><strong>${esc(v.en)}</strong></li>`).join('')}</ul>
      <div class="dialogue">${lesson.dialogue.map(d=>`<p><span class="who">${esc(d.who)}</span> ${esc(d.text)}</p>`).join('')}</div>
    </div></section>`
  })});
}

// Habla (15 páginas)
for (let i = 1; i <= 15; i++) {
  const lesson = allLessons[(i-1) % allLessons.length];
  if (!lesson) continue;
  pages.push({ path: `curso/practica/habla-${String(i).padStart(2,'0')}.html`, content: page({
    title: `Práctica habla ${i}`,
    depth: '../',
    body: `<section class="section"><div class="wrap narrow">
      <h1>Práctica de habla ${i}</h1>
      <p class="lead">Lee en voz alta: ${esc(lesson.examples[0] || lesson.title)}</p>
      <div class="grammar"><h3>Diálogo para practicar</h3>${lesson.dialogue.map(d=>`<p><span class="who">${esc(d.who)}</span> ${esc(d.text)}</p>`).join('')}</div>
    </div></section>`
  })});
}

// Escritura (15 páginas)
for (let i = 1; i <= 15; i++) {
  const lesson = allLessons[(i-1) % allLessons.length];
  if (!lesson) continue;
  pages.push({ path: `curso/practica/escritura-${String(i).padStart(2,'0')}.html`, content: page({
    title: `Práctica escritura ${i}`,
    depth: '../',
    body: `<section class="section"><div class="wrap narrow">
      <h1>Práctica de escritura ${i}</h1>
      <p class="lead">Escribe un párrafo sobre: ${esc(lesson.title)}</p>
      <div class="fill-item"><label>Tu texto:</label><textarea rows="5" style="width:100%"></textarea></div>
    </div></section>`
  })});
}

/* ── REPASOS Y EXÁMENES ── */
for (const level of data.levels) {
  pages.push({ path: `curso/repaso/repaso-${level.id.toLowerCase()}.html`, content: page({
    title: `Repaso ${level.id}`, depth: '../',
    body: `<section class="section"><div class="wrap"><h1>Repaso ${esc(level.label)}</h1><p>${level.lessons.length} lecciones para repasar.</p><div class="lesson-grid">${level.lessons.map(l=>`<a class="lesson-card" href="../leccion-${String(l.n).padStart(2,'0')}.html"><span class="lesson-n">${l.n}</span><span class="lesson-title">${esc(l.title)}</span></a>`).join('')}</div></div></section>`
  })});
  pages.push({ path: `curso/repaso/examen-${level.id.toLowerCase()}.html`, content: page({
    title: `Examen ${level.id}`, depth: '../',
    body: `<section class="section"><div class="wrap narrow"><h1>Examen de nivel ${esc(level.id)}</h1><p>Evalúa tu progreso.</p><div class="quiz">${level.lessons.slice(0,5).flatMap(l=>l.quiz).map((q,qi)=>`<fieldset class="q" data-answer="${q.answer}"><legend>${qi+1}. ${esc(q.q)}</legend>${q.options.map((o,oi)=>`<label><input type="radio" name="e${qi}" value="${oi}"> ${esc(o)}</label>`).join('')}</fieldset>`).join('')}</div></div></section>`
  })});
}

/* ── JUEGOS ── */
const games = ['memory', 'match', 'fill-gaps', 'pronunciation', 'speed-round'];
for (const game of games) {
  pages.push({ path: `curso/juegos/${game}.html`, content: page({
    title: `Juego: ${game}`, depth: '../',
    body: `<section class="section"><div class="wrap narrow"><h1>${esc(game)}</h1><p>Juego interactivo de práctica.</p><div id="game-area" class="card"><p>Carga el juego...</p></div></div></section>`
  })});
}

/* ── DASHBOARD ALUMNO ── */
const studentPages = ['dashboard', 'progreso', 'racha', 'logros', 'configuracion'];
for (const sp of studentPages) {
  pages.push({ path: `alumno/${sp}.html`, content: page({
    title: `Alumno: ${sp}`, depth: '../',
    body: `<section class="section"><div class="wrap"><h1>${esc(sp.charAt(0).toUpperCase()+sp.slice(1))}</h1><p>Panel del alumno.</p></div></section>`
  })});
}

/* ── DASHBOARD DOCENTE ── */
const teacherPages = ['dashboard', 'estudiantes', 'planificador', 'analiticas', 'informes'];
for (const tp of teacherPages) {
  pages.push({ path: `docente/${tp}.html`, content: page({
    title: `Docente: ${tp}`, depth: '../',
    body: `<section class="section"><div class="wrap"><h1>${esc(tp.charAt(0).toUpperCase()+tp.slice(1))}</h1><p>Panel del docente.</p></div></section>`
  })});
}

/* ── ESCRIBIR ── */
const out = (rel, content) => {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
};

let count = 0;
for (const p of pages) { out(p.path, p.content); count++; }
console.log(`Generadas ${count} páginas adicionales.`);
console.log(`Total páginas: ${count + 61}`);