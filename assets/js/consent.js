/* DEL GROSSO RACING: visitor statistics and cookie choice
   - PostHog (EU, Frankfurt) always counts visits WITHOUT cookies until the visitor accepts.
   - After "Accept": PostHog may use a cookie (adds country and city) and Google Analytics loads.
   - The choice is kept in localStorage "evdg-consent" for 12 months. Footer: "Cookie settings". */
(function () {
  /* Owner switch: open delgrossoracing.com/?me=1 once on your own devices to stop counting yourself (?me=0 undoes it). */
  try {
    var q = location.search;
    if (/[?&]me=1/.test(q)) localStorage.setItem('evdg-me', '1');
    if (/[?&]me=0/.test(q)) localStorage.removeItem('evdg-me');
    if (localStorage.getItem('evdg-me') === '1') { if (/[?&]me=1/.test(q)) alert('Your visits on this device are no longer counted.'); return; }
  } catch (e) {}
  var KEY = 'evdg-consent', d = document, choice = null, gaLoaded = false;
  try { var v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v && v.t && Date.now() - v.t < 365 * 864e5) choice = v.c; } catch (e) {}

  /* PostHog loader (official snippet) */
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags identify setPersonProperties group resetGroups reset get_distinct_id get_session_id alias set_config startSessionRecording stopSessionRecording captureException get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(d,window.posthog||[]);
  window.posthog.init('phc_pceq3zYtgybZVJzy2LBvuLpV8Hgx3QBnb6URKM4UBN7x', {
    api_host: 'https://eu.i.posthog.com',
    cookieless_mode: 'on_reject',              // no cookies until the visitor accepts
    opt_out_capturing_by_default: choice !== 'yes', // no answer yet = counted cookie-free
    person_profiles: 'identified_only',
    capture_pageview: true,
    capture_pageleave: true,
    disable_session_recording: true,
    disable_surveys: true,
    loaded: function (ph) {
      if (choice === 'yes' && !ph.has_opted_in_capturing()) ph.opt_in_capturing();
    }
  });

  function loadGA() {
    if (gaLoaded) return; gaLoaded = true;
    var s = d.createElement('script'); s.src = '/assets/js/analytics.js?v=2'; s.defer = true; d.head.appendChild(s);
  }
  function clearGA() {
    d.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) ['', '.' + location.hostname, location.hostname].forEach(function (dom) {
        d.cookie = n + '=; Max-Age=0; path=/' + (dom ? '; domain=' + dom : '');
      });
    });
  }
  function save(c) {
    var before = choice; choice = c;
    try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {}
    if (c === 'yes') { window.posthog.opt_in_capturing(); loadGA(); }
    else { window.posthog.opt_out_capturing(); clearGA(); if (before === 'yes') location.reload(); }
    hide();
  }

  var box, hasLang = false;
  try { var sl = localStorage.getItem('lang'); hasLang = sl === 'en' || sl === 'es'; } catch (e) {}
  function setLang(l) {
    var b = d.querySelector('[data-set-lang="' + l + '"]');
    if (b) b.click(); else { d.documentElement.lang = l; try { localStorage.setItem('lang', l); } catch (e) {} }
  }
  function step(n) { box.setAttribute('data-step', n); var f = box.querySelector('.cc-s' + n + ' button'); if (f && n === 2) f.focus({ preventScroll: true }); }
  function build() {
    box = d.createElement('div');
    box.className = 'cc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Language and cookies');
    var cur = d.documentElement.lang === 'es' ? 'es' : 'en';
    box.innerHTML =
      '<div class="cc-ph"></div><div class="cc-in"><div class="cc-flag"><i></i><i></i><i></i></div><p class="cc-logo">Del Grosso<b>Racing</b></p>' +
      '<div class="cc-s1"><p class="cc-t">Choose your language<span>Elige tu idioma</span></p>' +
      '<div class="cc-btns"><button type="button" class="btn btn-ghost' + (cur === 'en' ? ' cc-pick' : '') + '" data-cl="en">English</button>' +
      '<button type="button" class="btn btn-ghost' + (cur === 'es' ? ' cc-pick' : '') + '" data-cl="es">Español</button></div></div>' +
      '<div class="cc-s2"><p class="cc-t"><span data-en>Quick favour?</span><span data-es>¿Un pequeño favor?</span></p>' +
      '<p class="cc-note"><span data-en>Hey, Emmilio here. I\'m chasing Formula 1 for Venezuela, and showing sponsors where my fans are from really helps. If you\'re OK with it, tap Accept.</span><span data-es>Hola, soy Emmilio. Voy a por la Fórmula 1 por Venezuela, y mostrar a los patrocinadores desde dónde me siguen me ayuda muchísimo. Si te parece bien, pulsa Aceptar.</span></p><p class="cc-small"><span data-en>Analytics cookies (PostHog, Google Analytics), country and city only. <a href="/privacy/">Privacy</a></span>' +
      '<span data-es>Cookies de analítica (PostHog, Google Analytics), solo país y ciudad. <a href="/privacy/">Privacidad</a></span></p>' +
      '<div class="cc-btns"><button type="button" class="btn btn-ghost" data-cc="no"><span data-en>Decline</span><span data-es>Rechazar</span></button>' +
      '<button type="button" class="btn btn-ghost" data-cc="yes"><span data-en>Accept</span><span data-es>Aceptar</span></button></div></div></div>';
    d.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var l = e.target.closest('[data-cl]');
      if (l) { setLang(l.getAttribute('data-cl')); hasLang = true; step(2); return; }
      var b = e.target.closest('[data-cc]'); if (b) save(b.getAttribute('data-cc'));
    });
  }
  function show(n) { if (!box) build(); step(n || 2); box.hidden = false; requestAnimationFrame(function () { box.classList.add('on'); d.documentElement.classList.add('cc-lock'); }); }
  function hide() { if (!box) return; box.classList.remove('on'); d.documentElement.classList.remove('cc-lock'); setTimeout(function () { box.hidden = true; }, 350); }

  function start() {
    if (choice === 'yes') loadGA();
    if (choice === null) show(hasLang ? 2 : 1);
    d.addEventListener('click', function (e) { if (e.target.closest('[data-cookie-settings]')) { e.preventDefault(); show(2); } });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})();
