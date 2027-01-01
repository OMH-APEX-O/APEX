/* ============================================================
   APEX - app shell (stage 1)
   Screens, language, intro video, auth UI, home, error + complaint.
   Every visible word comes from js/strings.js.
   ============================================================ */
(function (global) {
  'use strict';

  /* The version the app reports comes from the package itself, through the
     shell, so a stale copy of this file can never make the app lie about which
     build is running. The constant below is only the fallback for a browser. */
  var FALLBACK_VERSION = '0.3.63';
  var APP_VERSION = (function () {
    try {
      var b = global.AndroidBridge;
      if (b && typeof b.appVersion === 'function') {
        var v = b.appVersion();
        if (v && String(v).length) return String(v).replace(/^v/i, '').trim();
      }
    } catch (e) {}
    return FALLBACK_VERSION;
  })();
  var REPORT_EMAIL = 'omh.apex@gmail.com';
  var INTRO_MAX_MS = 12000;
  var I18N = global.OMHI18N;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var state = {
    user: null,
    screen: 'intro',
    introDone: false,
    introTimer: null,
    lang: 'ar',
    langChosen: false,
    langReturn: 'auth',
    googleDiag: '',
    /* the password lives in memory for this run only: the verification screen
       and the profile need it to talk to the account service, and it is never
       written to storage. */
    pw: '',
    verified: false,
    /* 'm' or 'f': set from the profile, drives the model, the greeting and the copy */
    gender: 'm',
    pollTimer: null,
    legalKind: 'terms',
    legalReturn: 'auth',
    resendAt: 0,
    stuckTimer: null,
    giveUpTimer: null
  };
  var busy = false;

  /* ---------------- language ---------------- */
  function T(key, vars) { return I18N.t(state.lang, key, vars); }

  /* Wording that addresses the person. A language carries a _f variant only
     where its grammar actually marks gender (Arabic does, most do not), so the
     base key is the male form and the female form is used when it exists. */
  function TG(key, vars) {
    var table = I18N.T[state.lang] || {};
    if (state.gender === 'f' && table[key + '_f'] !== undefined) return T(key + '_f', vars);
    return T(key, vars);
  }

  /* the weekly reminder is drawn by the shell, so the words and the gender have
     to be handed over while the page is open: the shell only stores them */
  function pushReminder() {
    try {
      var bridge = global.AndroidBridge;
      if (!bridge || typeof bridge.setReminder !== 'function') return;
      bridge.setReminder(state.gender === 'f' ? 'f' : 'm',
        TG('rem_title'), TG('rem_body'), TG('rem_open'), T('rem_clear'));
    } catch (e) {}
  }

  /* the version line under the update card starts as this build's own version
     and is replaced by the offered one when the card opens */
  function paintVersionLine() {
    try {
      var el = document.getElementById('updateVer');
      if (el) el.textContent = T('version_chip', { v: APP_VERSION });
    } catch (e) {}
  }

  function dirOf(code) {
    var m = I18N.META[code];
    return (m && m.dir) || 'ltr';
  }

  /* every element that carries a string gets it here, so nothing is left in the HTML */
  function applyStrings() {
    var code = state.lang;
    var meta = I18N.META[code] || I18N.META.ar;

    var html = document.documentElement;
    html.setAttribute('lang', code);
    html.setAttribute('dir', meta.dir);
    html.style.setProperty('--font', meta.font);

    /* TG so every string with a feminine form follows the account's gender */
    $$('[data-i18n]').forEach(function (el) {
      el.textContent = TG(el.getAttribute('data-i18n'));
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', TG(el.getAttribute('data-i18n-ph')));
    });
    $$('[data-i18n-g]').forEach(function (el) {
      el.textContent = TG(el.getAttribute('data-i18n-g'));
    });
    $$('.seg').forEach(function (el) { el.setAttribute('aria-label', T('gender_label')); });
    $$('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', T(key));
    });

    /* password eyes follow the current state of their input */
    $$('[data-eye]').forEach(function (btn) {
      var input = document.getElementById(btn.dataset.eye);
      var shown = input && input.type === 'text';
      btn.setAttribute('aria-label', T(shown ? 'hide_password' : 'show_password'));
    });

    var ver = $('#introVersion');
    if (ver) ver.textContent = T('intro_version', { v: APP_VERSION });
    /* an open update card follows the language too */
    if (global.OMHUpdate && global.OMHUpdate.refresh) global.OMHUpdate.refresh();
    var chip = $('#versionChip');
    if (chip) chip.textContent = T('version_chip', { v: APP_VERSION });

    var googleLabel = $('#googleLoginLabel');
    if (googleLabel && !$('#btnGoogleLogin').disabled) googleLabel.textContent = T('social_aria', {provider:'Google'});
    var an = $('#authLangName'), hn = $('#homeLangName');
    if (an) an.textContent = meta.name;
    if (hn) hn.textContent = meta.name;

    var back = $('#langBack');
    if (back) back.setAttribute('aria-label', T('back'));

    var list = $('#langList');
    if (list) {
      list.setAttribute('aria-label', T('lang_title'));
      buildLangList();
    }

    /* the screens added in 0.3.15 carry their own text */
    renderSignupLegal();
    renderVerify();
    renderProfile();
    if (state.user) renderHome();
    if (state.screen === 'terms' || state.screen === 'privacy') renderLegal();
  }

  function buildLangList() {
    var list = $('#langList');
    if (!list) return;
    list.innerHTML = '';
    I18N.ORDER.forEach(function (code) {
      var meta = I18N.META[code];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lang__item' + (code === state.lang ? ' is-on' : '');
      b.setAttribute('role', 'option');
      b.setAttribute('aria-selected', code === state.lang ? 'true' : 'false');
      b.dataset.lang = code;

      /* He said "خلي اللغات من غير اعلام": no flags on the language rows at
         all, just the name on the plain card. The flag drawing stays here,
         switched off, so it can come back the day he asks for it. */
      if (SHOW_FLAGS) {
      var flag = document.createElement('span');
      flag.className = 'lang__flag';
      flag.setAttribute('aria-hidden', 'true');
      var fi = document.createElement('img');
      fi.setAttribute('src', 'assets/flags/wave-' + (FLAG_FILE[code] || code) + '.png');
      fi.setAttribute('alt', '');
      fi.setAttribute('draggable', 'false');
      flag.appendChild(fi);
      var cut = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      cut.setAttribute('class', 'lang__cut');
      cut.setAttribute('viewBox', '0 0 100 100');
      cut.setAttribute('preserveAspectRatio', 'none');
      cut.setAttribute('aria-hidden', 'true');
      var cutPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      cutPath.setAttribute('d', 'M0,0 L100,100');
      cutPath.setAttribute('vector-effect', 'non-scaling-stroke');
      cut.appendChild(cutPath);
      flag.appendChild(cut);
      b.appendChild(flag);
      }

      var name = document.createElement('span');
      name.className = 'lang__native';
      name.textContent = meta.name;
      name.style.fontFamily = meta.font;
      name.setAttribute('dir', meta.dir);

      var check = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      check.setAttribute('viewBox', '0 0 24 24');
      check.setAttribute('width', '18');
      check.setAttribute('height', '18');
      check.setAttribute('class', 'lang__check');
      check.setAttribute('aria-hidden', 'true');
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'currentColor');
      path.setAttribute('stroke-width', '2.2');
      path.setAttribute('stroke-linecap', 'round');
      path.setAttribute('stroke-linejoin', 'round');
      path.setAttribute('d', 'M4 12.5l5 5L20 6.5');
      check.appendChild(path);

      b.appendChild(name);
      b.appendChild(check);
      b.addEventListener('click', function () { chooseLang(code); });
      list.appendChild(b);
    });
  }

  async function setLang(code, opts) {
    if (!I18N.has(code)) code = 'ar';
    state.lang = code;
    state.langChosen = true;
    applyStrings();
    pushReminder();
    try { await OMHData.setLang(code); } catch (e) {}
    if (state.user) {
      try { await OMHData.setUserLang(state.user.id, code); } catch (e) {}
    }
    if (!opts || !opts.silent) return;
  }

  function chooseLang(code) {
    var first = !state.langChosen;
    setLang(code).then(function () {
      if (first) {
        if (state.user) { renderHome(); show('home'); }
        else { show('auth'); }
      } else {
        show(langReturnScreen());
      }
      toast(T('toast_lang'), 'ok', 2200);
    });
  }

  function langReturnScreen() {
    if (state.langReturn === 'profile' && state.user) return 'profile';
    if (state.langReturn === 'home' && state.user) return 'home';
    return 'auth';
  }

  function openLang(from) {
    state.langReturn = (from === 'home' || from === 'profile') ? from : 'auth';
    var back = $('#langBack');
    if (back) back.hidden = !state.langChosen;
    buildLangList();
    show('lang');
  }

  /* ---------------- screens ---------------- */
  var SCREEN_ALIAS = { terms: 'legal', privacy: 'legal' };

  /* one flag per language, the country the language belongs to */
  var FLAGS = {
    ar: '\uD83C\uDDEA\uD83C\uDDEC', fa: '\uD83C\uDDEE\uD83C\uDDF7', tr: '\uD83C\uDDF9\uD83C\uDDF7',
    en: '\uD83C\uDDFA\uD83C\uDDF8', de: '\uD83C\uDDE9\uD83C\uDDEA', fr: '\uD83C\uDDEB\uD83C\uDDF7',
    es: '\uD83C\uDDEA\uD83C\uDDF8', it: '\uD83C\uDDEE\uD83C\uDDF9', nl: '\uD83C\uDDF3\uD83C\uDDF1',
    ja: '\uD83C\uDDEF\uD83C\uDDF5', zh: '\uD83C\uDDE8\uD83C\uDDF3', ko: '\uD83C\uDDF0\uD83C\uDDF7',
    ru: '\uD83C\uDDF7\uD83C\uDDFA'
  };

  /* the flag file is named after the country, not the language */
  var FLAG_FILE = { ar: 'eg', en: 'us', fa: 'ir', ja: 'jp', zh: 'cn', ko: 'kr' };
  /* flags on the language rows: off, by his word, until he asks for them */
  var SHOW_FLAGS = false;
  /* measured from the cloth image itself: the band that sits behind the
     language name. Light bands get a near-black name, dark ones a white name. */
  var LIGHT_FLAG = { ar:1, es:1, nl:1, ja:1, ko:1, fa:1 };

  /* ---------------- page transitions ----------------
     The candidates, chosen at runtime and never committed to one:
       window.OMH.transition.set('fade'|'push'|'lift'|'carry'|'step'|'')
     A plain link can pick one too: index.html#tr=push. Empty means no
     transition at all, which is what ships until a choice is made. */
  var TR_MS = { fade: 300, push: 360, lift: 420, carry: 400, step: 400, settle: 480 };
  /* candidates that hide the outgoing page completely while the new one travels:
     a painted backdrop goes above the old page and below the new one, so at no
     frame can the old page be seen through the new one */
  var TR_VEIL = { push: 1, lift: 1, step: 1 };
  /* the fade-through is what the app uses now, on every screen change: the
     shipped app cut between screens, and this is the same replace executed the
     way platforms do it today. A link can still override it: #tr=push etc. */
  var TR_DEFAULT = 'fade';
  /* the handoff out of the intro is the one he picked off the previews
     ("استقرار"); every other screen change stays on the locked fade */
  var TR_HANDOFF = 'settle';
  var trCurrent = (function () {
    try {
      var m = /(?:^|[#&])tr=([a-z]+)/.exec(location.hash || '');
      if (m && TR_MS[m[1]]) return m[1];
    } catch (e) {}
    return TR_DEFAULT;
  })();

  function runTransition(from, to, name) {
    var cur = (name && TR_MS[name]) ? name : trCurrent;
    if (!from || !to || from === to || !cur) return;
    var cls = 'tr-' + cur;
    var ms = TR_MS[cur] || 320;
    var veil = null;
    if (TR_VEIL[cur]) {
      veil = document.createElement('div');
      veil.className = 'tr-veil';
      veil.setAttribute('aria-hidden', 'true');
      document.body.appendChild(veil);
    }
    from.classList.add('tr-from');
    to.classList.add('tr-to');
    document.body.classList.add('tr-run', cls);
    setTimeout(function () {
      from.classList.remove('tr-from');
      to.classList.remove('tr-to');
      document.body.classList.remove('tr-run', cls);
      if (veil && veil.parentNode) veil.parentNode.removeChild(veil);
    }, ms + 60);
  }

  /* a sign-out has to leave nothing of the account on the device screen: the
     profile, the home card and the half-finished Google sign-up all keep their
     last values in the DOM, so they are wiped here rather than re-rendered */
  function clearSignedInUi() {
    try {
      pendingGoogle = null;
      var gf = $('#googleFinish'); if (gf) gf.hidden = true;
      var gn = $('#googleName'); if (gn) gn.value = '';
      var gg = $('#googleGender'); if (gg) paintGender(gg, '');
      var gb = $('#acceptLegalG'); if (gb) gb.checked = false;
      var tb = document.querySelector('.tabs'); if (tb) tb.hidden = false;
      var so = document.querySelector('.social'); if (so) so.hidden = false;
      var orEl = document.querySelector('.or'); if (orEl) orEl.hidden = false;
      var gp = $('#googlePassive'); if (gp) gp.hidden = true;
      var sn = $('#signupName'); if (sn) sn.value = '';
      var se = $('#signupEmail'); if (se) se.value = '';
      var sp = $('#signupPassword'); if (sp) sp.value = '';
      var sp2 = $('#signupPassword2'); if (sp2) sp2.value = '';
      var sg = $('#signupGender'); if (sg) paintGender(sg, '');
      var al = $('#acceptLegal'); if (al) al.checked = false;
      var pn = $('#profileName'); if (pn) pn.textContent = '—';
      var pe = $('#profileEmail'); if (pe) pe.textContent = '—';
      var pa = $('#profileAvatar'); if (pa) pa.textContent = '';
      var ni = $('#profileNameInput'); if (ni) ni.value = '';
      var ap = $('#profileAvatarPreview'); if (ap) ap.textContent = '';
      var ci = $('#profileCoverImg'); if (ci) ci.setAttribute('src', 'assets/cover-default.jpg');
      var pv = $('#profileVerified'); if (pv) pv.hidden = true;
      var hn = $('#homeName'); if (hn) hn.textContent = '—';
      var ha = $('#homeAvatar'); if (ha) ha.textContent = '';
      var hcv = $('#homeCoverImg'); if (hcv) hcv.setAttribute('src', 'assets/cover-default.jpg');
      setError($('#loginError'), '');
      setError($('#signupError'), '');
      setError($('#googleFinishError'), '');
    } catch (e) {}
  }

  /* screens that only make sense with an account behind them: after a sign-out
     none of them may be reachable, however the user gets back to them */
  var NEEDS_USER = { home: 1, profile: 1, body: 1, bodyInfo: 1, bodyNew: 1, measure: 1 };

  function show(name) {
    if (NEEDS_USER[name] && !state.user) name = 'auth';
    if (name === 'body') { try { OMHBody.load(); OMHBody.paint(); } catch (e) {} }
    /* the auth screen scrolls on a small phone: start it at the top so the logo
       is never half off-screen when the screen opens */
    if (name === 'auth') { var a = $('#screen-auth'); if (a) a.scrollTop = 0; }
    var from = document.querySelector('.screen.is-active');
    $$('.screen').forEach(function (el) { el.classList.remove('is-active'); });
    var target = document.getElementById('screen-' + (SCREEN_ALIAS[name] || name));
    /* never end with nothing on top: an unknown name falls back to sign-in */
    if (!target) target = document.getElementById('screen-auth');
    if (target) { target.classList.add('is-active'); try { target.scrollTop = 0; } catch (e) {} }
    var trName = (from && from.id === 'screen-intro' && TR_HANDOFF) ? TR_HANDOFF : '';
    runTransition(from, target, trName);
    state.screen = name;
    if (name !== 'verify') stopVerifyPoll();
    /* a screen must open at its own top: the page and the screen both carry a
       scroll offset, and a screen opened from the bottom of a long form (the
       sign-up form is the long one) would otherwise start half way down. The
       second pass runs after layout, because the browser can restore a scroll
       offset of its own when the active screen changes. */
    var resetScroll = function () {
      try { window.scrollTo(0, 0); } catch (e) {}
      try { document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch (e) {}
      if (target) { try { target.scrollTop = 0; } catch (e) {} }
    };
    resetScroll();
    if (global.requestAnimationFrame) global.requestAnimationFrame(resetScroll);
    else global.setTimeout(resetScroll, 16);
    /* every figure on the screen rolls to its new value (js/roll.js); the sweep
       runs after the screen has painted so it sees the numbers it just drew */
    if (global.OMHRoll && target) {
      var sweep = function () { try { global.OMHRoll.sweep(target); } catch (e) {} };
      if (global.requestAnimationFrame) global.requestAnimationFrame(sweep);
      else global.setTimeout(sweep, 16);
    }
  }

  /* ---------------- back ----------------
     The hardware back button asks this. true = the app handled it; false = it may close.
     Sub-screens step back one. On a root screen the first press only warns, and a
     second press within two seconds leaves, the way Android apps normally behave. */
  var backArmedUntil = 0;

  /* the overlays that sit above a screen, highest first. Back closes the one on
     top exactly as tapping its own close button would, and only the next press
     reaches the page underneath. Anything added later goes in this list. */
  function closeTopOverlay() {
    var picView = $('#picView');
    if (picView && !picView.hidden) { picView.hidden = true; return true; }
    var crop = $('#cropModal');
    if (crop && !crop.hidden) {
      if (global.OMHCrop && global.OMHCrop.close) global.OMHCrop.close(); else crop.hidden = true;
      return true;
    }
    var bye = $('#screen-deleted');
    if (bye && !bye.hidden) {
      var ok = $('#deletedOk');
      if (ok) ok.click(); else bye.hidden = true;
      return true;
    }
    return false;
  }

  function goBack() {
    if (closeTopOverlay()) { backArmedUntil = 0; return true; }
    /* the update page sits on top of everything: back closes it first */
    if (global.OMHUpdate && global.OMHUpdate.visible && global.OMHUpdate.visible()) {
      global.OMHUpdate.dismiss();
      backArmedUntil = 0;
      return true;
    }
    if (global.OMHError && global.OMHError.visible && global.OMHError.visible()) {
      global.OMHError.hide();
      backArmedUntil = 0;
      return true;
    }
    if (state.screen === 'terms' || state.screen === 'privacy') {
      show(state.legalReturn || 'auth');
      backArmedUntil = 0;
      return true;
    }
    if (global.OMHDelete && global.OMHDelete.back && global.OMHDelete.back()) { backArmedUntil = 0; return true; }
    if (state.screen === 'bodyNew') { show('body'); backArmedUntil = 0; return true; }
    if (state.screen === 'measure') { show('bodyInfo'); backArmedUntil = 0; return true; }
    if (state.screen === 'reminder') {
      if (global.OMHReminder && global.OMHReminder.back) global.OMHReminder.back();
      else show(state.user ? 'profile' : 'auth');
      backArmedUntil = 0;
      return true;
    }
    if (state.screen === 'bodyInfo') { show(state.bodyInfoReturn === 'bodyNew' ? 'bodyNew' : 'body'); backArmedUntil = 0; return true; }
    if (state.screen === 'body') { show('home'); backArmedUntil = 0; return true; }
    if (state.screen === 'profile') { show('home'); backArmedUntil = 0; return true; }
    if (state.screen === 'verify') { show(state.user ? 'home' : 'auth'); backArmedUntil = 0; return true; }
    if (state.screen === 'forgot') { show('auth'); setTab('login'); backArmedUntil = 0; return true; }
    if (state.screen === 'lang') {
      backArmedUntil = 0;
      if (!state.langChosen) return true;
      show(langReturnScreen());
      return true;
    }
    if (state.screen === 'auth' && !$('#formSignup').hidden) { setTab('login'); backArmedUntil = 0; return true; }

    var now = Date.now();
    if (now < backArmedUntil) { backArmedUntil = 0; return false; }
    backArmedUntil = now + 2000;
    /* the warning is the system toast, not the app's own card */
    var message = T('toast_back_exit'), shown = false;
    try {
      if (global.AndroidBridge && global.AndroidBridge.showToast) { global.AndroidBridge.showToast(message); shown = true; }
    } catch (e) {}
    if (!shown) toast(message, 'info', 2000);
    return true;
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null, hideTimer = null;
  function toast(msg, kind, ms) {
    var box = $('#toast'), text = $('#toastText');
    if (!box || !text) return;
    text.textContent = msg;
    box.classList.remove('toast--error', 'toast--ok', 'toast--info');
    if (kind) box.classList.add('toast--' + kind);
    var icon = box.querySelector('.toast__icon');
    if (icon) icon.textContent = kind === 'ok' ? '✓' : '!';
    box.hidden = false;
    void box.offsetWidth;
    box.classList.add('is-on');
    clearTimeout(toastTimer); clearTimeout(hideTimer);
    toastTimer = setTimeout(hideToast, ms || 4800);
  }
  function hideToast() {
    var box = $('#toast');
    if (!box) return;
    box.classList.remove('is-on');
    hideTimer = setTimeout(function () { box.hidden = true; }, 320);
  }

  /* ---------------- small helpers ---------------- */
  function setError(el, msg) {
    if (!el) return;
    if (!msg) { el.hidden = true; el.textContent = ''; return; }
    el.textContent = msg;
    el.hidden = false;
  }

  function lock(button, on, label) {
    if (!button) return;
    if (on) {
      if (!button.dataset.label) button.dataset.label = button.textContent;
      button.disabled = true;
      button.textContent = label || T('loading');
    } else {
      button.disabled = false;
      if (button.dataset.label) button.textContent = button.dataset.label;
    }
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ---------------- device / complaint ---------------- */
  function nativeDevice() {
    try {
      if (global.AndroidBridge && global.AndroidBridge.deviceInfo) {
        return JSON.parse(global.AndroidBridge.deviceInfo() || '{}') || {};
      }
    } catch (e) {}
    return {};
  }

  function deviceInfo() {
    var ua = navigator.userAgent || '';
    var native = nativeDevice();
    var m = ua.match(/Android[^;)]*;\s*([^;)]+?)(?:\s+Build|\))/i);
    var model = native.model || (m ? m[1].trim() : '');
    var av = ua.match(/Android\s+([0-9.]+)/i);
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    return {
      device: model || navigator.platform || T('device_unknown'),
      android: native.android || (av ? av[1] : ''),
      browser: ua,
      screen: (window.screen ? window.screen.width + 'x' + window.screen.height : '?') +
              ' @' + (window.devicePixelRatio || 1) + 'x',
      lang: state.lang + ' / ' + (navigator.language || '—'),
      tz: tz || '—',
      online: navigator.onLine ? T('status_online') : T('status_offline'),
      view: state.screen,
      time: new Date().toISOString()
    };
  }

  function screenLabel(name) {
    var key = 'screen_' + name;
    var s = I18N.t(state.lang, key);
    return s === key ? name : s;
  }

  function complaintText(extraLines) {
    var d = deviceInfo();
    var lines = [
      T('complaint_intro'),
      T('complaint_desc'),
      '',
      '',
      '----',
      T('complaint_version') + ': ' + APP_VERSION,
      T('complaint_device') + ': ' + d.device,
      T('complaint_android') + ': ' + (d.android || '—'),
      T('complaint_screen') + ': ' + d.screen,
      T('complaint_lang') + ': ' + d.lang + ' (' + d.tz + ')',
      T('complaint_status') + ': ' + d.online,
      T('complaint_current_screen') + ': ' + screenLabel(d.view),
      T('complaint_time') + ': ' + d.time
    ];
    (extraLines || []).forEach(function (l) { lines.push(l); });
    return lines.join('\n');
  }

  /* the report always goes to the company inbox, never to a chat app */
  function complaintMailto() {
    var d = deviceInfo();
    var subject = 'APEX ' + APP_VERSION + ' · ' + d.device + ' · Android ' + (d.android || '—');
    return 'mailto:' + REPORT_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(complaintText([]));
  }

  function openComplaint() {
    var url = complaintMailto();
    /* test seam: lets a browser harness capture the composed mail instead of leaving the page */
    if (typeof global.OMH_REPORT_OPEN === 'function') {
      try { global.OMH_REPORT_OPEN(url); return url; } catch (e) {}
    }
    var opened = false;
    try {
      if (global.AndroidBridge && global.AndroidBridge.openMailto) opened = global.AndroidBridge.openMailto(url);
    } catch (e2) {}
    if (!opened) { try { global.location.href = url; } catch (e3) {} }
    return url;
  }

  /* ---------------- settings ---------------- */
  function skipIntroOn() {
    try { return localStorage.getItem('omh.skipIntro') === '1'; } catch (e) { return false; }
  }
  function setSkipIntro(on) {
    try { localStorage.setItem('omh.skipIntro', on ? '1' : '0'); } catch (e) {}
    /* the same class the head script sets on a cold start, kept in step */
    try { document.documentElement.classList.toggle('skip-intro', !!on); } catch (e) {}
    var sw = $('#settingsSkipIntro');
    if (sw) sw.setAttribute('aria-checked', on ? 'true' : 'false');
  }

  /* If the painted ground ever kills the WebView's renderer, the native side
     reopens the app with #safeground and the ground goes flat. Opening with no
     streaks beats not opening at all. */
  if (global.location && global.location.hash === '#safeground') {
    document.documentElement.classList.add('safe-ground');
  }

  /* ---------------- diagnostics (0.3.29) ----------------
     The app was closing after the intro and leaving nothing to read. Every run
     now writes a breadcrumb, the Java side keeps any crash, and the next launch
     puts both on screen instead of swallowing them. */
  var DIAG_SKIP_INTRO = false;  /* the intro is back: its crash is fixed */
  var DIAG_KEY = 'omh.note';

  function diagNote(text) {
    try { localStorage.setItem(DIAG_KEY, text); } catch (e) {}
    try { if (global.AndroidBridge && global.AndroidBridge.note) global.AndroidBridge.note(text); } catch (e) {}
  }

  function diagStrip(text) {
    if (!text || !document.body) return;
    var bar = document.createElement('div');
    bar.id = 'diagStrip';
    bar.textContent = text;
    bar.title = 'دوس تقفل';
    bar.onclick = function () { try { bar.parentNode.removeChild(bar); } catch (e) {} };
    document.body.appendChild(bar);
  }

  function diagCheckPrevious() {
    var prev = '';
    try { prev = localStorage.getItem(DIAG_KEY) || ''; } catch (e) {}
    var native = '';
    try { if (global.AndroidBridge && global.AndroidBridge.lastCrash) native = global.AndroidBridge.lastCrash() || ''; } catch (e) {}
    /* a Google sign-in that stopped mid-way left its stage code behind: show
       it once, then clear it, so the screen names the reason */
    var google = '';
    try {
      if (global.AndroidBridge && global.AndroidBridge.lastGoogleDiagnostic) {
        google = String(global.AndroidBridge.lastGoogleDiagnostic() || '');
        if (!/^[A-Z0-9_\/]{1,125}$/.test(google) || /_OK$/.test(google)) google = '';
      }
    } catch (e) { google = ''; }
    /* nothing to say on a healthy run: the breadcrumb records silently */
    var unfinished = !!prev && prev !== 'ready';
    if (!unfinished && !native && !google) return;
    diagStrip('التشخيص: ' + (prev || '—') + (native ? ' | ' + native : '') + (google ? ' | google=' + google : ''));
    if (google) { try { global.AndroidBridge.clearGoogleDiagnostic(); } catch (e) {} }
  }

  /* the first screen is on glass: from here on a run counts as complete */
  function diagReady() {
    var go = function () { diagNote('ready'); };
    if (global.requestAnimationFrame) { global.requestAnimationFrame(function () { global.requestAnimationFrame(go); }); }
    else setTimeout(go, 60);
  }

  try {
    global.addEventListener('error', function (e) {
      diagNote('js-error: ' + ((e && e.message) || '') + ' @' + ((e && e.lineno) || 0));
    });
    global.addEventListener('unhandledrejection', function (e) {
      diagNote('js-reject: ' + ((e && e.reason && (e.reason.message || e.reason)) || ''));
    });
  } catch (e) {}

  /* ---------------- intro ---------------- */
  var soundMuted = true;

  function introEls() {
    return { screen: $('#screen-intro'), video: $('#introVideo') };
  }

  function landAfterIntro() {
    if (!state.langChosen) { openLang('auth'); return; }
    if (state.user) { renderHome(); show('home'); }
    else { show('auth'); }
    diagReady();
    /* quiet: the app is already usable, the check never blocks anything */
    if (global.OMHUpdate) global.OMHUpdate.maybeCheck();
    /* once per install: the update-ready notice needs this */
    try { if (global.AndroidBridge && global.AndroidBridge.askNotifications) global.AndroidBridge.askNotifications(); } catch (e) {}
  }

  /* ---------------- the app must never sit on a blank page ----------------
     Two structural guarantees, no polling:
       - show() always ends with a screen on top, even for a name it does not
         know, so nothing later can leave the page empty;
       - boot always lands, and a boot that fails lands on the sign-in screen
         instead of leaving nothing behind. */
  function landSafely() {
    var el = document.querySelector('.screen.is-active');
    if (el && el.offsetHeight > 40) return;
    if (state.booted && state.introDone) landAfterIntro();
    else show('auth');
  }

  function finishIntro() {
    if (state.introDone) return;
    state.introDone = true;
    clearTimeout(state.introTimer);
    clearTimeout(state.stuckTimer);
    clearTimeout(state.giveUpTimer);
    var e = introEls();
    try { e.video.pause(); } catch (err) {}
    /* Take the player off the page and let the decoder go. With its source
       stripped the element draws an empty frame with a play glyph on some
       phones, which is the triangle he saw between the intro and the next
       screen; hidden, it cannot draw anything at all. */
    try { e.video.style.display = 'none'; } catch (err) {}
    try { e.video.removeAttribute('src'); e.video.load(); } catch (err) {}
    /* boot may still be reading storage: it lands the user when it is done */
    if (!state.booted) return;
    landAfterIntro();
  }

  /* the mark's entrance, then how long it holds when the video is skipped */
  var INTRO_ENTRANCE_MS = 900;
  var LOGO_INTRO_MS = 5000;

  function showLogoIntro() {
    var e = introEls();
    show('intro');
    if (e.screen) e.screen.classList.add('is-logo');
    try { e.video.style.display = 'none'; } catch (err) {}
    var cover = $('#introCover');
    if (cover) cover.style.display = 'none';
    /* The mark's one move is started by the shell on the frame it drops its
       curtain (index.html defines OMHIntroReveal for exactly that). Starting it
       here ran it behind the curtain: over before he could see it, which is the
       still logo he described. Only a page with no shell starts it here. */
    if (!global.OMHIntroReveal) {
      var lk = $('#introLockup');
      if (lk) {
        lk.style.transform = '';
        lk.classList.add('is-revealing');
      }
    }
    /* the shell's black curtain waits for the intro to have a picture; the mark
       is the picture, so it lifts now rather than on the fallback timer */
    try {
      var lift = function () {
        try { if (global.AndroidBridge && global.AndroidBridge.introReady) global.AndroidBridge.introReady(); } catch (err) {}
      };
      if (global.requestAnimationFrame) global.requestAnimationFrame(function () { global.requestAnimationFrame(lift); });
      else setTimeout(lift, 40);
    } catch (err) {}
    clearTimeout(state.introTimer);
    /* the mark is painted from the very first frame, before this runs, so the
       hold is counted from the page's own start and not from here: the mark is
       on screen for LOGO_INTRO_MS in total, boot time included */
    var elapsed = 0;
    try { if (global.performance && global.performance.now) elapsed = global.performance.now(); } catch (err) {}
    state.introTimer = setTimeout(finishIntro, Math.max(200, INTRO_ENTRANCE_MS + LOGO_INTRO_MS - elapsed));
    /* one tap goes straight in */
    if (e.screen) e.screen.addEventListener('click', function () { finishIntro(); }, { once: true });
  }

  function startIntro() {
    if (DIAG_SKIP_INTRO) { diagNote('intro-skipped'); finishIntro(); return; }
    if (skipIntroOn()) { showLogoIntro(); return; }
    var e = introEls();
    if (!e.video) return finishIntro();
    show('intro');

    var v = e.video;
    soundMuted = true;
    /* hide the player on the very event that ends it, before anything else
       runs: an ended media element paints its own replay glyph for a frame on
       some phones, which is the play triangle that flashed before the sign-in */
    v.addEventListener('ended', function () {
      try { v.style.visibility = 'hidden'; } catch (err) {}
    }, { once: true });
    v.addEventListener('ended', finishIntro, { once: true });
    v.addEventListener('error', finishIntro, { once: true });

    /* The video stays invisible until it really has a frame. A media element
       with no frame yet can paint its own placeholder, and that placeholder is
       the grey frame that used to flash before the intro. */
    var live = false;
    function liveNow() {
      if (live || state.introDone) return;
      live = true;
      clearTimeout(state.stuckTimer);
      clearTimeout(state.giveUpTimer);
      var screen = introEls().screen;
      if (screen) screen.classList.add('is-live');
      /* the shell lifts its black cover on this signal, not before */
      try { if (global.AndroidBridge && global.AndroidBridge.introReady) global.AndroidBridge.introReady(); }
      catch (err) {}
    }
    v.addEventListener('playing', liveNow);
    v.addEventListener('timeupdate', function () { if (v.currentTime > 0) liveNow(); });
    v.addEventListener('loadeddata', function () { if (v.readyState >= 2 && !v.paused) liveNow(); });

    var fellBack = false;

    function started() {
      clearTimeout(state.introTimer);
      state.introTimer = setTimeout(function () {
        if (!v.ended && !state.introDone) finishIntro();
      }, INTRO_MAX_MS);
      setTimeout(function () {
        if (state.introDone || fellBack) return;
        if (v.paused && !v.ended) goMuted();
      }, 700);
    }

    function giveUp() {
      setTimeout(function () {
        if (!state.introDone && v.paused) finishIntro();
      }, 2200);
    }

    function goMuted() {
      if (fellBack || state.introDone) return;
      fellBack = true;
      try { v.muted = true; } catch (err) {}
      soundMuted = true;
      var p2;
      try { p2 = v.play(); } catch (err) { p2 = null; }
      if (p2 && typeof p2.then === 'function') p2.then(started, giveUp);
      else started();
    }

    /* Try with sound first. Inside the Android app this is allowed, so the
       intro starts loud. A browser that blocks unmuted autoplay rejects the
       promise and we fall back to a muted start, which every browser allows. */
    try { v.muted = false; v.volume = 1; } catch (err) {}
    var p;
    try { p = v.play(); } catch (err) { p = null; }
    if (p && typeof p.then === 'function') {
      p.then(function () { soundMuted = false; started(); }, goMuted);
    } else {
      started();
    }

    /* Last resort: the media pipeline can stall without ever firing an error.
       Reload once, and if there is still no frame, leave the intro rather than
       leave the user on a black screen with only the version line. */
    clearTimeout(state.stuckTimer);
    clearTimeout(state.giveUpTimer);
    state.stuckTimer = setTimeout(function () {
      if (state.introDone || live) return;
      try { v.load(); } catch (err) {}
      var again = null;
      try { again = v.play(); } catch (err) { again = null; }
      if (again && again.catch) again.catch(function () {});
      state.giveUpTimer = setTimeout(function () {
        if (!state.introDone && !live) finishIntro();
      }, 1400);
    }, 1600);
  }

  function wireIntro() {
    var e = introEls();
    if (!e.screen) return;

    e.screen.addEventListener('click', function () {
      if (state.introDone) return;
      /* the first tap is the only chance to get sound: unmute, never skip */
      if (soundMuted) {
        soundMuted = false;
        var v = e.video;
        try { v.muted = false; v.volume = 1; } catch (err) {}
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
        return;
      }
      finishIntro();
    });

    document.addEventListener('keydown', function (ev) {
      if (state.introDone) return;
      if (ev.key === 'Escape' || ev.key === 'Enter' || ev.key === ' ') finishIntro();
    });
  }

  /* ---------------- auth UI ---------------- */
  function setTab(which) {
    var login = which !== 'signup';
    $('#tabLogin').classList.toggle('is-active', login);
    $('#tabSignup').classList.toggle('is-active', !login);
    $('#tabLogin').setAttribute('aria-selected', login ? 'true' : 'false');
    $('#tabSignup').setAttribute('aria-selected', login ? 'false' : 'true');
    $('#formLogin').hidden = !login;
    $('#formSignup').hidden = login;
    /* the consent checkbox belongs to the signup form; the login tab carries
       the passive "by continuing you agree" line under the Google button */
    var row = $('#acceptRow'); if (row) row.hidden = login;
    var passive = $('#googlePassive'); if (passive) passive.hidden = !login;
    /* switching tabs abandons a half-finished Google profile step */
    var gf = $('#googleFinish'); if (gf) gf.hidden = true;
    var tb = document.querySelector('.tabs'); if (tb) tb.hidden = false;
    var so = document.querySelector('.social'); if (so) so.hidden = false;
    var orEl = document.querySelector('.or'); if (orEl) orEl.hidden = false;
    setError($('#loginError'), '');
    setError($('#signupError'), '');
    /* "that account already exists" belongs to the signup side only: leaving
       the tab clears it, it does not follow him to the login form */
    setError($('#googleLoginError'), '');
    paintAcceptance();
  }

  /* the two characters in assets/models: same framing, one per gender */
  function modelFor(verified) {
    var f = state.gender === 'f';
    if (verified) return f ? 'assets/models/female-verified.png' : 'assets/models/male-verified.png';
    return f ? 'assets/models/female-waiting.png' : 'assets/models/male-waiting.png';
  }

  /* ---------------- acceptance gate (terms + privacy) ----------------
     Nothing about the account can start until the box is ticked: both the
     signup button and the Google button are dimmed and inert, with no error
     and no toast. The gate lives on the signup form only. */
  function accepted() {
    var box = $('#acceptLegal');
    return !!(box && box.checked);
  }
  /* The checkbox gates the email signup form. Google stays active on the login
     tab: continuing is the agreement, and a first-time Google account is not
     created until the completion screen's own consent is ticked. */
  function gateOpen() { return accepted(); }

  /* a locked button is not a dead tap: it says why and points at the box */
  function nudgeConsent() {
    toast(T('err_consent_first'), 'info', 2200);
    var box = $('#acceptLegal');
    if (!box) return;
    box.classList.remove('is-attention');
    void box.offsetWidth;
    box.classList.add('is-attention');
    try { box.focus({ preventScroll: false }); } catch (e) {}
    setTimeout(function () { box.classList.remove('is-attention'); }, 1400);
  }
  function paintAcceptance() {
    var ok = gateOpen();
    var g = $('#googleGender'), gBox = $('#acceptLegalG');
    var goBtn = $('#googleFinishBtn');
    if (goBtn) {
      var ready = !!(gBox && gBox.checked) && !!(g && selectedGender(g));
      goBtn.classList.toggle('is-locked', !ready);
      goBtn.setAttribute('aria-disabled', ready ? 'false' : 'true');
    }
    var sub = $('#signupSubmit');
    if (sub) {
      sub.classList.toggle('is-locked', !ok);
      sub.setAttribute('aria-disabled', ok ? 'false' : 'true');
    }
    var goog = $('#btnGoogleLogin');
    if (goog) { goog.classList.remove('is-locked'); goog.setAttribute('aria-disabled', 'false'); }
  }

  /* the Google account waiting for its profile (name + gender) */
  var pendingGoogle = null;

  function selectedGenderSet(host, value) {
    if (!host) return;
    [].forEach.call(host.querySelectorAll('.seg__btn'), function (b) {
      b.classList.toggle('is-on', b.dataset.gender === value);
      b.setAttribute('aria-checked', b.dataset.gender === value ? 'true' : 'false');
    });
  }

  function wireGoogleFinish() {
    var host = $('#googleGender');
    if (host) {
      host.addEventListener('click', function (ev) {
        var b = ev.target.closest('.seg__btn');
        if (!b) return;
        selectedGenderSet(host, b.dataset.gender);
        setError($('#googleFinishError'), '');
        paintAcceptance();
      });
    }
    var go = $('#googleFinishBtn');
    if (!go) return;
    go.addEventListener('click', async function () {
      if (busy || !pendingGoogle) return;
      var nameEl = $('#googleName'), errEl = $('#googleFinishError');
      var name = (nameEl && nameEl.value || '').trim();
      var gender = selectedGender(host);
      var gBox = $('#acceptLegalG');
      if (!gBox || !gBox.checked) return;
      if (name.length < 2) return setError(errEl, TG('err_name_short'));
      if (!gender) return setError(errEl, T('err_gender_required'));
      busy = true; lock(go, true, T('loading_signup'));
      try {
        var user = await authenticatedProfile(pendingGoogle, null, name, gender, true);
        pendingGoogle = null;
        $('#googleFinish').hidden = true;
        $('.tabs').hidden = false;
        $('.social').hidden = false;
        var orEl = document.querySelector('.or'); if (orEl) orEl.hidden = false;
        var passive1 = $('#googlePassive'); if (passive1) passive1.hidden = false;
        await startSession(user);
        /* the weekly time chosen during sign-up goes to the shell once there is an account */
        try { if (global.OMHReminder && global.OMHReminder.pushToShell) global.OMHReminder.pushToShell(); } catch (e) {}
        toast(TG('toast_welcome', { name: user.name }), 'ok');
      } catch (e) {
        setError(errEl, T(authErrorKey(e, 'create')));
      } finally {
        busy = false; lock(go, false);
      }
    });
  }

  /* The initial in the disc: painted, not laid out.
     Two things go wrong with a text element here. Its box is the glyph's
     advance width and its line box, and on the home disc the gold is a
     background clipped to that box, so ink that falls outside it - the tail of
     ع ج ح ي - is not painted at all and reads as a hard cut edge. And a
     box-centred letter is not an ink-centred one: Arabic sits between the
     baseline and below it, so centring the line box leaves the shape high.
     So the letter is drawn into a canvas the size of the disc and placed by the
     ink box measured from the same font at the same size. The painted pixels
     are what gets centred, which is also what the eye sees. */
  function inkBox(ch, font) {
    try {
      var px = parseFloat(/([0-9.]+)px/.exec(font) ? /([0-9.]+)px/.exec(font)[1] : '40') || 40;
      var s = document.createElement('canvas');
      s.width = Math.ceil(px * 4); s.height = Math.ceil(px * 4);
      var g = s.getContext('2d');
      g.font = font; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = '#fff';
      var bx = Math.round(s.width / 2), by = Math.round(s.height * 0.72);
      g.fillText(ch, bx, by);
      var d = g.getImageData(0, 0, s.width, s.height).data;
      var minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
      for (var y = 0; y < s.height; y++) {
        var row = y * s.width * 4;
        for (var x = 0; x < s.width; x++) {
          if (d[row + x * 4 + 3] > 10) {
            if (x < minX) minX = x; if (x > maxX) maxX = x;
            if (y < minY) minY = y; if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < minX || maxY < minY) return null;
      return {x0: minX - bx, x1: maxX - bx, y0: minY - by, y1: maxY - by};
    } catch (e) { return null; }
  }

  function paintInitial(el, ch, fontPx, discPx, solid) {
    if (!el || !ch) return false;
    var w = el.clientWidth || discPx, h = el.clientHeight || discPx;
    var dpr = Math.min(3, window.devicePixelRatio || 1);
    var font = '700 ' + Math.round(fontPx * dpr) + 'px "APEX Initial"';
    var box = inkBox(ch, font);
    if (!box) return false;
    var cv = document.createElement('canvas');
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cv.className = 'home__avatar__ltr';
    cv.setAttribute('aria-hidden', 'true');
    var g = cv.getContext('2d');
    g.font = font; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    var cx = cv.width / 2, cy = cv.height / 2;
    var x = cx - (box.x0 + box.x1) / 2;
    var y = cy - (box.y0 + box.y1) / 2;
    if (solid) {
      g.fillStyle = solid;
    } else {
      var grad = g.createLinearGradient(0, cy + box.y0, 0, cy + box.y1);
      grad.addColorStop(0, '#f9ecc2'); grad.addColorStop(0.52, '#dcb85f'); grad.addColorStop(1, '#a8842f');
      g.fillStyle = grad;
    }
    g.fillText(ch, x, y);
    el.textContent = '';
    el.appendChild(cv);
    return true;
  }

  /* the font has to be in memory before the glyph can be measured, or the
     measurement is of the fallback and the letter lands somewhere else */
  function paintInitialReady(el, ch, fontPx, discPx, solid) {
    if (!el || !ch) return;
    var run = function () { paintInitial(el, ch, fontPx, discPx, solid); };
    try {
      if (document.fonts && document.fonts.load) {
        document.fonts.load('700 ' + fontPx + 'px "APEX Initial"').then(run, run);
        return;
      }
    } catch (e) {}
    run();
  }

  function renderHome() {
    var u = state.user;
    var name = u ? (u.name || '') : '';
    var hi = $('#homeHi');
    if (hi) hi.textContent = TG('home_hi');
    var nameEl = $('#homeName');
    if (nameEl) nameEl.textContent = name || '—';
    var av = $('#homeAvatar');
    if (av) {
      av.textContent = '';
      if (u && u.avatar) {
        var pic = document.createElement('img');
        pic.className = 'home__avatar__img';
        pic.setAttribute('src', u.avatar);
        pic.setAttribute('alt', '');
        av.appendChild(pic);
      } else {
        /* the initial is painted into the disc, centred by its own ink */
        var letter = (String(name).trim().charAt(0) || 'O').toUpperCase();
        paintInitialReady(av, letter, 42, 92);
      }
    }
    var cover = $('#homeCoverImg');
    if (cover) {
      /* a wide default cover made for this band stands in until he sets his own:
         the whole logo shows, nothing is cropped off the top or the bottom */
      var csrc = (u && u.cover) ? u.cover : 'assets/cover-default.jpg';
      if (cover.getAttribute('src') !== csrc) cover.setAttribute('src', csrc);
      /* the default artwork gets a shorter fade so the whole logo reads; a
         picture he chose himself keeps the fade the design has today */
      var band = cover.parentNode;
      if (band) band.classList.toggle('is-default', !(u && u.cover));
    }
    var mail = $('#heroMail');
    if (mail) mail.textContent = u ? (u.email || '—') : '—';

    var ok = !!state.verified;
    var text = $('#heroText');
    if (text) { text.classList.toggle('st-ok', ok); text.classList.toggle('st-wait', !ok); }
    var eb = $('#heroEyebrow');
    if (eb) eb.textContent = T('hero_eyebrow');
    var title = $('#heroTitle');
    if (title) title.textContent = ok ? T('hero_ok') : TG('hero_wait');

    var img = modelFor(ok);
    var photo = $('#heroPhotoImg');
    if (photo && photo.getAttribute('src') !== img) photo.setAttribute('src', img);
    var blur = $('#heroBlurImg');
    if (blur && blur.getAttribute('src') !== img) blur.setAttribute('src', img);

    var card = $('#heroCard');
    if (card) {
      card.classList.toggle('is-ok', ok);
      card.setAttribute('aria-label', (ok ? T('hero_ok') : TG('hero_wait')) + (u && u.email ? ' — ' + u.email : ''));
    }
    var foot = $('#homeFoot');
    if (foot) foot.textContent = 'APEX · ' + APP_VERSION;
  }

  async function startSession(user) {
    await OMHData.setSession({ userId: user.id });
    state.user = user;
    state.verified = !!user.emailVerified;
    state.gender = user.gender === 'f' ? 'f' : 'm';
    applyStrings();
    pushReminder();
    if (user.lang && user.lang !== state.lang && I18N.has(user.lang)) {
      await setLang(user.lang, { silent: true });
    } else if (!user.lang) {
      try { await OMHData.setUserLang(user.id, state.lang); } catch (e) {}
    }
    renderHome();
    show('home');
    if (global.OMHUpdate) global.OMHUpdate.maybeCheck();
  }

  async function authenticatedProfile(account, legacy, name, gender, google) {
    return OMHData.getFirebaseProfile({ uid: account.uid, email: account.email,
      legacyId: legacy ? legacy.id : '', name: name, lang: state.lang,
      gender: gender || '', google: !!google,
      verified: !!(account && account.verified) });
  }

  function authErrorKey(err, action) {
    var code = err && err.code;
    if (code === 'AUTH_NETWORK' || (global.navigator && global.navigator.onLine === false)) return 'cloud_network';
    if (code === 'TOO_MANY_ATTEMPTS_TRY_LATER') return 'cloud_rate';
    if (action === 'reset') return 'cloud_reset_failed';
    if (code === 'EMAIL_EXISTS' && action === 'create') return 'err_email_taken_short';
    if (code === 'EMAIL_EXISTS' || OMHFirebase.isCredentialError(err) || code === 'USER_DISABLED') return 'cloud_login_invalid';
    return action === 'create' ? 'err_signup_failed' : 'err_login_failed';
  }

  async function matchingLegacy(email, password) {
    var legacy = await OMHData.findLegacyByEmail(email);
    if (!legacy || !(await OMHAuth.verifyPassword(password, legacy.password))) return null;
    return legacy;
  }

  /* Nothing about Google sign-in is shown on screen any more: the last stage code is
     kept here and only surfaces through a long press on the logo. */
  function refreshGoogleDiagnostics() {
    var bridge = global.AndroidBridge;
    var code = '';
    try { if (bridge && typeof bridge.lastGoogleDiagnostic === 'function') code = String(bridge.lastGoogleDiagnostic() || ''); }
    catch (e) { code = 'BRIDGE_UNAVAILABLE'; }
    if (!/^[A-Z0-9_/]{1,125}$/.test(code) || /_OK$/.test(code)) code = '';
    state.googleDiag = code;
  }

  function showGoogleDiagnostic() {
    var line = 'APEX ' + APP_VERSION + ' | Android Google sign-in | ' + (state.googleDiag || '—');
    toast(line, 'info', 7000);
  }

  /* hidden diagnostics: a long press on the logo */
  function wireLogoDiagnostics() {
    var logo = $('#authLogo');
    if (!logo) return;
    var timer = null;
    function start() { clearTimeout(timer); timer = setTimeout(showGoogleDiagnostic, 800); }
    function stop() { clearTimeout(timer); }
    logo.addEventListener('pointerdown', start);
    logo.addEventListener('pointerup', stop);
    logo.addEventListener('pointerleave', stop);
    logo.addEventListener('pointercancel', stop);
    logo.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
  }

  function wireAuth() {
    wireLogoDiagnostics();
    $('#tabLogin').addEventListener('click', function () { setTab('login'); });
    $('#tabSignup').addEventListener('click', function () { setTab('signup'); });

    $$('[data-eye]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var input = document.getElementById(btn.dataset.eye);
        if (!input) return;
        var on = input.type === 'password';
        input.type = on ? 'text' : 'password';
        btn.classList.toggle('is-on', on);
        btn.setAttribute('aria-label', T(on ? 'hide_password' : 'show_password'));
      });
    });

    /* login */
    $('#formLogin').addEventListener('submit', async function (ev) {
      ev.preventDefault();
      if (busy) return;
      var email = $('#loginEmail').value.trim();
      var pass = $('#loginPassword').value;
      var errEl = $('#loginError'), btn = $('#loginSubmit');
      setError(errEl, '');

      if (!EMAIL_RE.test(email)) return setError(errEl, T('err_email_invalid'));
      if (!pass) return setError(errEl, T('err_password_required'));

      busy = true; lock(btn, true, T('loading_login'));
      try {
        var legacy = await matchingLegacy(email, pass);
        var account;
        try { account = await OMHFirebase.signIn(email, pass); }
        catch (err) {
          // An existing cloud account is never replaced; Firebase rejects duplicate sign-ups.
          if (!legacy || !OMHFirebase.isCredentialError(err)) throw err;
          account = await OMHFirebase.create(email, pass);
        }
        state.pw = pass;
        var user = await authenticatedProfile(account, legacy);
        await startSession(user);
        /* the weekly time chosen during sign-up goes to the shell once there is an account */
        try { if (global.OMHReminder && global.OMHReminder.pushToShell) global.OMHReminder.pushToShell(); } catch (e) {}
        $('#loginPassword').value = '';
        toast(TG('toast_welcome', { name: user.name }), 'ok');
      } catch (e) {
        setError(errEl, T(authErrorKey(e, 'login')));
      } finally {
        busy = false; lock(btn, false);
      }
    });

    /* signup */
    $('#formSignup').addEventListener('submit', async function (ev) {
      ev.preventDefault();
      if (busy) return;
      if (!gateOpen()) { nudgeConsent(); return; }   /* the gate: say why, point at the box */
      var name = $('#signupName').value.trim();
      var email = $('#signupEmail').value.trim();
      var pass = $('#signupPassword').value;
      var pass2 = $('#signupPassword2').value;
      var errEl = $('#signupError'), btn = $('#signupSubmit');
      setError(errEl, '');

      var gender = selectedGender($('#signupGender'));
      if (name.length < 2) return setError(errEl, TG('err_name_short'));
      if (!EMAIL_RE.test(email)) return setError(errEl, T('err_email_invalid'));
      if (pass.length < 8) return setError(errEl, T('err_password_short'));
      if (pass !== pass2) return setError(errEl, T('err_password_mismatch'));
      if (!gender) return setError(errEl, T('err_gender_required'));

      busy = true; lock(btn, true, T('loading_signup'));
      try {
        var legacy = await matchingLegacy(email, pass);
        var account = await OMHFirebase.create(email, pass);
        state.pw = pass;
        var user = await authenticatedProfile(account, legacy, name, gender);
        await startSession(user);
        /* the weekly time chosen during sign-up goes to the shell once there is an account */
        try { if (global.OMHReminder && global.OMHReminder.pushToShell) global.OMHReminder.pushToShell(); } catch (e) {}
        $('#formSignup').reset();
        toast(T('toast_account_created', { name: user.name }), 'ok');
        /* the account is live either way: verification is a warning, not a gate */
        if (!state.verified) {
          state.resendAt = 0;
          renderVerify();
          show('verify');
          sendFirstVerify(pass);
        }
      } catch (e) {
        setError(errEl, T(authErrorKey(e, 'create')));
      } finally {
        busy = false; lock(btn, false);
      }
    });

    refreshGoogleDiagnostics();
    $('#btnGoogleLogin').addEventListener('click', async function () {
      if (busy) return;
      /* no checkbox here: continuing is the agreement, and a first-time
         account still has to pass the completion screen */
      var btn = this, label = $('#googleLoginLabel'), error = $('#googleLoginError');
      setError(error, '');
      busy = true;
      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');
      label.textContent = T('loading_login');
      try {
        var account = await OMHFirebase.google();
        /* A first-time Google sign-in is account creation: name, gender and the
           consent gate first, exactly like the email form. */
        var known = null;
        try { known = await OMHData.findUserByEmail(account.email); } catch (e2) {}
        /* signing up with an account that already exists is not a sign-in */
        var onSignupTab = !!($('#tabSignup') && $('#tabSignup').classList.contains('is-active'));
        if (onSignupTab && known) {
          setError(error, T('err_account_exists'));
          return;
        }
        if (!known) {
          pendingGoogle = account;
          var gi = $('#googleName');
          if (gi) gi.value = account.name || '';
          selectedGenderSet($('#googleGender'), '');
          setError($('#googleFinishError'), '');
          $('#googleFinish').hidden = false;
          $('#formLogin').hidden = true;
          $('#formSignup').hidden = true;
          $('.tabs').hidden = true;
          $('.social').hidden = true;
          var orEl = document.querySelector('.or'); if (orEl) orEl.hidden = true;
          var passive0 = $('#googlePassive'); if (passive0) passive0.hidden = true;
          setError(error, '');
          busy = false; btn.disabled = false; btn.removeAttribute('aria-busy');
          label.textContent = T('social_aria', {provider:'Google'});
          return;
        }
        // Use the verified Firebase UID, never a same-email match with an old local profile.
        var user = await authenticatedProfile(account, null, account.name, '', true);
        await startSession(user);
        /* the weekly time chosen during sign-up goes to the shell once there is an account */
        try { if (global.OMHReminder && global.OMHReminder.pushToShell) global.OMHReminder.pushToShell(); } catch (e) {}
        toast(TG('toast_welcome', { name: user.name }), 'ok');
      } catch (e) {
        if (e.code !== 'GOOGLE_CANCELLED') {
          /* name the real reason, not just "try again": the shell sends the
             stage it stopped at, and that is what tells us what to fix */
          var why = T(e.code === 'AUTH_NETWORK' ? 'cloud_network' : 'google_signin_error');
          if (e.detail) why += ' (' + e.detail + ')';
          setError(error, why);
        }
      } finally {
        busy = false;
        btn.disabled = false;
        btn.removeAttribute('aria-busy');
        refreshGoogleDiagnostics();
        label.textContent = T('social_aria', { provider: 'Google' });
      }
    });

    $('#authLangBtn').addEventListener('click', function () { openLang('auth'); });
    $('#homeLangBtn').addEventListener('click', function () { openLang('home'); });
    $('#langBack').addEventListener('click', function () {
      show(langReturnScreen());
    });
  }

  /* Reset happens in Firebase's email action handler, never by editing a local hash. */
  function wireForgot() {
    $('#forgotLink').addEventListener('click', function () {
      setError($('#forgotError'), '');
      $('#forgotSent').hidden = true;
      $('#forgotEmail').value = $('#loginEmail').value.trim();
      show('forgot');
    });
    $('#forgotBack').addEventListener('click', function () { show('auth'); setTab('login'); });
    $('#forgotEmail').addEventListener('input', function () {
      $('#forgotSent').hidden = true;
      setError($('#forgotError'), '');
    });
    $('#formForgotEmail').addEventListener('submit', async function (ev) {
      ev.preventDefault();
      if (busy) return;
      var email = $('#forgotEmail').value.trim();
      var errEl = $('#forgotError'), btn = $('#forgotSubmit');
      setError(errEl, '');
      $('#forgotSent').hidden = true;
      if (!EMAIL_RE.test(email)) return setError(errEl, T('err_email_invalid'));
      busy = true; lock(btn, true, T('cloud_sending'));
      try {
        await OMHFirebase.requestReset(email, state.lang);
        $('#forgotSent').hidden = false;
      } catch (e) {
        setError(errEl, T(authErrorKey(e, 'reset')));
      } finally {
        busy = false; lock(btn, false);
      }
    });
  }

  /* ---------------- home ---------------- */
  function wireHome() {
    $('#btnLogout').addEventListener('click', async function () {
      await OMHData.clearSession();
      OMHFirebase.clearGoogleSession();
      state.user = null;
      state.pw = '';
      state.verified = false;
      state.resendAt = 0;
      clearSignedInUi();
      $('#loginPassword').value = '';
      setError($('#loginError'), '');
      setTab('login');
      show('auth');
      toast(T('toast_logged_out'), 'info', 3000);
    });

    $('#btnComplaint').addEventListener('click', function () {
      openComplaint();
    });

    /* the profile picture is a door everywhere it appears, now and later:
       anything carrying .home__avatar, .who__avatar, .avatarpick or
       data-profile-link opens the profile page */
    document.addEventListener('click', function (ev) {
      var el = ev.target && ev.target.closest ? ev.target.closest('.home__avatar,.who__avatar,.avatarpick,[data-profile-link]') : null;
      if (!el || !state.user) return;
      openProfile();
    });

    var btnProfile = $('#btnProfile');
    if (btnProfile) btnProfile.addEventListener('click', function () { openProfile(); });

    /* the hero card is the account state: it opens the activation screen while
       the address is unconfirmed, and the profile once it is confirmed */
    var hero = $('#heroCard');
    if (hero) hero.addEventListener('click', function () {
      if (!state.user) { show('auth'); return; }
      if (!state.verified) openVerify(); else openProfile();
    });

    /* hidden diagnostics: 5 taps on the version line shows the error screen */
    var taps = 0, tapTimer = null;
    var foot = $('#homeFoot');
    if (foot) foot.addEventListener('click', function () {
      taps++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(function () { taps = 0; }, 1500);
      if (taps >= 5 && global.OMHError) {
        taps = 0;
        global.OMHError.show(new Error(T('err_test_chip')));
      }
    });
  }


  /* ---------------- email verification ----------------
     The account works before the email is verified; this screen is a warning
     with two actions, never a gate. Both actions talk to the account service,
     which needs the password: it is kept in memory for this run only. */
  /* ---------------- gender ---------------- */
  function selectedGender(seg) {
    if (!seg) return '';
    var on = seg.querySelector('.seg__btn.is-on');
    return on ? on.getAttribute('data-gender') : '';
  }

  function paintGender(seg, value) {
    if (!seg) return;
    $$('.seg__btn', seg).forEach(function (b) {
      var on = b.getAttribute('data-gender') === value;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  }

  function wireGender() {
    var signup = $('#signupGender');
    if (signup) $$('.seg__btn', signup).forEach(function (b) {
      b.addEventListener('click', function () {
        paintGender(signup, b.getAttribute('data-gender'));
        setError($('#signupError'), '');
      });
    });
    var profile = $('#profileGender');
    if (profile) $$('.seg__btn', profile).forEach(function (b) {
      b.addEventListener('click', async function () {
        var g = b.getAttribute('data-gender');
        if (!state.user || (g !== 'm' && g !== 'f')) return;
        paintGender(profile, g);
        if (g === state.gender) return;
        try {
          var u = await OMHData.setUserGender(state.user.id, g);
          if (u) state.user = u;
          state.gender = g;
          applyStrings();
          pushReminder();
          renderHome();
          renderProfile();
          toast(T('profile_gender_saved'), 'ok');
        } catch (e) {
          paintGender(profile, state.gender);
          toast(T('err_generic'), 'error');
        }
      });
    });
  }

  function verifyEmail() { return state.user ? state.user.email : ''; }

  function renderVerify() {
    var body = $('#verifyBody');
    if (body) body.textContent = TG('verify_body', { email: verifyEmail() || '—' });
  }

  function stopVerifyPoll() {
    if (state.pollTimer) { clearInterval(state.pollTimer); state.pollTimer = null; }
  }

  /* the link is opened in the mail app, so the app asks the account service on a
     slow timer while the screen is open, and once when it comes back to front */
  function startVerifyPoll() {
    stopVerifyPoll();
    state.pollTimer = setInterval(function () {
      if (state.screen !== 'verify' || state.verified || !state.user) { stopVerifyPoll(); return; }
      OMHFirebase.verifyNow(verifyEmail(), state.pw).then(function (state2) {
        if (state2 === 'true') markVerified();
      }).catch(function () {});
    }, 7000);
  }

  async function markVerified() {
    stopVerifyPoll();
    state.verified = true;
    try {
      var u = await OMHData.setUserVerified(state.user.id, true);
      if (u) state.user = u;
    } catch (e) {}
    renderHome();
    renderProfile();
    toast(T('verify_done'), 'ok');
    show('home');
  }

  function openVerify() {
    /* a Google account is confirmed by Google: there is nothing to activate */
    if (state.user && state.user.google) { show('home'); return; }
    setError($('#verifyError'), '');
    var status = $('#verifyStatus');
    if (status) status.hidden = true;
    renderVerify();
    show('verify');
  }

  var resendTimer = null;
  function startResendCooldown() {
    state.resendAt = Date.now() + 60000;
    var btn = $('#verifyResend'), box = null;
    if (resendTimer) { clearInterval(resendTimer); resendTimer = null; }
    /* the box is locked for the minute; the button stays tappable so a second
       tap can answer with the wait message instead of doing nothing */
    if (box) box.disabled = true;
    var tick = function () {
      var left = Math.ceil((state.resendAt - Date.now()) / 1000);
      if (btn) btn.textContent = T('verify_resend') + (left > 0 ? ' (' + left + ')' : '');
      if (left > 0) return;
      clearInterval(resendTimer); resendTimer = null;
      if (btn) btn.textContent = T('verify_resend');
      if (box) box.disabled = false;
    };
    tick();
    resendTimer = setInterval(tick, 1000);
  }

  function sendFirstVerify(pw) {
    if (!pw) return;
    OMHFirebase.sendVerify(verifyEmail(), pw).then(function () {
      var status = $('#verifyStatus');
      if (status && state.screen === 'verify') { status.textContent = T('verify_sent'); status.hidden = false; }
      startResendCooldown();
      startVerifyPoll();
    }, function (e) {
      /* a send that failed must say so instead of looking like it worked */
      var status = $('#verifyStatus');
      if (status && state.screen === 'verify') {
        status.textContent = T(e && e.code === 'AUTH_NETWORK' ? 'cloud_network' : 'verify_send_failed');
        status.hidden = false;
      }
    });
  }

  async function sendVerify() {
    if (busy) return;
    var errEl = $('#verifyError'), status = $('#verifyStatus');
    setError(errEl, '');
    if (status) status.hidden = true;
    var now = Date.now();
    if (now < state.resendAt) {
      return setError(errEl, T('verify_wait', { s: Math.ceil((state.resendAt - now) / 1000) }));
    }
    busy = true; lock($('#verifyResend'), true, T('cloud_sending'));
    try {
      /* straight after signup the password is still in memory; later the shell
         resends with the session it kept, so the box is never needed */
      if (state.pw) await OMHFirebase.sendVerify(verifyEmail(), state.pw);
      else await OMHFirebase.resendNow();
      if (status) { status.textContent = T('verify_sent'); status.hidden = false; }
      startResendCooldown();
      startVerifyPoll();
    } catch (e) {
      var code = (e && e.code) || '';
      /* say what happened: the network only when it really was the network */
      if (code === 'AUTH_NETWORK') setError(errEl, T('cloud_network'));
      else if (/ALREADY_VERIFIED/i.test(code)) {
        await setVerified(true);
        toast(T('verify_done'), 'ok');
        show(state.user ? 'home' : 'auth');
      } else setError(errEl, T('verify_send_failed'));
      /* the wait runs from the attempt, so the button never looks dead */
      startResendCooldown();
    } finally {
      busy = false; lock($('#verifyResend'), false);
    }
  }

  async function checkVerify() {
    if (busy) return;
    var errEl = $('#verifyError'), status = $('#verifyStatus');
    setError(errEl, '');
    if (status) status.hidden = true;
    busy = true; lock($('#verifyCheck'), true, T('loading'));
    try {
      var status = await OMHFirebase.verifyNow(verifyEmail(), state.pw);
      var ok = status === 'true';
      if (ok) {
        await setVerified(true);
        toast(T('verify_done'), 'ok');
        show(state.user ? 'home' : 'auth');
      } else {
        setError(errEl, TG('verify_still'));
      }
    } catch (e) {
      setError(errEl, T(e && e.code === 'AUTH_NETWORK' ? 'cloud_network' : 'verify_failed'));
    } finally {
      busy = false; lock($('#verifyCheck'), false);
    }
  }

  async function setVerified(v) {
    state.verified = !!v;
    if (state.user) {
      try {
        var u = await OMHData.setUserVerified(state.user.id, !!v);
        if (u) state.user = u;
      } catch (e) {}
    }
    renderHome();
    renderProfile();
  }

  function wireVerify() {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden || !state.user || state.verified || state.screen !== 'verify' || !state.pw) return;
      OMHFirebase.verifyStatus(verifyEmail(), state.pw).then(function (ok) {
        if (ok) markVerified();
      }).catch(function () {});
    });
    var resend = $('#verifyResend'), check = $('#verifyCheck'), later = $('#verifyLater');
    if (resend) resend.addEventListener('click', sendVerify);
    if (check) check.addEventListener('click', checkVerify);
    if (later) later.addEventListener('click', function () { show(state.user ? 'home' : 'auth'); });

  }

  /* ---------------- profile ---------------- */
  function renderProfile() {
    var u = state.user;
    if (!u) return;
    var name = u.name || '—';
    var prev = $('#profileAvatarPreview'), photoClear = $('#profilePhotoClear');
    if (prev) {
      prev.textContent = '';
      if (u.avatar) {
        var pim = document.createElement('img');
        pim.setAttribute('src', u.avatar);
        pim.setAttribute('alt', '');
        prev.appendChild(pim);
      } else {
        paintInitialReady(prev, (String(name).trim().charAt(0) || 'O').toUpperCase(), 40, 96, '#241a06');
      }
    }
    if (photoClear) {
      photoClear.hidden = !u.avatar;
      photoClear.textContent = TG('pic_clear');
    }
    var photoPick = $('#profilePhotoPick'), photoEdit = $('#profilePhotoEdit'), photoView = $('#profilePhotoView');
    if (photoPick) photoPick.textContent = TG('pic_choose');
    if (photoEdit) { photoEdit.textContent = TG('pic_edit'); photoEdit.hidden = !u.avatar; }
    if (photoView) { photoView.textContent = TG('pic_view'); photoView.hidden = !u.avatar; }
    var coverPick = $('#profileCoverPick'), coverEdit = $('#profileCoverEdit'), coverView = $('#profileCoverView');
    if (coverPick) coverPick.textContent = TG('pic_choose');
    if (coverEdit) { coverEdit.textContent = TG('pic_edit'); coverEdit.hidden = !u.cover; }
    if (coverView) { coverView.textContent = TG('pic_view'); coverView.hidden = !u.cover; }
    var coverClearBtn = $('#profileCoverClear');
    if (coverClearBtn) coverClearBtn.textContent = TG('pic_clear');
    var coverImg = $('#profileCoverImg'), coverClear = $('#profileCoverClear');
    if (coverImg) coverImg.setAttribute('src', u.cover || 'assets/cover-default.jpg');
    if (coverClear) coverClear.hidden = !u.cover;
    var nameEl = $('#profileName'), emailEl = $('#profileEmail'), avatar = $('#profileAvatar');
    if (nameEl) nameEl.textContent = name;
    if (emailEl) emailEl.textContent = u.email || '—';
    if (avatar) {
      var initial = (String(name).trim().charAt(0) || 'A').toUpperCase();
      paintInitialReady(avatar, initial, 20, 48, '#241a06');
    }
    var input = $('#profileNameInput');
    if (input && document.activeElement !== input) input.value = u.name || '';
    paintGender($('#profileGender'), state.gender);
    var langValue = $('#settingsLangValue');
    if (langValue) {
      var meta = I18N.META[state.lang];
      langValue.textContent = meta ? meta.name : '';
    }
    var sw = $('#settingsSkipIntro');
    if (sw) sw.setAttribute('aria-checked', skipIntroOn() ? 'true' : 'false');

    var chip = $('#profileVerified');
    if (chip) {
      var ok = !!state.verified;
      chip.hidden = false;
      /* confirmed: the pill just states «مفعّل» and goes nowhere.
         unconfirmed: it reads «فعّل حسابك» and opens the activation screen */
      var viaGoogle = !!(state.user && state.user.google);
      chip.textContent = ok ? T(viaGoogle ? 'verify_chip_google' : 'verify_chip_ok') : TG('hero_wait');
      chip.classList.toggle('is-ok', ok);
      chip.classList.toggle('is-act', !ok);
      chip.disabled = ok;
      chip.tabIndex = ok ? -1 : 0;
      if (ok) {
        chip.setAttribute('aria-disabled', 'true');
        chip.removeAttribute('aria-label');
      } else {
        chip.removeAttribute('aria-disabled');
        chip.setAttribute('aria-label', TG('hero_wait'));
      }
    }
  }

  function openProfile() {
    if (!state.user) { show('auth'); return; }
    setError($('#profileNameError'), '');
    setError($('#profilePwError'), '');
    renderProfile();
    show('profile');
  }

  async function saveProfileName() {
    if (busy || !state.user) return;
    var input = $('#profileNameInput'), errEl = $('#profileNameError');
    var value = (input ? input.value : '').trim();
    setError(errEl, '');
    if (value.length < 2) return setError(errEl, T('err_name_short'));
    busy = true; lock($('#profileSaveName'), true, T('loading_save'));
    try {
      var u = await OMHData.setUserName(state.user.id, value);
      if (u) state.user = u;
      renderHome();
      renderProfile();
      toast(T('profile_name_saved'), 'ok');
    } catch (e) {
      setError(errEl, T('err_generic'));
    } finally {
      busy = false; lock($('#profileSaveName'), false);
    }
  }

  /* ---- the cover picture ----
     A picked photo is scaled down and stored with the profile, so the header
     shows it straight away and after a restart. Until one exists the logo
     stands in. */
  function readCoverFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('read')); };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error('decode')); };
        img.onload = function () {
          var w = img.width || 1, h = img.height || 1;
          var maxW = 1080, maxH = 420;
          var scale = Math.min(1, maxW / w, maxH / h);
          var cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
          var canvas = document.createElement('canvas');
          canvas.width = cw; canvas.height = ch;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, cw, ch);
          try { resolve(canvas.toDataURL('image/jpeg', 0.82)); }
          catch (e) { reject(e); }
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  async function setPicture(which, dataUrl, source) {
    if (!state.user) return;
    var errEl = $(which === 'avatar' ? '#profilePhotoError' : '#profileCoverError');
    setError(errEl, '');
    try {
      var u = which === 'avatar'
        ? await OMHData.setUserAvatar(state.user.id, dataUrl, dataUrl ? (source || '') : '')
        : await OMHData.setUserCover(state.user.id, dataUrl, dataUrl ? (source || '') : '');
      if (u) state.user = u;
      renderHome();
      renderProfile();
      var saved = which === 'avatar'
        ? (dataUrl ? T('profile_photo_saved') : T('profile_photo_cleared'))
        : (dataUrl ? T('profile_cover_saved') : T('profile_cover_cleared'));
      toast(saved, 'ok');
    } catch (e) {
      setError(errEl, T('err_generic'));
    }
  }

  async function setCover(dataUrl) {
    if (!state.user) return;
    var errEl = $('#profileCoverError');
    setError(errEl, '');
    try {
      var u = await OMHData.setUserCover(state.user.id, dataUrl);
      if (u) state.user = u;
      renderHome();
      renderProfile();
      toast(dataUrl ? T('profile_cover_saved') : T('profile_cover_cleared'), 'ok');
    } catch (e) {
      setError(errEl, T('err_generic'));
    }
  }

  async function changePassword() {
    if (busy || !state.user) return;
    var now = $('#profilePwNow') ? $('#profilePwNow').value : '';
    var next = $('#profilePwNew') ? $('#profilePwNew').value : '';
    var again = $('#profilePwNew2') ? $('#profilePwNew2').value : '';
    var errEl = $('#profilePwError');
    setError(errEl, '');
    if (!now) return setError(errEl, T('err_password_required'));
    if (next.length < 8) return setError(errEl, T('err_password_short'));
    if (next !== again) return setError(errEl, T('err_password_mismatch'));
    busy = true; lock($('#profileChangePw'), true, T('loading_save'));
    try {
      await OMHFirebase.changePassword(state.user.email, now, next);
      state.pw = next;
      $('#profilePwNow').value = '';
      $('#profilePwNew').value = '';
      $('#profilePwNew2').value = '';
      toast(T('profile_pw_changed'), 'ok');
    } catch (e) {
      var code = e && e.code;
      if (code === 'EMAIL_NOT_FOUND') setError(errEl, T('profile_pw_google'));
      else if (code === 'AUTH_NETWORK') setError(errEl, T('cloud_network'));
      else if (code === 'TOO_MANY_ATTEMPTS_TRY_LATER') setError(errEl, T('cloud_rate'));
      else if (OMHFirebase.isCredentialError(e)) setError(errEl, T('profile_pw_wrong'));
      else setError(errEl, T('err_generic'));
    } finally {
      busy = false; lock($('#profileChangePw'), false);
    }
  }

  function wireProfile() {
    var back = $('#profileBack'), save = $('#profileSaveName'), pw = $('#profileChangePw');
    var settingsLang = $('#settingsLang');
    if (settingsLang) settingsLang.addEventListener('click', function () { openLang('profile'); });
    var skipSwitch = $('#settingsSkipIntro');
    if (skipSwitch) skipSwitch.addEventListener('click', function () { setSkipIntro(!skipIntroOn()); });

    var statePill = $('#profileVerified');
    if (statePill) statePill.addEventListener('click', function () {
      if (state.verified) return;          /* «مفعّل» is a label, not an action */
      openVerify();
    });
    if (back) back.addEventListener('click', function () { show('home'); });
    if (save) save.addEventListener('click', saveProfileName);
    if (pw) pw.addEventListener('click', changePassword);
    /* both pictures go through the same crop step: pick, place, zoom, confirm */
    function currentPicture(field) {
      var u = state.user;
      return (u && u[field]) ? u[field] : '';
    }

    function showPicture(dataUrl) {
      var box = $('#picView'), img = $('#picViewImg');
      if (!box || !img || !dataUrl) return;
      img.setAttribute('src', dataUrl);
      var closeBtn = $('#picViewClose');
      if (closeBtn) closeBtn.textContent = T('pic_close');
      box.hidden = false;
    }

    function wirePicture(cfg) {
      var pickBtn = $(cfg.pick), fileInput = $(cfg.input), clearBtn = $(cfg.clear), errEl = $(cfg.error);
      var editBtn = $(cfg.edit), viewBtn = $(cfg.view);
      /* the untouched picture is kept with the profile, so editing starts from
         the original every time instead of asking him for the file again */
      function shrink(file) {
        return new Promise(function (resolve) {
          var reader = new FileReader();
          reader.onerror = function () { resolve(''); };
          reader.onload = function () {
            var img = new Image();
            img.onerror = function () { resolve(''); };
            img.onload = function () {
              var w = img.naturalWidth || 1, h = img.naturalHeight || 1;
              var scale = Math.min(1, 1600 / Math.max(w, h));
              var c = document.createElement('canvas');
              c.width = Math.max(1, Math.round(w * scale));
              c.height = Math.max(1, Math.round(h * scale));
              try {
                c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
                resolve(c.toDataURL('image/jpeg', 0.9));
              } catch (e) { resolve(String(reader.result || '')); }
            };
            img.src = String(reader.result || '');
          };
          reader.readAsDataURL(file);
        });
      }

      function cropFrom(source) {
        if (!global.OMHCrop || !source) { setError(errEl, T('err_generic')); return; }
        global.OMHCrop.openUrl(source, cfg.opts)
          .then(function (data) { if (data) cfg.save(data, source); })
          .catch(function () { setError(errEl, T('err_generic')); });
      }
      if (pickBtn && fileInput) {
        pickBtn.addEventListener('click', function () { fileInput.value = ''; fileInput.click(); });
        fileInput.addEventListener('change', function () {
          var file = fileInput.files && fileInput.files[0];
          if (!file) return;
          if (!/^image\//.test(file.type)) { setError(errEl, T('profile_cover_bad')); return; }
          shrink(file).then(cropFrom);
        });
      }
      if (editBtn) editBtn.addEventListener('click', function () {
        /* start from the original he picked, not the crop he already saved */
        var src = currentPicture(cfg.field + 'Orig') || currentPicture(cfg.field);
        if (src) cropFrom(src);
      });
      if (viewBtn) viewBtn.addEventListener('click', function () { showPicture(currentPicture(cfg.field)); });
      if (clearBtn) clearBtn.addEventListener('click', function () { cfg.save(''); });
    }

    var viewBox = $('#picView'), viewClose = $('#picViewClose');
    if (viewClose) viewClose.addEventListener('click', function () { if (viewBox) viewBox.hidden = true; });

    wirePicture({
      field: 'avatar', pick: '#profilePhotoPick', input: '#profilePhotoInput', clear: '#profilePhotoClear',
      edit: '#profilePhotoEdit', view: '#profilePhotoView', error: '#profilePhotoError',
      opts: { shape: 'circle', outW: 512, outH: 512, quality: 0.86, titleKey: 'profile_photo_section' },
      save: function (data, source) { setPicture('avatar', data, source); }
    });
    wirePicture({
      field: 'cover', pick: '#profileCoverPick', input: '#profileCoverInput', clear: '#profileCoverClear',
      edit: '#profileCoverEdit', view: '#profileCoverView', error: '#profileCoverError',
      opts: { shape: 'wide', outW: 1080, outH: 420, quality: 0.82, titleKey: 'profile_cover_section' },
      save: function (data, source) { setPicture('cover', data, source); }
    });
    var terms = $('#profileTerms'), privacy = $('#profilePrivacy');
    if (terms) terms.addEventListener('click', function () { openLegal('terms', 'profile'); });
    if (privacy) privacy.addEventListener('click', function () { openLegal('privacy', 'profile'); });
    ['#profilePwNow', '#profilePwNew', '#profilePwNew2'].forEach(function (sel) {
      var el = $(sel);
      if (el) el.addEventListener('input', function () { setError($('#profilePwError'), ''); });
    });
    var nameInput = $('#profileNameInput');
    if (nameInput) nameInput.addEventListener('input', function () { setError($('#profileNameError'), ''); });
  }

  /* ---------------- terms / privacy ---------------- */
  function openLegal(kind, from) {
    state.legalKind = kind === 'privacy' ? 'privacy' : 'terms';
    state.legalReturn = from || (state.user ? 'profile' : 'auth');
    renderLegal();
    show(state.legalKind);
  }

  function renderLegal() {
    var host = $('#legalBody');
    if (!host || !global.OMHLegal) return;
    var kind = state.legalKind === 'privacy' ? 'privacy' : 'terms';
    var title = $('#legalTitle'), updated = $('#legalUpdated');
    if (title) title.textContent = T(kind === 'privacy' ? 'privacy_title' : 'terms_title');
    if (updated) updated.textContent = T('legal_updated', { d: global.OMHLegal.updated(state.lang) });
    host.textContent = '';
    global.OMHLegal.doc(kind, state.lang).forEach(function (block) {
      if (block.h) {
        var h = document.createElement('h2');
        h.textContent = block.h;
        host.appendChild(h);
      }
      (block.p || []).forEach(function (text) {
        var el = document.createElement('p');
        el.textContent = text;
        host.appendChild(el);
      });
      if (block.list) {
        var ul = document.createElement('ul');
        block.list.forEach(function (item) {
          var li = document.createElement('li');
          li.textContent = item;
          ul.appendChild(li);
        });
        host.appendChild(ul);
      }
    });
  }

  function wireAcceptance() {
    var box = $('#acceptLegal'), boxG = $('#acceptLegalG');
    /* two independent consents: the signup form's and the Google completion
       screen's. Ticking one must not tick the other. */
    if (box) box.addEventListener('change', paintAcceptance);
    if (boxG) boxG.addEventListener('change', paintAcceptance);
    paintAcceptance();
  }

  function wireLegal() {
    var back = $('#legalBack');
    if (back) back.addEventListener('click', function () { show(state.legalReturn || 'auth'); });
  }

  /* the signup screen carries the agreement line, with both documents as links */
  function renderSignupLegal() {
    var hosts = [$('#signupLegal'), $('#googleLegal')].filter(Boolean);
    if (!hosts.length) return;
    hosts.forEach(function (h) { renderLegalInto(h); });
    var passive = $('#googlePassive');
    if (passive) renderLegalInto(passive);
  }

  function renderLegalInto(host) {
    var key = (host && host.id === 'googlePassive') ? 'legal_continue' : 'legal_agree';
    var tpl = T(key, { terms: '\u0001', privacy: '\u0002' });
    var head = tpl.split('\u0001');
    var between = (head[1] || '').split('\u0002');
    host.textContent = '';
    function text(value) { if (value) host.appendChild(document.createTextNode(value)); }
    function link(key, kind) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'legal-line__link';
      b.textContent = T(key);
      b.addEventListener('click', function () { openLegal(kind, state.user ? 'home' : 'auth'); });
      host.appendChild(b);
    }
    text(head[0]);
    link('terms_title', 'terms');
    text(between[0]);
    link('privacy_title', 'privacy');
    text(between[1] || '');
  }

  /* when the keyboard shortens the viewport, the brand row and the tabs step
     aside so the field being typed in and the submit button stay in view */
  function wireTypingLayout() {
    /* the keyboard covers the lower half: hide the brand row and keep the field
       in view, so the button under it stays reachable */
    function typingNow() {
      var el = document.activeElement;
      if (!el || !/^(INPUT|TEXTAREA)$/.test(el.tagName) || !el.closest || !el.closest('.screen--auth')) {
        $$('.screen--auth .auth').forEach(function (a) { a.classList.remove('is-typing'); });
        return;
      }
      $$('.screen--auth .auth').forEach(function (a) { a.classList.add('is-typing'); });
      try { el.scrollIntoView({ block: 'center', inline: 'nearest' }); } catch (e) {}
    }
    document.addEventListener('focusin', function (ev) {
      var el = ev.target;
      if (!el || !el.closest || !el.closest('.screen--auth')) return;
      if (!/^(INPUT|TEXTAREA)$/.test(el.tagName)) return;
      typingNow();
    });
    if (global.visualViewport) {
      global.visualViewport.addEventListener('resize', function () { setTimeout(typingNow, 60); });
    }
    document.addEventListener('focusout', function () {
      setTimeout(function () {
        var a = document.activeElement;
        if (a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && a.closest && a.closest('.screen--auth')) return;
        $$('.screen--auth .auth').forEach(function (x) { x.classList.remove('is-typing'); });
      }, 80);
    });
  }

  /* ---------------- boot ---------------- */
  async function boot() {
    diagCheckPrevious();
    diagNote('boot');
    /* the video is already in the page: start it before any storage read,
       so the intro is on screen from the first frame instead of after a pause */
    wireIntro();
    startIntro();
    /* one late check: a page that somehow ends up with nothing on top lands
       itself instead of waiting for a restart */
    setTimeout(landSafely, 3000);

    /* language first: the picker, the login screen and the version line all read from it */
    var stored = '';
    try { stored = await OMHData.getLang(); } catch (e) {}
    state.lang = I18N.has(stored) ? stored : (I18N.detect() || 'ar');
    state.langChosen = !!stored;

    wireAuth();
    wireForgot();
    wireHome();
    wireVerify();
    wireGender();
    wireProfile();
    wireLegal();
    try { OMHBody.init(); } catch (e) {}
    try { if (global.OMHReminder) global.OMHReminder.init(); } catch (e) {}
    var bodyHome = $('#homeBody');
    if (bodyHome) bodyHome.addEventListener('click', function () { show('body'); });
    wireAcceptance();
    wireGoogleFinish();
    wireTypingLayout();
    setTab('login');
    applyStrings();
    paintVersionLine();
    pushReminder();

    try {
      var session = await OMHData.getSession();
      if (session && session.userId) {
        var user = await OMHData.getUserById(session.userId);
        if (user && user.cloudLinked) {
          state.user = user;
          state.gender = user.gender === 'f' ? 'f' : 'm';
          state.verified = !!user.emailVerified;
          if (user.lang && user.lang !== state.lang && I18N.has(user.lang)) {
            await setLang(user.lang, { silent: true });
          }
        } else await OMHData.clearSession();
      }
    } catch (e) {
      if (global.OMHError) global.OMHError.show(e);
    }

    renderHome();
    state.booted = true;
    /* the intro can be finished (a tap, a skip, a short clip) before boot got here */
    if (state.introDone) landAfterIntro();
  }

  /* a boot that fails still lands somewhere usable */
  function bootSafe() {
    try { return boot(); } catch (e) {
      try { if (global.OMHError) global.OMHError.show(e); } catch (ignored) {}
      state.booted = true;
      state.introDone = true;
      show('auth');
    }
  }

  global.OMH = {
    version: APP_VERSION,
    skipIntro: DIAG_SKIP_INTRO,
    transition: {
      set: function (name) { trCurrent = TR_MS[name] ? name : ''; return trCurrent; },
      get: function () { return trCurrent; }
    },
    back: goBack,
    reportEmail: REPORT_EMAIL,
    complaintText: complaintText,
    complaintMailto: complaintMailto,
    openComplaint: openComplaint,
    deviceInfo: deviceInfo,
    state: state,
    show: show,
    toast: toast,
    lang: function (code) { return setLang(code); },
    t: T,
    tg: TG,
    triggerError: function () {
      if (global.OMHError) global.OMHError.show(new Error(T('err_test')));
    }
  };

  /* the Android shell calls this from onBackPressed */
  global.OMHBack = goBack;

  function startApp() {
    var p;
    try { p = boot(); } catch (e) { bootSafe(); return; }
    if (p && typeof p.catch === 'function') {
      p.catch(function (e) {
        try { if (global.OMHError) global.OMHError.show(e); } catch (ignored) {}
        state.booted = true;
        state.introDone = true;
        show('auth');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp);
  } else {
    startApp();
  }
})(window);
