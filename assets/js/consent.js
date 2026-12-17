/* DEL GROSSO RACING: visitor statistics and cookie choice
   - PostHog (EU, Frankfurt) always counts visits WITHOUT cookies until the visitor accepts.
   - After "Accept": PostHog may use a cookie (adds country and city) and Google Analytics loads.
   - The choice is kept in localStorage "evdg-consent" for 12 months. Footer: "Cookie settings". */
(function () {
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

  var box;
  function build() {
    box = d.createElement('div');
    box.className = 'cc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Cookies');
    box.innerHTML =
      '<p><span data-en>I count visits to this site without cookies. If you accept, I also use cookies (PostHog and Google Analytics) to see roughly where visitors come from. <a href="/privacy/">Privacy</a></span>' +
      '<span data-es>Cuento las visitas a esta web sin cookies. Si aceptas, también uso cookies (PostHog y Google Analytics) para saber aproximadamente desde dónde llegan las visitas. <a href="/privacy/">Privacidad</a></span></p>' +
      '<div class="cc-btns"><button type="button" class="btn btn-ghost" data-cc="no"><span data-en>Decline</span><span data-es>Rechazar</span></button>' +
      '<button type="button" class="btn btn-ghost" data-cc="yes"><span data-en>Accept</span><span data-es>Aceptar</span></button></div>';
    d.body.appendChild(box);
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-cc]'); if (b) save(b.getAttribute('data-cc')); });
  }
  function show() { if (!box) build(); box.hidden = false; requestAnimationFrame(function () { box.classList.add('on'); }); }
  function hide() { if (!box) return; box.classList.remove('on'); setTimeout(function () { box.hidden = true; }, 350); }

  function start() {
    if (choice === 'yes') loadGA();
    if (choice === null) show();
    d.addEventListener('click', function (e) { if (e.target.closest('[data-cookie-settings]')) { e.preventDefault(); show(); } });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})();
