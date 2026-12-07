/**
 * Generador de la plataforma Lingua Aberta — Curso de inglés.
 * Lee data/ingles.json y escribe el sitio completo (HTML estático).
 * Uso: node scripts/generate.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'data', 'ingles.json'), 'utf8'));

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

function nav(active, base = '') {
  const links = NAV.map(([href, label]) =>
    `<a href="${base}${href}"${href === active ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${base}index.html" aria-label="Lingua Aberta, inicio">
        <img src="${base}assets/img/logo.svg" alt="" width="36" height="36" />
        <span>Lingua<strong>Aberta</strong></span>
      </a>
      <button class="hamburger" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Abrir menú">
        <span></span><span></span><span></span>
      </button>
      <nav id="site-nav" class="site-nav" aria-label="Principal">${links}</nav>
    </div>
  </header>`;
}

function footer(base = '') {
  return `
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <img src="${base}assets/img/logo.svg" alt="" width="28" height="28" class="footer-logo" />
        <p>Lingua Aberta — plataforma abierta y gratuita para aprender una lengua desde cero.</p>
      </div>
      <div>
        <h3>Legal</h3>
        <a href="${base}licencia.html">Licencia MIT</a>
        <a href="${base}aviso-legal.html">Aviso legal</a>
        <a href="${base}privacidad.html">Privacidad</a>
      </div>
      <div>
        <h3>Curso</h3>
        <a href="${base}curso/index.html">Todos los niveles</a>
        <a href="${base}curso/leccion-01.html">Empezar por la lección 1</a>
      </div>
    </div>
    <div class="wrap footer-bottom">© ${new Date().getFullYear()} Lingua Aberta · Contenido bajo MIT</div>
  </footer>`;
}

function page({ title, active, body, depth = '' }) {
  const base = depth;
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)} · Lingua Aberta</title>
  <meta name="description" content="Curso de inglés interactivo de Lingua Aberta: lecciones que abren, enseñan y se practican." />
  <link rel="icon" href="${base}assets/img/logo.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="${base}assets/css/tokens.css" />
  <link rel="stylesheet" href="${base}assets/css/site.css" />
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  ${nav(active, base)}
  <main id="contenido">${body}</main>
  ${footer(base)}
  <script src="${base}assets/js/app.js" defer></script>
</body>
</html>`;
}

/* ── Inicio ── */
const home = page({
  title: 'Inicio',
  active: 'index.html',
  body: `
  <section class="hero">
    <div class="wrap hero-inner">
      <p class="eyebrow">Plataforma abierta · Sin muros de pago</p>
      <h1>Aprende inglés <em>abriendo</em>, tocando y practicando.</h1>
      <p class="lead">Un curso completo de inglés con lecciones reales: cada botón abre una lección, cada lección enseña y cada ejercicio se corrige al instante.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="curso/leccion-01.html">Empezar la lección 1</a>
        <a class="btn btn-ghost" href="curso/index.html">Ver los 3 niveles</a>
        <a class="btn btn-ghost" href="simulador/index.html">🖥 Abrir el ordenador</a>
      </div>
      <ul class="hero-stats">
        <li><strong>${data.levels.reduce((a, l) => a + l.lessons.length, 0)}</strong> lecciones</li>
        <li><strong>3</strong> niveles (A1–B1)</li>
        <li><strong>100%</strong> gratis y offline</li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <h2>Quiénes somos</h2>
      <p>Lingua Aberta nace de una idea simple: el acceso al idioma no puede depender de un pago, de un servidor en un país concreto ni de una conexión estable. Somos un proyecto educativo abierto, hecho con software libre y datos con atribución.</p>
      <p>Esta plataforma es una <strong>herramienta que enseña</strong>, no un texto para leer: abres un HTML, pulsas «Empezar» y vas a la lección 1; al terminar, el progreso queda guardado en tu navegador.</p>
    </div>
  </section>

  <section class="section section-alt">
    <div class="wrap">
      <h2>Qué proponemos</h2>
      <div class="cards">
        <article class="card"><h3>Curso completo</h3><p>De A1 a B1 con vocabulario, gramática, diálogos y ejercicios autocorregibles.</p></article>
        <article class="card"><h3>Aprender haciendo</h3><p>Escucha la pronunciación, comprueba tus respuestas y avanza a tu ritmo.</p></article>
        <article class="card"><h3>Abierto y auditable</h3><p>Contenido en un archivo externo, licencia MIT y atribución explícita.</p></article>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <h2>Los módulos</h2>
      <div class="cards">
        ${data.levels.map((l) => `
          <article class="card level-card">
            <p class="level-tag">${esc(l.id)}</p>
            <h3>${esc(l.label)}</h3>
            <p>${l.lessons.length} lecciones</p>
            <a class="btn btn-small" href="curso/index.html#${esc(l.id)}">Ver nivel</a>
          </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="wrap">
      <h2>Licencia</h2>
      <p>El proyecto se publica bajo <strong>${esc(data.meta.license)}</strong>. Puedes usarlo, estudiarlo, modificarlo y distribuirlo conservando la atribución. Los datos abiertos mantienen su licencia y aviso en <code>NOTICE-ATRIBUCIONES.md</code>.</p>
      <a class="btn btn-ghost" href="licencia.html">Leer la licencia</a>
    </div>
  </section>`,
});

/* ── Nosotros ── */
const nosotros = page({
  title: 'Quiénes somos',
  active: 'nosotros.html',
  body: `
  <section class="section">
    <div class="wrap narrow">
      <h1>Quiénes somos</h1>
      <p class="lead">Un equipo docente y técnico que cree que el idioma es una llave, no un privilegio.</p>
      <h2>De dónde sale</h2>
      <p>Lingua Aberta surge en Cataluña a partir de la experiencia de jóvenes que llegan de otros países y necesitan aprender la lengua de acogida sin recursos económicos. El proyecto recoge ese contexto y lo convierte en una herramienta libre.</p>
      <h2>Qué hacemos</h2>
      <p>Diseñamos cursos con lecciones cortas, ejercicios autocorregibles y una interfaz que funciona con teclado, ratón y pantalla táctil. El contenido vive en un archivo de datos separado del HTML para poder auditarlo y ampliarlo.</p>
      <h2>Cómo trabajamos</h2>
      <ul>
        <li>Veracidad: cada afirmación se comprueba.</li>
        <li>Sin relleno: cada lección tiene objetivo y práctica.</li>
        <li>Accesibilidad: contraste AA, foco visible y navegación por teclado.</li>
      </ul>
    </div>
  </section>`,
});

/* ── Propuesta ── */
const propuesta = page({
  title: 'Propuesta',
  active: 'propuesta.html',
  body: `
  <section class="section">
    <div class="wrap narrow">
      <h1>Propuesta</h1>
      <p class="lead">Una plataforma coherente: marca, narrativa, color, símbolo y un curso que de verdad funciona.</p>
      <h2>Marca y símbolo</h2>
      <p>El símbolo es un bocadillo de diálogo abierto sobre un libro: la conversación (boca) y el conocimiento (libro). Los colores son verde abierto y azul noche, con acentos cálidos para la acción.</p>
      <h2>Narrativa</h2>
      <p>«Abrir una lengua es abrir una puerta». Cada lección es una puerta: la abres, pasas y al otro lado hay algo que puedes usar hoy mismo.</p>
      <h2>Qué incluye el curso</h2>
      <ul>
        <li>Vocabulario con pronunciación por voz del navegador.</li>
        <li>Gramática explicada con ejemplos.</li>
        <li>Diálogos y ejercicios de opción múltiple y de completar.</li>
        <li>Progreso guardado y navegación real entre lecciones.</li>
      </ul>
    </div>
  </section>`,
});

/* ── Licencia ── */
const licencia = page({
  title: 'Licencia',
  active: 'licencia.html',
  body: `
  <section class="section">
    <div class="wrap narrow">
      <h1>Licencia</h1>
      <p class="lead">MIT — úsalo, estúdialo, modifícalo y distribúyelo.</p>
      <p>Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:</p>
      <p>The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.</p>
      <p>THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.</p>
      <p>Los datos abiertos conservan su atribución en <code>NOTICE-ATRIBUCIONES.md</code>.</p>
    </div>
  </section>`,
});

/* ── Índice del curso ── */
const total = data.levels.reduce((a, l) => a + l.lessons.length, 0);
const cursoIndex = page({
  title: 'Curso de inglés',
  active: 'curso/index.html',
  body: `
  <section class="section">
    <div class="wrap">
      <p class="eyebrow">Curso completo</p>
      <h1>Elige una lección y empieza</h1>
      <p class="lead">${total} lecciones en 3 niveles. Cada tarjeta abre una lección real con ejercicios.</p>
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
  depth: '../',
});

/* ── Páginas de lección ── */
const allLessons = [];
for (const level of data.levels) {
  for (const le of level.lessons) allLessons.push({ ...le, level: level.id, levelLabel: level.label });
}
allLessons.sort((a, b) => a.n - b.n);

const lessonPages = allLessons.map((le, i) => {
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
            ${q.options.map((o, oi) => `<label><input type="radio" name="q${qi}" value="${oi}" aria-label="${esc(o)}" /> ${esc(o)}</label>`).join('')}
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
  return page({ title: `Lección ${le.n}: ${le.title}`, active: 'curso/index.html', body, depth: '../' });
});

/* ── Escribir ── */
const out = (rel, content) => {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
  return rel;
};

const written = [];
written.push(out('index.html', home));
written.push(out('nosotros.html', nosotros));
written.push(out('propuesta.html', propuesta));
written.push(out('licencia.html', licencia));
written.push(out('curso/index.html', cursoIndex));
for (let i = 0; i < lessonPages.length; i += 1) {
  written.push(out(`curso/leccion-${String(i + 1).padStart(2, '0')}.html`, lessonPages[i]));
}
// Legales mínimos enlazados en el pie
written.push(out('aviso-legal.html', page({ title: 'Aviso legal', active: '', body: '<section class="section"><div class="wrap narrow"><h1>Aviso legal</h1><p>Proyecto educativo abierto. Los datos abiertos se distribuyen con su atribución. Contacto: belentani7studio@proton.com.</p></div></section>' })));
written.push(out('privacidad.html', page({ title: 'Privacidad', active: '', body: '<section class="section"><div class="wrap narrow"><h1>Privacidad</h1><p>Esta plataforma no envía tus respuestas a ningún servidor. El progreso se guarda únicamente en el almacenamiento local de tu navegador.</p></div></section>' })));

console.log(`Generadas ${written.length} páginas HTML.`);
console.log(written.join('\n'));