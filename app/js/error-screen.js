/* ============================================================
   APEX - global error screen
   ------------------------------------------------------------
   Loaded before everything else. Catches any uncaught JS error or
   unhandled promise rejection and shows a calm screen with a short
   explanation, a report button and a reload.
   The error code and the stack trace are NOT shown to the user:
   they are written to the log (console + native log) and travel
   inside the report mail, so support still has them.
   Styles are injected here so the screen works even if the
   stylesheet itself failed to load.
   ============================================================ */
(function (global) {
  'use strict';

  var VERSION_FALLBACK = '0.2.0';
  var EMAIL_FALLBACK = 'omh.apex@gmail.com';
  var overlay = null;
  var showing = false;
  var lastCode = '';
  var lastDetails = '';
  var pending = null;

  function lang() {
    try { return document.documentElement.getAttribute('lang') || 'ar'; } catch (e) { return 'ar'; }
  }
  function dir() {
    try { return document.documentElement.getAttribute('dir') || 'rtl'; } catch (e) { return 'rtl'; }
  }
  /* strings live in js/strings.js; fall back to the key so nothing ever shows blank */
  function t(key, vars) {
    var i = global.OMHI18N;
    return i && i.t ? i.t(lang(), key, vars) : key;
  }
  function version() { return (global.OMH && global.OMH.version) || VERSION_FALLBACK; }
  function reportEmail() { return (global.OMH && global.OMH.reportEmail) || EMAIL_FALLBACK; }

  function makeCode() {
    var stamp = Date.now().toString(36).toUpperCase().slice(-5);
    var rnd = Math.random().toString(36).toUpperCase().slice(2, 5);
    return 'OMH-' + stamp + '-' + rnd;
  }

  function stackOf(err) {
    if (!err) return '';
    if (typeof err === 'string') return err;
    return (err.stack || err.message || String(err)) || '';
  }

  function describe(err) {
    if (!err) return { message: t('err_unknown'), detail: '' };
    if (typeof err === 'string') return { message: err, detail: err };
    var message = err.message || (err.reason && err.reason.message) || String(err);
    return { message: message, detail: stackOf(err) };
  }

  /* the code and the stack stay in the log: the screen never shows them */
  function logIt(code, details) {
    try { console.error('[APEX error] ' + code + '\n' + details); } catch (e) {}
    try {
      if (global.AndroidBridge && typeof global.AndroidBridge.log === 'function') {
        global.AndroidBridge.log(code, details.slice(0, 3000));
      }
    } catch (e2) {}
  }

  function injectStyles() {
    if (document.getElementById('omh-error-styles')) return;
    var css = ''
      + '.omh-err{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;'
      + 'background:radial-gradient(90% 60% at 50% 0%,#2a1d07 0%,#08080a 62%),#08080a;'
      + 'color:#f4efe3;font-family:var(--font,"Noto Sans","Segoe UI",Tahoma,sans-serif);'
      + 'padding:calc(20px + env(safe-area-inset-top)) 18px calc(20px + env(safe-area-inset-bottom));'
      + 'overflow-y:auto}'
      + '.omh-err__badge{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;'
      + 'padding:8px 12px;border-radius:999px;border:1px solid rgba(216,180,92,.45);'
      + 'background:rgba(216,180,92,.1);color:#f4d98f;font-size:12.5px;font-weight:700}'
      + '.omh-err__dot{width:8px;height:8px;border-radius:50%;background:#e2705f;'
      + 'box-shadow:0 0 0 4px rgba(226,112,95,.18)}'
      + '.omh-err h1{margin:18px 0 8px;font-size:22px;line-height:1.5}'
      + '.omh-err p{margin:0 0 14px;color:#9b968b;font-size:14px;line-height:1.9}'
      + '.omh-err__note{margin:0;padding:12px 14px;border-radius:12px;border:1px solid rgba(216,180,92,.28);'
      + 'background:rgba(216,180,92,.07);color:#c9c3b6;font-size:12.5px;line-height:1.8}'
      + '.omh-err__actions{margin-top:auto;display:flex;flex-direction:column;gap:10px;padding-top:18px}'
      + '.omh-err button{min-height:54px;border-radius:14px;font-family:inherit;font-size:16px;font-weight:700;'
      + 'cursor:pointer;border:1px solid rgba(216,180,92,.22);background:#1a1a22;color:#f4efe3}'
      + '.omh-err button.primary{background:linear-gradient(180deg,#f4d98f,#d8b45c 55%,#a8813a);'
      + 'color:#241a06;border-color:rgba(255,255,255,.28)}'
      + '.omh-err button.ghost{background:transparent;color:#9b968b;border-color:rgba(255,255,255,.14);'
      + 'font-size:15px;font-weight:600}';
    var style = document.createElement('style');
    style.id = 'omh-error-styles';
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  function build() {
    injectStyles();
    var root = document.createElement('div');
    root.className = 'omh-err';
    root.setAttribute('role', 'alertdialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('dir', dir());

    var badge = document.createElement('span');
    badge.className = 'omh-err__badge';
    badge.appendChild(Object.assign(document.createElement('span'), { className: 'omh-err__dot' }));
    badge.appendChild(document.createTextNode(t('err_title')));

    var heading = document.createElement('h1');
    heading.textContent = t('err_heading');

    var body = document.createElement('p');
    body.textContent = t('err_body');

    var note = document.createElement('p');
    note.className = 'omh-err__note';
    note.textContent = t('err_note');

    var actions = document.createElement('div');
    actions.className = 'omh-err__actions';

    var mail = document.createElement('button');
    mail.type = 'button';
    mail.className = 'primary';
    mail.setAttribute('data-email', '');
    mail.textContent = t('err_report_email');

    var reload = document.createElement('button');
    reload.type = 'button';
    reload.className = 'ghost';
    reload.setAttribute('data-reload', '');
    reload.textContent = t('err_reload');

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'ghost';
    close.setAttribute('data-close', '');
    close.textContent = t('back');

    actions.appendChild(mail);
    actions.appendChild(reload);
    actions.appendChild(close);

    /* the launch trail, right under the badge: readable without digging */
    var lines = launchLines();
    if (lines.length) {
      var trail = document.createElement('p');
      trail.className = 'omh-err__note';
      trail.setAttribute('data-launch', '');
      trail.textContent = 'آخر تشغيل: ' + lines.join(' · ');
      root.appendChild(badge);
      root.appendChild(trail);
      root.appendChild(heading);
      root.appendChild(body);
      root.appendChild(note);
      root.appendChild(actions);
      return root;
    }
    root.appendChild(badge);
    root.appendChild(heading);
    root.appendChild(body);
    root.appendChild(note);
    root.appendChild(actions);
    return root;
  }

  /* the last few app starts, straight from the shell: it answers "did the app
     even open when the installer's Open button was tapped?" without a cable */
  function launchLines() {
    try {
      if (global.AndroidBridge && typeof global.AndroidBridge.launchLog === 'function') {
        var raw = String(global.AndroidBridge.launchLog() || '');
        return raw.split('\n').filter(function (x) { return !!x; });
      }
    } catch (e) {}
    return [];
  }

  function show(err) {
    try {
      if (showing) { pending = err; return; }
      if (!document.body) { pending = err; return; }
      showing = true;

      var info = describe(err);
      var code = makeCode();
      var d = (global.OMH && global.OMH.deviceInfo) ? global.OMH.deviceInfo() : {};
      var details = [
        t('err_code_label') + ': ' + code,
        t('complaint_version') + ': ' + version(),
        t('err_message_label') + ': ' + info.message,
        t('complaint_device') + ': ' + (d.device || navigator.platform || '—'),
        t('complaint_browser') + ': ' + (navigator.userAgent || '—'),
        t('complaint_screen') + ': ' + (d.screen || '—'),
        t('complaint_current_screen') + ': ' + (d.view || '—'),
        t('complaint_time') + ': ' + new Date().toISOString(),
        (launchLines().length ? 'آخر تشغيل: ' + launchLines().join(' · ') : 'آخر تشغيل: —'),
        '',
        info.detail || ''
      ].join('\n');

      lastCode = code;
      lastDetails = details;
      /* the code and the stack go to the log only */
      logIt(code, details);

      overlay = build();
      document.body.appendChild(overlay);

      overlay.querySelector('[data-email]').addEventListener('click', function () {
        var body = t('err_mail_prefix') + '\n\n' + details;
        if (body.length > 1800) body = body.slice(0, 1800) + '\n…';
        var url = 'mailto:' + reportEmail() +
          '?subject=' + encodeURIComponent('APEX ' + version() + ' · ' + code) +
          '&body=' + encodeURIComponent(body);
        var opened = false;
        try {
          if (global.AndroidBridge && global.AndroidBridge.openMailto) opened = global.AndroidBridge.openMailto(url);
        } catch (e2) {}
        if (!opened) { try { global.location.href = url; } catch (e3) {} }
      });
      overlay.querySelector('[data-reload]').addEventListener('click', function () {
        try { global.location.reload(); } catch (e) {}
      });
      overlay.querySelector('[data-close]').addEventListener('click', function () { hide(); });

      showing = false;
      if (pending) { var p = pending; pending = null; show(p); }
    } catch (e) {
      showing = false;
      /* never let the error screen itself loop */
    }
  }

  function hide() {
    try { if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay); } catch (err) {}
    overlay = null;
    showing = false;
    pending = null;
  }

  global.OMHError = {
    show: show,
    hide: hide,
    visible: function () { return !!(overlay && overlay.parentNode); },
    code: function () { return lastCode; },
    details: function () { return lastDetails; }
  };

  global.addEventListener('error', function (ev) {
    if (!ev) return;
    show(ev.error || new Error(ev.message || t('err_unknown')));
  });
  global.addEventListener('unhandledrejection', function (ev) {
    show(ev && ev.reason ? ev.reason : new Error('Unhandled promise rejection'));
  });
})(window);
