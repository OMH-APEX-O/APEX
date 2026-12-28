/* ============================================================
   APEX - password hashing
   ------------------------------------------------------------
   Passwords are never stored. We keep PBKDF2-HMAC-SHA256 with a
   random 16-byte salt per user, written as:
       omh1$pbkdf2-sha256$<iterations>$<salt-b64>$<hash-b64>

   WebCrypto (crypto.subtle) is used when the page runs in a secure
   context (file:// counts). A pure-JS PBKDF2 fallback produces the
   exact same bytes if subtle is missing, so hashes verify on any
   device. Verification uses the iteration count stored in the hash.
   ============================================================ */
(function (global) {
  'use strict';

  var ITERATIONS = 120000;
  var FALLBACK_ITERATIONS = 50000;
  var SCHEME = 'omh1$pbkdf2-sha256$';

  /* ---------- bytes / base64 ---------- */
  function toBytes(str) {
    if (global.TextEncoder) return new global.TextEncoder().encode(str);
    var out = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) out[i] = str.charCodeAt(i) & 0xff;
    return out;
  }

  function b64FromBytes(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    if (typeof global.btoa === 'function') return global.btoa(s);
    return Buffer.from(bytes).toString('base64');
  }

  function bytesFromB64(b64) {
    var s;
    if (typeof global.atob === 'function') s = global.atob(b64);
    else s = Buffer.from(b64, 'base64').toString('binary');
    var out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 0xff;
    return out;
  }

  function randomBytes(n) {
    var out = new Uint8Array(n);
    if (global.crypto && global.crypto.getRandomValues) global.crypto.getRandomValues(out);
    else for (var i = 0; i < n; i++) out[i] = Math.floor(Math.random() * 256);
    return out;
  }

  /* ---------- pure JS SHA-256 ---------- */
  var K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];

  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }

  function sha256(bytes) {
    var l = bytes.length;
    var total = ((l + 9 + 63) >> 6) << 6;
    var buf = new Uint8Array(total);
    buf.set(bytes);
    buf[l] = 0x80;
    var dv = new DataView(buf.buffer);
    var bits = l * 8;
    dv.setUint32(total - 8, Math.floor(bits / 4294967296), false);
    dv.setUint32(total - 4, bits >>> 0, false);

    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var w = new Uint32Array(64);

    for (var off = 0; off < total; off += 64) {
      for (var t = 0; t < 16; t++) w[t] = dv.getUint32(off + t * 4, false);
      for (t = 16; t < 64; t++) {
        var s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        var s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (t = 0; t < 64; t++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
      H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }

    var out = new Uint8Array(32);
    var odv = new DataView(out.buffer);
    for (var i = 0; i < 8; i++) odv.setUint32(i * 4, H[i], false);
    return out;
  }

  function concat(a, b) {
    var out = new Uint8Array(a.length + b.length);
    out.set(a, 0); out.set(b, a.length);
    return out;
  }

  function hmacSha256(key, msg) {
    var k = key.length > 64 ? sha256(key) : key;
    var ipad = new Uint8Array(64), opad = new Uint8Array(64);
    for (var i = 0; i < 64; i++) {
      var b = i < k.length ? k[i] : 0;
      ipad[i] = b ^ 0x36;
      opad[i] = b ^ 0x5c;
    }
    return sha256(concat(opad, sha256(concat(ipad, msg))));
  }

  function pbkdf2Js(passwordBytes, salt, iterations, dkLen) {
    dkLen = dkLen || 32;
    var blocks = Math.ceil(dkLen / 32);
    var out = new Uint8Array(blocks * 32);
    for (var b = 1; b <= blocks; b++) {
      var block = new Uint8Array(salt.length + 4);
      block.set(salt);
      new DataView(block.buffer).setUint32(salt.length, b, false);
      var u = hmacSha256(passwordBytes, block);
      var t = u.slice(0);
      for (var i = 1; i < iterations; i++) {
        u = hmacSha256(passwordBytes, u);
        for (var j = 0; j < 32; j++) t[j] ^= u[j];
      }
      out.set(t, (b - 1) * 32);
    }
    return out.slice(0, dkLen);
  }

  /* ---------- WebCrypto PBKDF2 ---------- */
  function subtleOk() {
    return !!(global.crypto && global.crypto.subtle && global.crypto.subtle.importKey);
  }

  function pbkdf2Subtle(passwordBytes, salt, iterations, dkLen) {
    return global.crypto.subtle
      .importKey('raw', passwordBytes, { name: 'PBKDF2' }, false, ['deriveBits'])
      .then(function (key) {
        return global.crypto.subtle.deriveBits(
          { name: 'PBKDF2', salt: salt, iterations: iterations, hash: 'SHA-256' },
          key, (dkLen || 32) * 8
        );
      })
      .then(function (bits) { return new Uint8Array(bits); });
  }

  var lastMethod = 'none';

  function derive(passwordBytes, salt, iterations, dkLen) {
    if (subtleOk()) {
      return pbkdf2Subtle(passwordBytes, salt, iterations, dkLen).then(function (out) {
        lastMethod = 'webcrypto';
        return out;
      }, function () {
        lastMethod = 'js-fallback';
        return pbkdf2Js(passwordBytes, salt, iterations, dkLen);
      });
    }
    lastMethod = 'js-fallback';
    return Promise.resolve(pbkdf2Js(passwordBytes, salt, iterations, dkLen));
  }

  /* ---------- public ---------- */
  function hashPassword(password, iterations) {
    var iters = iterations || (subtleOk() ? ITERATIONS : FALLBACK_ITERATIONS);
    var salt = randomBytes(16);
    return derive(toBytes(String(password)), salt, iters, 32).then(function (hash) {
      return SCHEME + iters + '$' + b64FromBytes(salt) + '$' + b64FromBytes(hash);
    });
  }

  function verifyPassword(password, stored) {
    return new Promise(function (resolve) {
      try {
        if (!stored || String(stored).indexOf(SCHEME) !== 0) return resolve(false);
        var parts = String(stored).slice(SCHEME.length).split('$');
        var iters = parseInt(parts[0], 10);
        var salt = bytesFromB64(parts[1]);
        var expected = bytesFromB64(parts[2]);
        if (!iters || !salt.length || !expected.length) return resolve(false);
        derive(toBytes(String(password)), salt, iters, expected.length).then(function (actual) {
          if (actual.length !== expected.length) return resolve(false);
          var diff = 0;
          for (var i = 0; i < actual.length; i++) diff |= actual[i] ^ expected[i];
          resolve(diff === 0);
        }, function () { resolve(false); });
      } catch (e) {
        resolve(false);
      }
    });
  }

  function strength(pw) {
    pw = String(pw || '');
    if (pw.length < 8) return { ok: false, reason: 'short' };
    var kinds = 0;
    if (/[a-z]/.test(pw)) kinds++;
    if (/[A-Z]/.test(pw)) kinds++;
    if (/[0-9]/.test(pw)) kinds++;
    if (/[^A-Za-z0-9]/.test(pw)) kinds++;
    return { ok: true, kinds: kinds };
  }

  var OMHAuth = {
    hashPassword: hashPassword,
    verifyPassword: verifyPassword,
    strength: strength,
    iterations: ITERATIONS,
    method: function () { return lastMethod; },
    _internals: { sha256: sha256, hmacSha256: hmacSha256, pbkdf2Js: pbkdf2Js, toBytes: toBytes, b64FromBytes: b64FromBytes }
  };

  global.OMHAuth = OMHAuth;
  if (typeof module !== 'undefined' && module.exports) module.exports = OMHAuth;
})(typeof window !== 'undefined' ? window : globalThis);
