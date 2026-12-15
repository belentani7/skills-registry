/* Skills Registry — interacciones del sitio */
(function () {
  'use strict';

  /* Menú hamburguesa */
  var burger = document.querySelector('.hamburger');
  var nav = document.getElementById('site-nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
  }

  /* Pronunciación */
  document.querySelectorAll('.speak').forEach(function (btn) {
    btn.addEventListener('click', function () {
      try {
        var text = btn.getAttribute('data-say') || '';
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-GB';
        u.rate = 0.9;
        window.speechSynthesis.speak(u);
      } catch (e) { /* voz no disponible */ }
    });
  });

  /* Quiz */
  var checkQuiz = document.getElementById('check-quiz');
  if (checkQuiz) {
    checkQuiz.addEventListener('click', function () {
      var groups = document.querySelectorAll('#quiz .q');
      var correct = 0;
      groups.forEach(function (g) {
        var answer = g.getAttribute('data-answer');
        var picked = g.querySelector('input[type="radio"]:checked');
        var why = g.querySelector('.why');
        g.classList.remove('ok', 'bad');
        if (picked && picked.value === answer) {
          g.classList.add('ok');
          correct += 1;
        } else {
          g.classList.add('bad');
        }
        if (why) why.hidden = false;
      });
      var score = document.getElementById('quiz-score');
      if (score) score.textContent = correct + ' de ' + groups.length + ' correctas.';
    });
  }

  /* Completar huecos */
  var checkFill = document.getElementById('check-fill');
  if (checkFill) {
    checkFill.addEventListener('click', function () {
      document.querySelectorAll('#fill .fill-item').forEach(function (item) {
        var answer = (item.getAttribute('data-answer') || '').trim().toLowerCase();
        var input = item.querySelector('input');
        var fb = item.querySelector('.fb');
        var value = (input.value || '').trim().toLowerCase();
        item.classList.remove('ok', 'bad');
        if (value === answer) {
          item.classList.add('ok');
          if (fb) fb.textContent = '¡Correcto!';
        } else {
          item.classList.add('bad');
          if (fb) fb.textContent = 'La respuesta es: ' + answer;
        }
      });
    });
  }

  /* Progreso */
  var KEY = 'la_progress_v1';
  function readProgress() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{"completed":[]}'); }
    catch (e) { return { completed: [] }; }
  }
  function writeProgress(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* sin acceso */ }
  }

  var mark = document.getElementById('mark-complete');
  var status = document.getElementById('complete-status');
  var dataEl = document.getElementById('lesson-data');
  var lessonId = '';
  try { lessonId = dataEl ? JSON.parse(dataEl.textContent).id : ''; } catch (e) { lessonId = ''; }

  function refreshComplete() {
    if (!mark || !status || !lessonId) return;
    var p = readProgress();
    if (p.completed.indexOf(lessonId) >= 0) {
      status.textContent = 'Lección completada. ¡Bien hecho!';
      mark.textContent = 'Completada ✓';
      mark.disabled = true;
    }
  }

  if (mark && lessonId) {
    mark.addEventListener('click', function () {
      var p = readProgress();
      if (p.completed.indexOf(lessonId) < 0) p.completed.push(lessonId);
      writeProgress(p);
      refreshComplete();
    });
    refreshComplete();
  }

  /* Tema claro/oscuro */
  var themeBtn = document.getElementById('theme-toggle');
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('la_theme', t); } catch (e) {}
    if (themeBtn) themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
  }
  var savedTheme = 'light';
  try { savedTheme = localStorage.getItem('la_theme') || 'light'; } catch (e) {}
  applyTheme(savedTheme);
  if (themeBtn) themeBtn.addEventListener('click', function () {
    applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  /* Barra de progreso del curso */
  var fill = document.getElementById('progress-fill');
  var text = document.getElementById('progress-text');
  if (fill && text) {
    var p = readProgress();
    var total = parseInt(text.textContent.split(' de ')[1], 10) || 0;
    var done = p.completed.length;
    fill.style.width = (total ? Math.min(100, (done / total) * 100) : 0) + '%';
    text.textContent = done + ' de ' + total;
  }

  /* PWA offline */
  if ('serviceWorker' in navigator) {
    var swPath = location.pathname.indexOf('/curso/') >= 0 ? '../sw.js' : './sw.js';
    window.addEventListener('load', function () { navigator.serviceWorker.register(swPath).catch(function () {}); });
  }

  /* Buscador de lecciones */
  var search = document.getElementById('lesson-search');
  if (search) {
    search.addEventListener('input', function () {
      var q = search.value.toLowerCase().trim();
      document.querySelectorAll('.lesson-card').forEach(function (c) {
        c.style.display = c.textContent.toLowerCase().indexOf(q) >= 0 ? '' : 'none';
      });
    });
  }

  /* XP por lección completada */
  var xpEl = document.getElementById('xp');
  if (xpEl) {
    var pp = readProgress();
    xpEl.textContent = 'XP ' + (pp.completed.length * 10);
  }
})();