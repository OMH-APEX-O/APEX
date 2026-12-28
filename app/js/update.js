/* ============================================================
   APEX - update check
   ------------------------------------------------------------
   Quietly asks GitHub for the latest release of the app's repo
   and, if it is newer than what is installed, offers it on a
   page of its own. Nothing blocks the app: no network, a
   timeout, a 404 or a broken payload all end in silence.

   The APK installs over the installed app (same keystore), so
   the account and the data on the phone are never touched.

   Every word comes from the strings tables (update_* keys).
   ============================================================ */
(function (global) {
  'use strict';

  var OWNER = 'OMH-APEX-O';
  var REPO = 'apex';
  var API = 'https://api.github.com/repos/' + OWNER + '/' + REPO + '/releases/latest';
  var TIMEOUT = 7000;

  var checked = false;
  var pending = null;
  var last = { status: 'idle', tag: '', latest: '', url: '', current: '', notes: [] };

  /* ---------------- small helpers ---------------- */
  function lang() { return document.documentElement.lang || 'ar'; }
  function t(key, vars) {
    return global.OMHI18N ? global.OMHI18N.t(lang(), key, vars) : key;
  }
  /* a line that speaks to him follows his gender where the language marks it */
  function tGender(key, vars) {
    var female = false;
    try { female = !!(global.OMH && global.OMH.state && global.OMH.state.gender === 'f'); } catch (e) {}
    if (!female) return t(key, vars);
    var value = t(key + '_f', vars);
    return value === key + '_f' ? t(key, vars) : value;
  }

  function installed() {
    /* app.js keeps APP_VERSION in its own scope and publishes it on OMH */
    var v = global.APP_VERSION || (global.OMH && global.OMH.version) || '0.0.0';
    return String(v).replace(/^v/i, '').trim();
  }
  /* "v1.2.3-beta" -> [1,2,3] */
  function parse(v) {
    var s = String(v == null ? '' : v).trim().replace(/^v/i, '');
    s = s.split('-')[0].split('+')[0];
    var parts = s.split('.');
    var out = [];
    for (var i = 0; i < 3; i++) {
      var n = parseInt(parts[i], 10);
      out.push(isNaN(n) || n < 0 ? 0 : n);
    }
    return out;
  }
  function compare(a, b) {
    var x = parse(a), y = parse(b);
    for (var i = 0; i < 3; i++) { if (x[i] !== y[i]) return x[i] - y[i]; }
    return 0;
  }
  function isNewer(latest, current) { return compare(latest, current) > 0; }

  function isReleaseUrl(url) {
    return typeof url === 'string' && /^https:\/\/github\.com\/OMH-APEX-O\/APEX\/releases\/(?:tag\/[A-Za-z0-9._-]+|download\/[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+\.apk)$/i.test(url);
  }

  /* Only this repository's APK assets or release page may leave the app. */
  function pickUrl(rel) {
    var assets = (rel && rel.assets) || [];
    for (var i = 0; i < assets.length; i++) {
      var a = assets[i] || {};
      if (/\.apk$/i.test(String(a.name || '')) && isReleaseUrl(a.browser_download_url)) return a.browser_download_url;
    }
    return rel && isReleaseUrl(rel.html_url) ? rel.html_url : '';
  }

  /* ---------------- release notes ----------------
     The release body is written for GitHub: an emoji, then the change.
     The card draws that emoji from an image bundled in the app, never from
     the device's emoji font, so a line looks the same on every phone. A
     release with no body, or one whose notes cannot be read, keeps the plain
     single version line. */
  var MAX_NOTES = 4;
  var NOTE_MAX = 80;

  var EMOJI = {
    '1f525': 1, '26a1': 1, '1f195': 1, '1f680': 1, '2728': 1, '1f41b': 1,
    '1f3a8': 1, '2705': 1, '1f4aa': 1, '2b50': 1, '1f3af': 1, '1f4f1': 1,
    '1f510': 1, '1f512': 1, '1f513': 1, '1f5d1': 1, '1f9e0': 1, '1f4dd': 1, '1f4c4': 1, '1f514': 1, '1f389': 1, '1f9e9': 1, '1f3ac': 1,
    '1f331': 1, '1f4c8': 1, '1f6e0': 1
  };

  function stripMarkdown(str) {
    return String(str == null ? '' : str)
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/(\*\*|__)([\s\S]*?)\1/g, '$2')
      .replace(/(\*|_)([^*_]+)\1/g, '$2')
      .replace(/`([^`]*)`/g, '$1')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* one short line, cut at a word boundary */
  function shorten(str) {
    var t = String(str || '').trim();
    if (t.length <= NOTE_MAX) return t;
    var cut = t.slice(0, NOTE_MAX);
    var sp = cut.lastIndexOf(' ');
    if (sp > 40) cut = cut.slice(0, sp);
    return cut.replace(/[\s.,;:،؛\-–]+$/, '') + '…';
  }

  /* the pictograph a line starts with, and the rest of the line */
  function takeLeadingEmoji(str) {
    var v = String(str == null ? '' : str);
    var m = v.match(/^(?:[\u2190-\u21ff\u2300-\u27bf\u2b00-\u2bff]|[\ud800-\udbff][\udc00-\udfff])\ufe0f?/);
    if (!m) return { hex: '', rest: v };
    return { hex: m[0].codePointAt(0).toString(16), rest: v.slice(m[0].length).replace(/^[\s\u00a0]+/, '') };
  }

  /* decoration at the start of a line (bullets, punctuation, an emoji we do
     not ship) is dropped. Plain character ranges, no \p{...}: this has to run
     on an older WebView too. */
  function stripLeadingMarks(str) {
    var t = String(str == null ? '' : str);
    for (var i = 0; i < 4; i++) {
      var before = t;
      t = t.replace(/^[\s\u00a0\u200b-\u200f\u2028\u2029]+/, '');
      t = t.replace(/^[-\u2013\u2014\u2022*+\u00b7:;,.،؛)>\u25cf\u25aa\u25e6]+/, '');
      t = t.replace(/^(?:[\u2190-\u21ff\u2300-\u27bf\u2b00-\u2bff\ufe0f\u200d\u20e3\u2122\u2139]|[\ud800-\udbff][\udc00-\udfff])+/, '');
      t = t.replace(/^\s+/, '');
      if (t === before) break;
    }
    return t;
  }

  /* a bare version line ("إصدار 0.3.2", "Version 0.3.2") is the version line's job */
  function isVersionLine(str) {
    return /^(?:إصدار|الإصدار|version|release|v)?\s*v?\d+(?:\.\d+){1,3}\s*$/i.test(String(str || '').trim());
  }

  /* -> [{ emoji: '1f525' | '', text: '...' }]  (at most MAX_NOTES) */
  function notesFrom(body) {
    if (typeof body !== 'string' || !body.trim()) return [];
    var lines = body.split(/\r?\n/);
    var out = [];
    var seen = [];
    for (var i = 0; i < lines.length && out.length < MAX_NOTES; i++) {
      var line = String(lines[i] || '').trim();
      if (!line) continue;
      if (/^#{1,6}\s/.test(line)) continue;              /* a heading is not a change */
      /* a bullet marker is decoration: strip it, keep the words. Lines without
         one are just as much a change, so they are kept too */
      var m = line.match(/^(?:[-*+•]|\d+[.)])\s+(.*)$/);
      var plain = stripMarkdown(m ? m[1] : line);
      var lead = takeLeadingEmoji(plain);
      var text = stripLeadingMarks(lead.rest);
      if (!text || isVersionLine(text)) continue;
      var item = shorten(text);
      if (!item || seen.indexOf(item) !== -1) continue;
      seen.push(item);
      out.push({ emoji: EMOJI[lead.hex] ? lead.hex : '', text: item });
    }
    return out;
  }

  /* With notifications off he only hears about a release by opening the app.
     The page says so, in the same short-heading style as the notes, and only
     while it is up: it is a reminder with each update, never a nag on launch. */
  var NOTIF_ICON = '1f514';

  function notifReminder() {
    var ul = document.getElementById('updateNotes');
    if (!ul) return;
    var bridge = global.AndroidBridge;
    if (!bridge || typeof bridge.notificationsAllowed !== 'function') return;
    var allowed = true;
    try { allowed = bridge.notificationsAllowed(); } catch (e) { allowed = true; }
    if (allowed) return;
    var li = document.createElement('li');
    li.className = 'has-emoji';
    var img = document.createElement('img');
    img.className = 'upd__emoji';
    img.setAttribute('alt', '');
    img.setAttribute('aria-hidden', 'true');
    img.src = 'assets/emoji/' + NOTIF_ICON + '.svg';
    li.appendChild(img);
    var span = document.createElement('span');
    span.className = 'upd__text';
    span.textContent = tGender('update_notif_line');
    li.appendChild(span);
    /* the line looks like the notes, and a tap takes him to APEX's own
       notification switch instead of making him hunt for it */
    li.addEventListener('click', function () {
      try { bridge.openNotifSettings(); } catch (e) {}
    });
    ul.appendChild(li);
    ul.hidden = false;
  }

  function renderNotes(notes) {
    var ul = document.getElementById('updateNotes');
    if (!ul) return;
    ul.innerHTML = '';
    if (!notes || !notes.length) { ul.hidden = true; return; }
    for (var i = 0; i < notes.length; i++) {
      var n = notes[i];
      var item = (n && typeof n === 'object') ? n : { emoji: '', text: String(n == null ? '' : n) };
      var li = document.createElement('li');
      li.setAttribute('dir', 'auto');
      if (item.emoji) {
        li.className = 'has-emoji';
        var img = document.createElement('img');
        img.className = 'upd__emoji';
        img.setAttribute('alt', '');
        img.setAttribute('aria-hidden', 'true');
        img.src = 'assets/emoji/' + item.emoji + '.svg';
        li.appendChild(img);
      }
      var span = document.createElement('span');
      span.className = 'upd__text';
      span.textContent = item.text;
      li.appendChild(span);
      ul.appendChild(li);
    }
    ul.hidden = false;
  }

  /* ---------------- transport ----------------
     In the Android shell a native GET is used (no CORS, no WebView
     quirks); in a browser it is a plain fetch. Both resolve text. */
  var nativeWaiters = {};
  function nativeGet(url) {
    var bridge = global.AndroidBridge;
    if (!bridge || typeof bridge.httpGet !== 'function') return null;
    return new Promise(function (resolve, reject) {
      var token = 'u' + Date.now() + Math.floor(Math.random() * 1e6);
      var done = false;
      nativeWaiters[token] = function (ok, body) {
        if (done) return;
        done = true;
        delete nativeWaiters[token];
        if (ok) resolve(body); else reject(new Error('native http failed'));
      };
      setTimeout(function () {
        if (done) return;
        done = true;
        delete nativeWaiters[token];
        reject(new Error('timeout'));
      }, TIMEOUT);
      try { bridge.httpGet(url, token); }
      catch (e) { done = true; delete nativeWaiters[token]; reject(e); }
    });
  }
  /* called by the Android shell when the native GET is done */
  global.OMHUpdateNativeResult = function (token, ok, body) {
    var cb = nativeWaiters[token];
    if (cb) cb(!!ok, body);
  };

  function parseRelease(text) { return typeof text === 'string' ? JSON.parse(text) : text; }
  function loadRelease(url, fetchImpl, current) {
    if (fetchImpl) return doFetch(url, fetchImpl).then(parseRelease);
    var viaNative = nativeGet(url);
    function fromPage() { return doFetch(url, global.fetch).then(parseRelease); }
    if (!viaNative) return fromPage();
    return viaNative.then(function (text) {
      var rel = parseRelease(text);
      if (!rel || rel.draft || rel.prerelease || !isNewer(rel.tag_name || rel.name, current) ||
          notesFrom(rel.body).length || !global.fetch) return rel;
      return fromPage().then(function (again) {
        if (again && rel.tag_name && again.tag_name === rel.tag_name && !again.draft &&
            !again.prerelease && notesFrom(again.body).length) rel.body = again.body;
        return rel;
      }).catch(function () { return rel; });
    }, fromPage);
  }

  function doFetch(url, f) {
    if (!f) return Promise.reject(new Error('no fetch'));
    var ctrl = null, timer = null;
    var opts = { method: 'GET', headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' };
    try { if (global.AbortController) { ctrl = new AbortController(); opts.signal = ctrl.signal; } } catch (e) {}
    var req = Promise.resolve(f(url, opts));
    return new Promise(function (resolve, reject) {
      timer = setTimeout(function () {
        try { if (ctrl) ctrl.abort(); } catch (e) {}
        reject(new Error('timeout'));
      }, TIMEOUT);
      req.then(function (res) {
        if (!res || !res.ok) throw new Error('http ' + (res ? res.status : '?'));
        return res.text();
      }).then(function (text) {
        clearTimeout(timer);
        resolve(text);
      }).catch(function (err) {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  /* Skipping the card silences it for this launch only. There is no stored
     dismissal: while a newer release exists the card comes back on every
     launch until the user installs it. */

  /* ---------------- the page ----------------
     A page of its own, not a card: it fades in over whatever is on screen
     after the intro, and "بعدين" fades it back out. Nothing blocks the app -
     no network, a timeout or a broken payload simply never opens it. */
  var hideTimer = null;

  function pageEl() { return document.getElementById('updatePage'); }

  /* the same two characters the account screens use, one per gender, so the
     page reads identically for both */
  function paintPicture() {
    var img = document.getElementById('updatePic');
    if (!img) return;
    var female = false;
    try { female = !!(global.OMH && global.OMH.state && global.OMH.state.gender === 'f'); } catch (e) {}
    var src = female ? 'assets/models/female-verified.png' : 'assets/models/male-verified.png';
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
  }

  function show(version, notes) {
    var el = pageEl();
    if (!el) return;
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }   /* a page that is up stays up */
    var ver = document.getElementById('updateVer');
    if (ver) ver.textContent = t('version_chip', { v: version });
    paintPicture();
    /* what changed, as the short headings, right under the version */
    renderNotes(notes);
    notifReminder();
    /* a new version starts clean: no leftover line, no stuck button */
    setStatus('');
    setBusy(false);
    el.setAttribute('data-version', version);
    el.hidden = false;
    void el.offsetWidth;
    el.classList.add('is-on');
    notifyShade(version);
  }

  /* The approved notification: one Android notification per found version.
     The shell draws it; the wording comes from the table so it follows the
     language the app is running in. */
  var notified = '';
  function notifyShade(version) {
    if (version === notified) return;
    notified = version;
    try {
      var bridge = window.AndroidBridge;
      if (bridge && typeof bridge.notifyUpdate === 'function') {
        bridge.notifyUpdate(version, t('notif_title'), t('notif_body'), t('notif_action'));
      }
    } catch (ignored) {}
  }
  function hide() {
    var el = pageEl();
    if (!el) return;
    el.classList.remove('is-on');
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      hideTimer = null;
      el.hidden = true;
      setStatus('');
      renderNotes([]);
    }, 320);
  }
  function openDownload() {
    var url = last.url;
    if (!isReleaseUrl(url)) return false;
    try {
      if (global.AndroidBridge && typeof global.AndroidBridge.openReleaseUrl === 'function') {
        if (!global.AndroidBridge.openReleaseUrl(url)) { setStatus(t('update_failed')); return false; }
      } else {
        var a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 0);
      }
      hide();
      return true;
    } catch (e) { return false; }
  }
  function dismiss() {
    /* session only - nothing is written down, so the next launch asks again */
    hide();
  }

  /* ---------------- download in browser ---------------- */
  function setStatus(text) {
    var el = document.getElementById('updateStatus');
    if (el) el.textContent = text || '';
  }
  function setBusy(busy, label) {
    var go = document.getElementById('updateBtn');
    if (!go) return;
    go.disabled = !!busy;
    go.textContent = busy ? (label || t('update_downloading')) : t('update_btn');
  }

  /* the language changed while the card is up: redraw it in the new one */
  function refresh() {
    var el = pageEl();
    if (!el || el.hidden || !last.latest) return;
    var ver = document.getElementById('updateVer');
    if (ver) ver.textContent = t('version_chip', { v: last.latest });
    renderNotes(last.notes);
    setBusy(false);
  }

  /* In the Android shell the APK is downloaded here and handed straight to the
     system installer, which owns the install and asks the user itself: no
     PackageInstaller session, no install permission. In a browser there is
     nothing to install, so the APK link opens. */
  function install() {
    var url = last.url;
    if (!isReleaseUrl(url)) return false;
    var bridge = global.AndroidBridge;
    if (bridge && typeof bridge.installApk === 'function' && /[.]apk$/i.test(url)) {
      setStatus('');
      setBusy(true, t('update_downloading'));
      try { bridge.installApk(url); }
      catch (e) { setBusy(false); setStatus(t('update_failed')); }
      return true;
    }
    return openDownload();
  }

  /* called by the shell */
  global.OMHInstallProgress = function (pct) {
    var n = Math.max(0, Math.min(100, parseInt(pct, 10) || 0));
    setBusy(true, t('update_downloading') + ' ' + n + '%');
  };
  global.OMHInstallResult = function (status) {
    if (status === 'started') { setBusy(false); hide(); return; }
    setBusy(false);
    setStatus(status === 'failed' ? t('update_failed') : '');
  };

  /* called by the shell */
  global.OMHInstallProgress = function (pct) {
    var n = Math.max(0, Math.min(100, parseInt(pct, 10) || 0));
    setBusy(true, t('update_downloading') + ' ' + n + '%');
  };
  global.OMHInstallResult = function (status) {
    if (status === 'started') {
      setBusy(false);
      hide();
      return;
    }
    setBusy(false);
    setStatus(status === 'need_permission' ? t('update_need_perm') : t('update_failed'));
  };

  function wire() {
    var go = document.getElementById('updateBtn');
    var later = document.getElementById('updateLater');
    if (go) go.addEventListener('click', function () { install(); });
    if (later) later.addEventListener('click', function () { dismiss(); });
  }

  /* ---------------- the check ---------------- */
  function check(opts) {
    opts = opts || {};
    if (pending && !opts.force) return pending;
    if (checked && !opts.force) return Promise.resolve(last);
    checked = true;

    var current = opts.current || installed();
    pending = loadRelease(opts.api || API, opts.fetchImpl, current).then(function (rel) {
      var tag = String((rel && (rel.tag_name || rel.name)) || '');
      var latest = tag.replace(/^v/i, '').trim();
      last = { status: 'current', tag: tag, latest: latest, url: pickUrl(rel), current: current, notes: notesFrom(rel && rel.body) };
      if (!rel || !latest || rel.draft || rel.prerelease) { last.status = 'none'; hide(); return last; }
      if (!isNewer(latest, current)) { hide(); return last; }
      last.status = 'new';
      show(latest, last.notes);
      return last;
    }).catch(function (err) {
      last = { status: 'error', tag: '', latest: '', url: '', current: current, notes: [], error: String((err && err.message) || err) };
      return last;
    });

    pending.then(function () { pending = null; }, function () { pending = null; });
    return pending;
  }

  /* The shell posts the drawer notice from its own daily check too, with no
     page running, so it keeps the wording the page last handed it: that way a
     background notice reads in the language the app is set to. */
  function saveWording() {
    try {
      var bridge = global.AndroidBridge;
      if (bridge && typeof bridge.saveNotifWording === 'function') {
        bridge.saveNotifWording(t('notif_title'), t('notif_body'), t('notif_action'));
      }
    } catch (ignored) {}
  }

  /* once per launch, after the first real screen is up */
  function maybeCheck() {
    if (checked) return;
    saveWording();
    check().catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();

  global.OMHUpdate = {
    show: show,
    hide: hide,
    visible: function () {
      var el = pageEl();
      return !!(el && !el.hidden);
    },
    check: check,
    maybeCheck: maybeCheck,
    openDownload: openDownload,
    install: install,
    refresh: refresh,
    dismiss: dismiss,
    state: function () { return last; },
    isNewer: isNewer,
    compare: compare,
    parse: parse,
    installed: installed,
    notesFrom: notesFrom,
    API: API
  };
})(window);
