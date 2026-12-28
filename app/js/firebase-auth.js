(function (global) {
  'use strict';
  var seq = 0;
  var waiters = Object.create(null);

  function failure(code) {
    var err = new Error(code);
    err.code = code;
    return err;
  }

  global.OMHFirebaseResult = function (id, code, uid, email, name, verified, detail) {
    var callback = waiters[id];
    if (callback) callback(code, uid, email, name, verified, detail);
  };

  function bridge() {
    var b = global.AndroidBridge;
    return b && typeof b.firebaseAuth === 'function' ? b : null;
  }

  /* one round trip to the account service: login, create, reset, verify, vstatus */
  function call(action, email, password, locale) {
    var b = bridge();
    if (!b) return Promise.reject(failure('AUTH_UNAVAILABLE'));
    return new Promise(function (resolve, reject) {
      var id = 'fb_' + (++seq);
      function finish(code, uid, accountEmail, name, verified, detail) {
        if (!waiters[id]) return;
        delete waiters[id];
        clearTimeout(timer);
        /* the shell names the real reason it failed; keep it on the error so
           the screen can say it instead of a generic retry line */
        if (code) { var failed = failure(code); failed.detail = typeof detail === 'string' ? detail : ''; reject(failed); }
        else if (action === 'reset' || action === 'verify') resolve({});
        else if (typeof uid === 'string' && uid && typeof accountEmail === 'string' &&
                 accountEmail && (action === 'google' || accountEmail.toLowerCase() === email.toLowerCase())) {
          resolve({ uid: uid, email: accountEmail, name: typeof name === 'string' ? name : '',
                    verified: !!verified });
        }
        else reject(failure('AUTH_BAD_RESPONSE'));
      }
      waiters[id] = finish;
      var timer = setTimeout(function () { finish('AUTH_NETWORK'); },
        action === 'google' ? 300000 : (action === 'verify' || action === 'vstatus' ? 24000 : 18000));
      try {
        if (action === 'google') b.googleSignIn(id);
        else b.firebaseAuth(id, action, email, password || '', locale || 'en');
      }
      catch (err) { finish('AUTH_NETWORK'); }
    });
  }

  /* changing a password needs two passwords, so it has its own bridge method */
  function callUpdate(action, email, first, second) {
    var b = global.AndroidBridge;
    if (!b || typeof b.firebaseUpdate !== 'function') return Promise.reject(failure('AUTH_UNAVAILABLE'));
    return new Promise(function (resolve, reject) {
      var id = 'fb_' + (++seq);
      function finish(code) {
        if (!waiters[id]) return;
        delete waiters[id];
        clearTimeout(timer);
        if (code) reject(failure(code)); else resolve({});
      }
      waiters[id] = finish;
      var timer = setTimeout(function () { finish('AUTH_NETWORK'); }, 24000);
      try { b.firebaseUpdate(id, action, email, first || '', second || ''); }
      catch (err) { finish('AUTH_NETWORK'); }
    });
  }

  function isCredentialError(error) {
    return ['EMAIL_NOT_FOUND', 'INVALID_PASSWORD', 'INVALID_LOGIN_CREDENTIALS',
            'INVALID_EMAIL', 'AUTH_INVALID_LOGIN'].indexOf(error && error.code) >= 0;
  }

  global.OMHFirebase = {
    isCredentialError: isCredentialError,
    create: function (email, password) { return call('create', email, password); },
    signIn: function (email, password) { return call('login', email, password); },
    google: function () { return call('google'); },
    /* sends the "verify your email" mail; the account must already exist */
    sendVerify: function (email, password) { return call('verify', email, password); },
    /* asks the account service whether the address is confirmed yet */
    verifyStatus: function (email, password) {
      return call('vstatus', email, password).then(function (r) { return !!r.verified; });
    },
    changePassword: function (email, current, next) { return callUpdate('chpw', email, current, next); },
    /* verification without a password: the shell holds the session token */
    verifyNow: function (email, pw) {
      var viaPassword = function () {
        if (!pw) return Promise.resolve('unknown');
        return call('vstatus', email, pw).then(function (r) { return r && r.verified ? 'true' : 'false'; },
                                                 function () { return 'unknown'; });
      };
      return new Promise(function (resolve) {
        var b = global.AndroidBridge;
        if (!b || typeof b.verifyStatus !== 'function') return resolve('unknown');
        var id = 'fb_' + String(Math.floor(Math.random() * 1000000000));
        var timer = setTimeout(function () { delete global.OMHVerifyStatus; resolve('unknown'); }, 12000);
        global.OMHVerifyStatus = function (rid, state) {
          if (rid !== id) return;
          clearTimeout(timer); delete global.OMHVerifyStatus; resolve(state || 'unknown');
        };
        try { b.verifyStatus(id); } catch (e) { clearTimeout(timer); resolve('unknown'); }
      }).then(function (state) {
        /* no session in the shell (a plain browser, or after a restart): fall
           back to asking with the password we still hold, if we hold one */
        return state === 'unknown' ? viaPassword() : state;
      });
    },
    resendNow: function () {
      return new Promise(function (resolve, reject) {
        var b = global.AndroidBridge;
        if (!b || typeof b.resendVerify !== 'function') return reject(new Error('NO_BRIDGE'));
        var id = 'fb_' + String(Math.floor(Math.random() * 1000000000));
        var timer = setTimeout(function () { delete global.OMHVerifySent; reject(new Error('TIMEOUT')); }, 15000);
        global.OMHVerifySent = function (rid, code) {
          if (rid !== id) return;
          clearTimeout(timer); delete global.OMHVerifySent;
          code ? reject(new Error(code)) : resolve();
        };
        try { b.resendVerify(id); } catch (e) { clearTimeout(timer); reject(e); }
      });
    },
    clearGoogleSession: function () {
      try { if (global.AndroidBridge && typeof global.AndroidBridge.clearGoogleSession === 'function') global.AndroidBridge.clearGoogleSession(); }
      catch (ignored) {}
    },
    requestReset: function (email, locale) {
      return call('reset', email, '', locale).catch(function (err) {
        if (err.code !== 'EMAIL_NOT_FOUND') throw err;
      });
    }
  };
})(window);
