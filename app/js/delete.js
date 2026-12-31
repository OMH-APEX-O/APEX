/* ============================================================
   APEX - delete account (0.3.22)
   ------------------------------------------------------------
   profile -> full-bleed confirm -> reasons -> farewell.
   The confirm and farewell screens show the model that matches the
   account's gender, centred, fading into black.

   A Google account is deleted from Firebase with the Google idToken
   the shell kept at sign-in; an email account loses its local record.
   ============================================================ */
(function (global) {
  'use strict';

  /* value -> [label key, note key or '' ] ; privacy and other carry no note */
  var REASONS = [
    ['not_needed', 'reason_not_needed', 'note_not_needed'],
    ['not_expected', 'reason_not_expected', 'note_not_expected'],
    ['other_app', 'reason_other_app', 'note_other_app'],
    ['not_suitable', 'reason_not_suitable', 'note_not_suitable'],
    ['slow', 'reason_slow', 'note_slow'],
    ['privacy', 'reason_privacy', ''],
    ['other', 'reason_other', '']
  ];

  var picked = '';
  var busy = false;
  /* the shell keeps the account's token only while the app is running: after a
     restart it has none, and an email account then has to prove itself with
     its password before the account can be deleted */
  var askPassword = false;

  function $(id) { return document.getElementById(id); }
  function t(key) { return global.OMH ? global.OMH.t(key) : key; }

  function isGoogleAccount() {
    var u = global.OMH && global.OMH.state && global.OMH.state.user;
    if (!u) return false;
    try {
      /* the public lookup hides the stored hash; the raw one is what tells us
         whether this account ever had a password */
      if (global.OMHData._rawUserByEmail) {
        var raw = global.OMHData._rawUserByEmail(u.email);
        if (raw && raw.then) return raw.then(function (u2) { return !u2 || !u2.password; });
        return !raw || !raw.password;
      }
      return false;
    } catch (e) { return false; }
  }

  function paintPhotos() {
    var female = global.OMH && global.OMH.state && global.OMH.state.gender === 'f';
    var model = female ? 'female' : 'male';
    var confirm = $('confirmModel'), done = $('deletedModel');
    if (confirm) confirm.src = 'assets/models/' + model + '-ask.jpg';
    if (done) done.src = 'assets/models/' + model + '-bye.jpg';
  }

  function clearNote() {
    var notes = document.querySelectorAll('.reason-note');
    Array.prototype.forEach.call(notes, function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
  }

  function buildReasons() {
    var host = $('reasonList');
    if (!host) return;
    host.innerHTML = '';
    REASONS.forEach(function (row) {
      var value = row[0], labelKey = row[1], noteKey = row[2];
      var label = document.createElement('label');
      label.className = 'reason';
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'reason';
      input.value = value;
      var text = document.createElement('span');
      text.textContent = t(labelKey);
      var dot = document.createElement('span');
      dot.className = 'del__dot';
      label.appendChild(input);
      label.appendChild(text);
      label.appendChild(dot);
      input.addEventListener('change', function () { choose(value, noteKey); });
      label.addEventListener('click', function () { choose(value, noteKey); });
      host.appendChild(label);
    });
  }

  /* the note belongs to the picked reason only, right under its row */
  function choose(value, noteKey) {
    picked = value;
    clearNote();
    var rows = document.querySelectorAll('#reasonList .reason');
    Array.prototype.forEach.call(rows, function (row) {
      var input = row.querySelector('input');
      row.classList.toggle('is-on', !!input && input.value === value);
    });
    if (noteKey) {
      var label = document.querySelector('#reasonList input[value="' + value + '"]');
      var row = label ? label.closest('.reason') : null;
      if (row && row.parentNode) {
        var note = document.createElement('p');
        note.className = 'reason-note';
        note.textContent = t(noteKey);
        row.parentNode.insertBefore(note, row.nextSibling);
      }
    }
    var other = $('reasonOtherField');
    if (other) other.hidden = value !== 'other';
    var err = $('reasonError');
    if (err) err.hidden = true;
  }

  function paint() {
    paintPhotos();
    buildReasons();
    var profileLine = $('profileGoogleLine');
    if (profileLine) profileLine.textContent = t('reason_google_note');
    var profileBtn = $('btnDeleteAccount');
    if (profileBtn) profileBtn.textContent = t('delete_account');
    var google = $('reasonGoogle');
    if (google) google.textContent = t('reason_google_note');
    var submit = $('reasonDelete');
    if (submit) submit.textContent = t('delete_account');
    var cTitle = $('confirmTitle'), cBody = $('confirmBody');
    if (cTitle) cTitle.textContent = t('delete_confirm_title');
    if (cBody) cBody.textContent = t('delete_confirm_body');
    var yes = $('confirmYes'), no = $('confirmNo');
    if (yes) yes.textContent = t('delete_yes');
    if (no) no.textContent = t('delete_no');
    var rTitle = $('reasonTitle'), rSub = $('reasonSub');
    if (rTitle) rTitle.textContent = t('delete_reason_title');
    if (rSub) rSub.textContent = t('delete_reason_sub');
    var dTitle = $('deletedTitle'), dBody = $('deletedBody'), dOk = $('deletedOk');
    if (dTitle) dTitle.textContent = t('delete_done');
    if (dBody) dBody.textContent = t('delete_done_body');
    if (dOk) dOk.textContent = t('delete_done_ok');
    var other = $('reasonOther');
    if (other) other.setAttribute('placeholder', t('del_free_label'));
  }

  function openConfirm() {
    if (!global.OMH || !global.OMH.state.user) return;
    picked = '';
    askPassword = false;
    var pwField = $('reasonPasswordField');
    if (pwField) pwField.hidden = true;
    var pwInput = $('reasonPassword');
    if (pwInput) pwInput.value = '';
    paint();
    clearNote();
    var other = $('reasonOther');
    if (other) other.value = '';
    var wrap = $('reasonOtherField');
    if (wrap) wrap.hidden = true;
    var err = $('reasonError');
    if (err) err.hidden = true;
    global.OMH.show('confirm');
  }

  /* Firebase deletes an account only with a fresh credential: a Google token
     from sign-in time goes stale, and a delete with a stale one comes back
     refused. Sign in once more first, so the delete carries a live token. */
  function freshGoogleToken() {
    return new Promise(function (resolve) {
      var googleAccount = isGoogleAccount();
      Promise.resolve(googleAccount).then(function (isGoogle) {
        if (!isGoogle || !global.OMHFirebase || typeof global.OMHFirebase.google !== 'function') return resolve(false);
        global.OMHFirebase.google().then(function () { resolve(true); }, function () { resolve(false); });
      }, function () { resolve(false); });
    });
  }

  function deleteRemoteRecord() {
    return new Promise(function (resolve, reject) {
      var bridge = global.AndroidBridge;
      if (!bridge || typeof bridge.deleteAccount !== 'function') return resolve('');
      var id = 'fb_' + String(Math.floor(Math.random() * 1000000000));
      var timer = setTimeout(function () {
        delete global.OMHDeleteResult;
        reject(new Error('DELETE_TIMEOUT'));
      }, 25000);
      global.OMHDeleteResult = function (requestId, code) {
        if (requestId !== id) return;
        clearTimeout(timer);
        delete global.OMHDeleteResult;
        resolve(code || '');
      };
      try { bridge.deleteAccount(id); }
      catch (e) { clearTimeout(timer); delete global.OMHDeleteResult; reject(e); }
    });
  }

  async function submit() {
    if (busy) return;
    var err = $('reasonError');
    if (!picked) {
      if (err) { err.textContent = t('reason_pick'); err.hidden = false; }
      return;
    }
    if (picked === 'other') {
      var other = $('reasonOther');
      if (other && !other.value.trim()) {
        if (err) { err.textContent = t('reason_write'); err.hidden = false; }
        return;
      }
    }
    busy = true;
    var btn = $('reasonDelete');
    if (btn) btn.disabled = true;
    try {
      /* an email account whose token the shell no longer holds proves itself
         with its password first; signing in here puts a fresh token back */
      if (askPassword) {
        var pwEl = $('reasonPassword');
        var pw = pwEl ? pwEl.value : '';
        if (!pw) {
          if (err) { err.textContent = t('del_password_why'); err.hidden = false; }
          return;
        }
        try { await global.OMHFirebase.signIn(global.OMH.state.user.email, pw); }
        catch (signInError) {
          if (err) { err.textContent = t('cloud_login_invalid'); err.hidden = false; }
          return;
        }
      }
      /* the account record has to go, whichever way he signed in */
      await freshGoogleToken();
      var code = await deleteRemoteRecord();
      if (code === 'NO_SESSION') {
        var google = await isGoogleAccount();
        if (!google && !askPassword) {
          askPassword = true;
          var field = $('reasonPasswordField');
          if (field) field.hidden = false;
          if (err) { err.textContent = t('del_password_why'); err.hidden = false; }
          var input = $('reasonPassword');
          if (input && input.focus) { try { input.focus(); } catch (ignored) {} }
          return;
        }
        if (err) { err.textContent = t('del_signin_again'); err.hidden = false; }
        return;
      }
      if (code) throw new Error(code);
      /* everything the farewell needs is read and put on the screen BEFORE the
         device is wiped: the picture it shows depends on the profile, and the
         wipe must not be able to take that away mid-render */
      var user = global.OMH.state.user;
      var gender = (global.OMH.state.gender === 'f') ? 'f' : 'm';
      var byeModel = $('deletedModel');
      if (byeModel) byeModel.src = 'assets/models/' + (gender === 'f' ? 'female' : 'male') + '-bye.jpg';
      paint();
      showFarewell();
      /* the farewell is on screen now: clear the device after it, never before */
      var wipe = function () {
        try { if (user) global.OMHData.deleteUser(user.id); } catch (ignored) {}
        try { global.OMHData.clearSession(); } catch (ignored) {}
        try { if (global.OMHData.wipeAll) global.OMHData.wipeAll(); } catch (ignored) {}
        try { if (global.AndroidBridge && global.AndroidBridge.clearDeviceData) global.AndroidBridge.clearDeviceData(); } catch (ignored) {}
        global.OMH.state.user = null;
        try { if (global.OMHFirebase) global.OMHFirebase.clearGoogleSession(); } catch (ignored) {}
      };
      if (global.requestAnimationFrame) global.requestAnimationFrame(function () { global.setTimeout(wipe, 120); });
      else global.setTimeout(wipe, 120);
      checkFarewell(gender);
    } catch (e) {
      if (err) {
        var why = String((e && e.message) || '').slice(0, 60);
        err.textContent = t('del_failed') + (why ? ' (' + why + ')' : '');
        err.hidden = false;
      }
    } finally {
      busy = false;
      if (btn) btn.disabled = false;
    }
  }

  /* the card over the screen that is already open: the screen underneath is
     left alone, so the overlay cannot depend on any screen state */
  function showFarewell() {
    var ov = $('screen-deleted');
    if (!ov) return false;
    ov.hidden = false;
    ov.classList.add('is-active');
    return true;
  }

  function hideFarewell() {
    var ov = $('screen-deleted');
    if (!ov) return;
    ov.classList.remove('is-active');
    ov.hidden = true;
  }

  /* If the farewell somehow is not painted, put a plain one up that cannot
     fail, and write on it what the app thinks its state is. That line is the
     only reason it exists: it turns "still blank" into a readable answer. */
  function checkFarewell(gender) {
    global.setTimeout(function () {
      var el = $('screen-deleted');
      var ok = !!(el && !el.hidden && el.classList.contains('is-active') && el.offsetHeight > 40);
      if (ok) return;
      var h = el ? el.offsetHeight : -1;
      var kids = el ? el.children.length : -1;
      var store = 'no';
      try { store = global.localStorage.getItem('omh.app.v1') ? 'yes' : 'empty'; } catch (e) { store = 'err'; }
      var box = document.createElement('div');
      box.id = 'deletedFallback';
      box.setAttribute('style', 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;' +
        'background:#07070A;display:flex;flex-direction:column;align-items:center;justify-content:center;' +
        'gap:14px;padding:26px;text-align:center;color:#fff;font:16px/1.7 system-ui,sans-serif');
      var h1 = document.createElement('h1');
      h1.textContent = t('delete_done');
      h1.setAttribute('style', 'margin:0;font-size:24px;font-weight:800');
      var p = document.createElement('p');
      p.textContent = t('delete_done_body');
      p.setAttribute('style', 'margin:0;font-size:14px;color:#b9b9c4');
      var b = document.createElement('button');
      b.textContent = t('delete_done_ok');
      b.setAttribute('style', 'margin-top:8px;min-height:50px;padding:0 26px;border-radius:14px;border:0;' +
        'font-weight:800;font-size:16px;color:#241a06;background:linear-gradient(180deg,#f9ecc2,#dcb85f 60%,#a8842f)');
      b.addEventListener('click', function () {
        if (box.parentNode) box.parentNode.removeChild(box);
        global.OMH.state.user = null;
        global.OMH.show('auth');
      });
      var diag = document.createElement('p');
      diag.id = 'deletedDiag';
      diag.setAttribute('style', 'margin:14px 0 0;font-size:11px;line-height:1.6;color:#7d7d88;word-break:break-word');
      diag.textContent = 'v' + (global.OMH.version || '?') +
        ' · screen=' + (global.OMH.state.screen || '-') +
        ' · active=' + (document.querySelectorAll('.screen.is-active').length) +
        ' · h=' + h + ' · kids=' + kids +
        ' · gender=' + (gender || '-') + ' · store=' + store;
      box.appendChild(h1); box.appendChild(p); box.appendChild(b); box.appendChild(diag);
      document.body.appendChild(box);
    }, 450);
  }

  function wire() {
    var del = $('btnDeleteAccount');
    if (del) del.addEventListener('click', openConfirm);
    var yes = $('confirmYes');
    if (yes) yes.addEventListener('click', function () { paint(); global.OMH.show('reason'); });
    var no = $('confirmNo');
    if (no) no.addEventListener('click', function () { global.OMH.show('profile'); });
    var back = $('reasonBack');
    if (back) back.addEventListener('click', function () { global.OMH.show('confirm'); });
    var go = $('reasonDelete');
    if (go) go.addEventListener('click', submit);
    var ok = $('deletedOk');
    if (ok) ok.addEventListener('click', function () {
      hideFarewell();
      global.OMH.state.user = null;
      global.OMH.show('auth');
    });
    paint();
  }

  function back() {
    var screen = global.OMH && global.OMH.state && global.OMH.state.screen;
    if (screen === 'confirm') { global.OMH.show('profile'); return true; }
    if (screen === 'reason') { global.OMH.show('confirm'); return true; }
    if (screen === 'deleted') return true;
    return false;
  }

  global.OMHDelete = { open: openConfirm, back: back, paint: paint, check: checkFarewell, hide: hideFarewell };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})(window);
