/* DEL GROSSO RACING — main.js (v2 · Dec 2026) */
(function () {
  var d = document, root = d.documentElement;
  root.classList.remove('no-js');

  /* ---- Language (EN / ES) ----
     The <head> already picked a language before the page drew.
     These buttons switch it and remember the choice. */
  function setLang(l) {
    root.lang = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
    d.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-set-lang') === l ? 'true' : 'false');
    });
  }
  d.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); });
  });
  setLang(root.lang === 'es' ? 'es' : 'en');

  /* ---- Mobile menu ---- */
  var nav = d.querySelector('.nav'), btn = d.querySelector('.menu-btn');
  if (nav && btn) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });
    });
  }

  /* ---- Fade-in on scroll ---- */
  var els = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('visible'); }); }

  /* ---- Countdown to the next event ---- */
  d.querySelectorAll('[data-countdown]').forEach(function (box) {
    var target = new Date(box.getAttribute('data-countdown')).getTime();
    function tick() {
      var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      var v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60) };
      Object.keys(v).forEach(function (k) { var el = box.querySelector('[data-' + k + ']'); if (el) el.textContent = v[k]; });
    }
    tick(); setInterval(tick, 30000);
  });

  /* ---- Mark past calendar events ---- */
  d.querySelectorAll('[data-end]').forEach(function (li) {
    if (new Date(li.getAttribute('data-end') + 'T23:59:59').getTime() < Date.now()) li.classList.add('past');
  });
  var nx = d.querySelector('.race:not(.past)'); if (nx) nx.classList.add('next');

  /* ---- YouTube: load the player only when tapped (keeps pages fast) ---- */
  d.querySelectorAll('.video[data-yt]').forEach(function (v) {
    var b = v.querySelector('button');
    if (!b) return;
    b.addEventListener('click', function () {
      var f = d.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + v.getAttribute('data-yt') + '?autoplay=1&rel=0';
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      f.allowFullscreen = true; f.title = b.getAttribute('aria-label') || 'Video';
      v.innerHTML = ''; v.appendChild(f);
    });
  });

  /* ---- Forms: show "sending" while Netlify handles the submit ---- */
  var gi = d.querySelectorAll('.gallery img');
  if (gi.length) {
    var lb = d.createElement('div'); lb.className = 'lightbox'; lb.setAttribute('role', 'dialog');
    lb.innerHTML = '<button type="button" aria-label="Close">×</button><img alt="">';
    d.body.appendChild(lb); var big = lb.querySelector('img');
    gi.forEach(function (im) { im.addEventListener('click', function () { big.src = im.getAttribute('src'); big.alt = im.alt; lb.classList.add('open'); }); });
    lb.addEventListener('click', function () { lb.classList.remove('open'); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('open'); });
  }
  d.querySelectorAll('form[data-netlify]').forEach(function (f) {
    f.addEventListener('submit', function () {
      var b = f.querySelector('button[type=submit]');
      if (b) { b.disabled = true; b.textContent = root.lang === 'es' ? 'Enviando…' : 'Sending…'; }
    });
  });
})();
