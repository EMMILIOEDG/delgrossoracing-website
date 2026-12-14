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

/* ===== Polish (Dec 2026) ===== */
(function () {
  var d = document, nav = d.querySelector('.nav');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (nav) { var onS = function () { nav.classList.toggle('scrolled', scrollY > 8); }; addEventListener('scroll', onS, { passive: true }); onS(); }
  // numbers count up once when the stats strip comes into view
  var nums = [].slice.call(d.querySelectorAll('.stats b')).map(function (b) {
    var m = b.textContent.trim().match(/^(\D*)(\d+)(\D*)$/); return m && { b: b, pre: m[1], n: +m[2], post: m[3] };
  }).filter(Boolean);
  function run() {
    nums.forEach(function (o) {
      var t0 = performance.now() + nums.indexOf(o) * 90, dur = 900 + o.n * 12;
      (function step(t) { var k = Math.max(0, Math.min(1, (t - t0) / dur)), e = 1 - Math.pow(1 - k, 3);
        o.b.textContent = o.pre + Math.round(o.n * e) + o.post; if (k < 1) requestAnimationFrame(step); })(t0);
    });
  }
  var strip = d.querySelector('.stats');
  if (strip && nums.length && !reduce && 'IntersectionObserver' in window) {
    nums.forEach(function (o) { o.b.textContent = o.pre + '0' + o.post; });
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); run(); } }, { threshold: .5 });
    io.observe(strip);
  }
})();

/* ===== Polish v2 ===== */
(function () {
  var d = document, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  // hero name: each line rises out of a mask
  var h1 = d.querySelector('.hero .h1');
  if (h1) {
    var parts = h1.innerHTML.split(/<br\s*\/?>/i);
    h1.innerHTML = parts.map(function (p, i) { return '<span class="ln"><span style="animation-delay:' + (0.2 + i * 0.09) + 's">' + p + '</span></span>'; }).join('');
  }
  // section titles: words rise in, one after another, when the title scrolls into view
  d.querySelectorAll('.big-title').forEach(function (t) {
    var n = 0, walk = function (el) {
      [].slice.call(el.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = d.createDocumentFragment();
          c.data.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(d.createTextNode(w)); return; }
            var o = d.createElement('span'), i = d.createElement('span'); o.className = 'w'; i.textContent = w;
            i.style.transitionDelay = (n++ % 8) * 55 + 'ms'; o.appendChild(i); frag.appendChild(o);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1) { n = 0; walk(c); }
      });
    };
    [].slice.call(t.children).forEach(function (lang) { n = 0; walk(lang); });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { threshold: .35 });
    d.querySelectorAll('.big-title').forEach(function (t) { io.observe(t); });
  } else d.querySelectorAll('.big-title').forEach(function (t) { t.classList.add('on'); });
  // tricolour reading-progress line + gentle hero parallax
  var bar = d.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); d.body.appendChild(bar);
  var bg = d.querySelector('.hero img.bg'), ticking = false;
  function frame() {
    ticking = false; var y = scrollY, max = d.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (bg && y < innerHeight * 1.2) bg.style.translate = '0 ' + (y * 0.18).toFixed(1) + 'px';
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();
})();
