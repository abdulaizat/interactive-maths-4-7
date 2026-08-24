/* Interactive Maths 4–7 — site behaviour. No dependencies, no network. */
(function () {
  'use strict';

  /* ── bilingual toggle ─────────────────────────────────────────
     Same contract as the app: every string exists in both
     languages, and a missing one is a bug rather than a silent
     fallback — so we warn loudly in the console. */
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-en]'));
  var buttons = document.querySelectorAll('[data-setlang]');

  function setLang(lang) {
    document.documentElement.lang = lang === 'ms' ? 'ms' : 'en';
    document.documentElement.dataset.lang = lang;
    nodes.forEach(function (n) {
      var text = n.dataset[lang];
      if (!text) { console.warn('missing ' + lang + ' string:', n); return; }
      n.innerHTML = text;
    });
    buttons.forEach(function (b) { b.classList.toggle('is-on', b.dataset.setlang === lang); });
    try { localStorage.setItem('im47.lang', lang); } catch (e) {}
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.setlang); });
  });

  var saved = null;
  try { saved = localStorage.getItem('im47.lang'); } catch (e) {}
  if (!saved && /^ms\b/i.test(navigator.language || '')) saved = 'ms';
  setLang(saved === 'ms' ? 'ms' : 'en');

  /* ── sticky nav shadow ──────────────────────────────────────── */
  var nav = document.querySelector('.nav');
  var ticking = false;
  function applyStuck() { ticking = false; nav.classList.toggle('stuck', window.scrollY > 8); }
  applyStuck();
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(applyStuck); }
  }, { passive: true });

  /* ── mobile menu ────────────────────────────────────────────── */
  var burger = document.querySelector('.burger');
  var links = document.querySelector('.nav__links');
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  /* ── reveal on scroll ───────────────────────────────────────── */
  var reveals = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ── suspend ambient loops that are off screen ──────────────── */
  if ('IntersectionObserver' in window) {
    var loops = document.querySelectorAll('.hero__stage, .ticker');
    var lo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle('paused', !en.isIntersecting); });
    }, { threshold: 0 });
    loops.forEach(function (el) { lo.observe(el); });
    document.addEventListener('visibilitychange', function () {
      loops.forEach(function (el) { el.classList.toggle('paused', document.hidden); });
    });
  }

  /* ── hero ten-frame: seven counters, staggered ──────────────── */
  var frame = document.getElementById('tenframe');
  if (frame) {
    for (var i = 0; i < 10; i++) {
      var cell = document.createElement('span');
      cell.className = 'cell' + (i < 7 ? ' on' : '');
      cell.style.setProperty('--i', (600 + i * 120) + 'ms');
      cell.appendChild(document.createElement('i'));
      frame.appendChild(cell);
    }
  }

  /* ── age-path tabs ──────────────────────────────────────────── */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', String(on));
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      panel.classList.toggle('is-on', on);
    });
  }
  tabs.forEach(function (t, idx) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var next = tabs[(idx + d + tabs.length) % tabs.length];
      next.focus();
      selectTab(next);
    });
  });

  /* ── launch-list form (no backend; this is a static site) ───── */
  var form = document.querySelector('.signup');
  if (form) {
    var input = form.querySelector('input');
    var msg = form.querySelector('.signup__msg');
    var COPY = {
      en: { bad: 'That email does not look right — check it once more.', ok: 'Thank you. One email, on launch day, and nothing after that.' },
      ms: { bad: 'E-mel itu nampak tidak betul — semak sekali lagi.', ok: 'Terima kasih. Satu e-mel, pada hari pelancaran, dan tiada apa-apa selepas itu.' }
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = document.documentElement.dataset.lang === 'ms' ? 'ms' : 'en';
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
      msg.textContent = ok ? COPY[lang].ok : COPY[lang].bad;
      msg.classList.toggle('err', !ok);
      if (ok) { input.value = ''; }
    });
  }
})();
