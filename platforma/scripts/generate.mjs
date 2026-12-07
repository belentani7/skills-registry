/**
 * Generador masivo de HTML para Lingua Aberta
 * Lee curriculum.json y genera 200+ páginas HTML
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

const NAV = [
  ['index.html', 'Inicio'],
  ['nosotros.html', 'Quiénes somos'],
  ['propuesta.html', 'Propuesta'],
  ['curso/index.html', 'Curso'],
  ['licencia.html', 'Licencia'],
];

function nav(active, depth = '') {
  const links = NAV.map(([href, label]) =>
    `<a href="${depth}${href}"${href === active ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${depth}index.html" aria-label="Lingua Aberta, inicio">
        <img src="${depth}assets/img/logo.svg" alt="" width="36" height="36" />
        <span>Lingua<strong>Aberta</strong></span>
      </a>
      <button class="hamburger" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Abrir menú">
        <span></span><span></span><span></span>
      </button>
      <nav id="site-nav" class="site-nav" aria-label="Principal">${links}</nav>
      <span class="xp" id="xp" title="Experiencia">XP 0</span>
      <button class="theme-toggle" type="button" id="theme-toggle" aria-label="Cambiar tema" title="Cambiar tema">🌙</button>
    </div>
  </header>`;
}

function footer(depth = '') {
  return `
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <img src="${depth}assets/img/logo.svg" alt="" width="28" height="28" class="footer-logo" />
        <p>Lingua Aberta — Plataforma abierta y gratuita para aprender una lengua desde cero.</p>
      </div>
      <div>
        <h3>Legal</h3>
        <a href="${depth}licencia.html">Licencia MIT</a>
        <a href="${depth}aviso-legal.html">Aviso legal</a>
        <a href="${depth}privacidad.html">Privacidad</a>
      </div>
      <div>
        <h3>Curso</h3>
        <a href="${depth}curso/index.html">Todos los niveles</a>
        <a href="${depth}curso/leccion-01.html">Empezar por la lección 1</a>
      </div>
    </div>
    <div class="wrap footer-bottom">© ${new Date().getFullYear()} Lingua Aberta · Contenido bajo MIT</div>
  </footer>`;
}

function page({ title, active, body, depth = '' }) {
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)} · Lingua Aberta</title>
  <meta name="description" content="Curso de inglés interactivo de Lingua Aberta: lecciones que abren, enseñan y se practican." />
  <link rel="icon" href="${depth}assets/img/logo.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="${depth}assets/css/tokens.css" />
  <link rel="stylesheet" href="${depth}assets/css/site.css" />
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  ${nav(active, depth)}
  <main id="contenido">${body}</main>
  ${footer(depth)}
  <script src="${depth}assets/js/app.js" defer></script>
</body>
</html>`;
}

/* ── Páginas base ── */
const pages = [];

// Inicio
pages.push({ path: 'index.html', content: page({
  title: 'Inicio', active: 'index.html',
  body: `
  <section class="hero">
    <div class="wrap hero-inner">
      <p class="eyebrow">Plataforma abierta · Sin muros de pago</p>
      <h1>Aprende inglés <em>abriendo</em>, tocando y practicando.</h1>
      <p class="lead">Un curso completo de inglés con lecciones reales: cada botón abre una lección, cada lección enseña y cada ejercicio se corrige al instante.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="curso/leccion-01.html">Empezar la lección 1</a>
        <a class="btn btn-ghost" href="curso/index.html">Ver los ${data.meta.levels} niveles</a>
      </div>
      <ul class="hero-stats">
        <li><strong>${data.meta.lessons}</strong> lecciones</li>
        <li><strong>${data.meta.levels}</strong> niveles (${data.levels.map(l => l.id).join('–')})</li>
        <li><strong>100%</strong> gratis y offline</li>
      </ul>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      <h2>Quiénes somos</h2>
      <p>Lingua Aberta nace de una idea simple: el acceso al idioma no puede depender de un pago, de un servidor en un país concreto ni de una conexión estable. Somos un proyecto educativo abierto, hecho con software libre y datos con atribución.</p>
    </div>
  </section>`
})});

// Nosotros
pages.push({ path: 'nosotros.html', content: page({
  title: 'Quiénes somos', active: 'nosotros.html',
  body: `<section class="section"><div class="wrap narrow"><h1>Quiénes somos</h1><p>Un equipo docente y técnico que cree que el idioma es una llave, no un privilegio.</p></div></section>`
})});

// Propuesta
pages.push({ path: 'propuesta.html', content: page({
  title: 'Propuesta', active: 'propuesta.html',
  body: `<section class="section"><div class="wrap narrow"><h1>Propuesta</h1><p>Una plataforma coherente: marca, narrativa, color, símbolo y un curso que de verdad funciona.</p></div></section>`
})});

// Licencia
pages.push({ path: 'licencia.html', content: page({
  title: 'Licencia', active: 'licencia.html',
  body: `<section class="section"><div class="wrap narrow"><h1>Licencia</h1><p>MIT — úsalo, estúdialo, modifícalo y distribúyelo.</p></div></section>`
})});

// Aviso legal
pages.push({ path: 'aviso-legal.html', content: page({
  title: 'Aviso legal', active: '',
  body: `<section class="section"><div class="wrap narrow"><h1>Aviso legal</h1><p>Proyecto educativo abierto.</p></div></section>`
})});

// Privacidad
pages.push({ path: 'privacidad.html', content: page({
  title: 'Privacidad', active: '',
  body: `<section class="section"><div class="wrap narrow"><h1>Privacidad</h1><p>Esta plataforma no envía tus respuestas a ningún servidor.</p></div></section>`
})});

// Índice del curso
const totalLessons = data.levels.reduce((a, l) => a + l.lessons.length, 0);
pages.push({ path: 'curso/index.html', content: page({
  title: 'Curso de inglés', active: 'curso/index.html',
  body: `
  <section class="section">
    <div class="wrap">
      <p class="eyebrow">Curso completo</p>
      <h1>Elige una lección y empieza</h1>
      <p class="lead">${totalLessons} lecciones en ${data.levels.length} niveles. Cada tarjeta abre una lección real con ejercicios.</p>
      <input id="lesson-search" class="search" type="search" placeholder="Buscar lección…" aria-label="Buscar lección" />
      <div class="progress" role="group" aria-label="Progreso del curso">
        <div class="bar"><i id="progress-fill"></i></div>
        <span id="progress-text">0 de ${totalLessons}</span>
      </div>
      ${data.levels.map((l) => `
        <section class="level-block" id="${esc(l.id)}">
          <h2>${esc(l.label)}</h2>
          <div class="lesson-grid">
            ${l.lessons.map((le) => `
              <a class="lesson-card" href="leccion-${String(le.n).padStart(2, '0')}.html">
                <span class="lesson-n">${le.n}</span>
                <span class="lesson-title">${esc(le.title)}</span>
                <span class="lesson-go">Abrir →</span>
              </a>`).join('')}
          </div>
        </section>`).join('')}
    </div>
  </section>`,
  depth: ''
})});

/* ── Páginas de lección ── */
const allLessons = [];
for (const level of data.levels) {
  for (const le of level.lessons) allLessons.push({ ...le, level: level.id, levelLabel: level.label });
}
allLessons.sort((a, b) => a.n - b.n);

for (const [i, le] of allLessons.entries()) {
  const prev = allLessons[i - 1];
  const next = allLessons[i + 1];
  const body = `
  <section class="section lesson">
    <div class="wrap narrow">
      <nav class="breadcrumb" aria-label="Ruta">
        <a href="../index.html">Inicio</a> ›
        <a href="index.html">Curso</a> ›
        <span>${esc(le.level)}</span> ›
        <span aria-current="page">Lección ${le.n}</span>
      </nav>
      <p class="eyebrow">${esc(le.levelLabel)}</p>
      <h1>${esc(le.title)}</h1>
      <p class="objective"><strong>Objetivo:</strong> ${esc(le.objective)}</p>
      <h2>Vocabulario</h2>
      <ul class="vocab">
        ${le.vocab.map((v) => `
          <li>
            <button type="button" class="speak" data-say="${esc(v.en)}" aria-label="Escuchar ${esc(v.en)}">🔊</button>
            <strong>${esc(v.en)}</strong>
            <span class="pt">${esc(v.pt)}</span>
            <span class="es">${esc(v.es)}</span>
          </li>`).join('')}
      </ul>
      <h2>Gramática</h2>
      ${le.grammar.map((g) => `<div class="grammar"><h3>${esc(g.title)}</h3><p>${esc(g.text)}</p></div>`).join('')}
      <h2>Ejemplos</h2>
      <ul class="examples">${le.examples.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
      <h2>Diálogo</h2>
      <div class="dialogue">
        ${le.dialogue.map((d) => `<p><span class="who">${esc(d.who)}</span> ${esc(d.text)}</p>`).join('')}
      </div>
      <h2>Pon a prueba lo aprendido</h2>
      <div class="quiz" id="quiz">
        ${le.quiz.map((q, qi) => `
          <fieldset class="q" data-answer="${q.answer}">
            <legend>${qi + 1}. ${esc(q.q)}</legend>
            ${q.options.map((o, oi) => `<label><input type="radio" name="q${qi}" value="${oi}" /> ${esc(o)}</label>`).join('')}
            <p class="why" hidden>${esc(q.why)}</p>
          </fieldset>`).join('')}
        <button type="button" class="btn btn-primary" id="check-quiz">Comprobar respuestas</button>
        <p class="score" id="quiz-score" role="status" aria-live="polite"></p>
      </div>
      <div class="fill" id="fill">
        ${le.fill.map((f, fi) => `
          <div class="fill-item" data-answer="${esc(f.answer.toLowerCase())}">
            <label>${fi + 1}. ${esc(f.q)}</label>
            <input type="text" autocomplete="off" aria-label="Respuesta ${fi + 1}" />
            <p class="fb" role="status" aria-live="polite"></p>
          </div>`).join('')}
        <button type="button" class="btn btn-primary" id="check-fill">Corregir</button>
      </div>
      <div class="complete">
        <button type="button" class="btn btn-complete" id="mark-complete">Marcar lección como completada</button>
        <p id="complete-status" role="status" aria-live="polite"></p>
      </div>
      <nav class="pager" aria-label="Navegación de lecciones">
        ${prev ? `<a class="btn btn-ghost" href="leccion-${String(prev.n).padStart(2, '0')}.html">← Lección ${prev.n}</a>` : '<span></span>'}
        <a class="btn btn-ghost" href="index.html">Índice</a>
        ${next ? `<a class="btn btn-primary" href="leccion-${String(next.n).padStart(2, '0')}.html">Lección ${next.n} →</a>` : '<span></span>'}
      </nav>
    </div>
  </section>
  <script type="application/json" id="lesson-data">${JSON.stringify({ n: le.n, id: le.id })}</script>`;
  pages.push({ path: `curso/leccion-${String(le.n).padStart(2, '0')}.html`, content: page({ title: `Lección ${le.n}: ${le.title}`, active: 'curso/index.html', body, depth: '../' }) });
}

/* ── Escribir ── */
const out = (rel, content) => {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
};

let count = 0;
for (const p of pages) {
  out(p.path, p.content);
  count++;
}

console.log(`Generadas ${count} páginas HTML.`);
console.log(`Lecciones: ${allLessons.length}`);
console.log(`Niveles: ${data.levels.length}`);