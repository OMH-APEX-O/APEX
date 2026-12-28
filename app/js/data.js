/* ============================================================
   APEX - data module (stage 1)
   ------------------------------------------------------------
   Every read/write the app makes goes through this object, and
   every method is async on purpose. Stage 1 stores data in
   localStorage on the device. To move to a server later, write a
   second implementation with the same method names (fetch calls)
   and point OMHData.backend at it — no UI code changes.

   Contract (all methods return Promises):
     findUserByEmail(email)        -> user | null
     getUserById(id)               -> user | null
     createUser({name,email,password}) -> user   (password = hash string)
     updateUserPassword(id, hash)  -> user | null
     deleteUser(id)                -> bool
     getLang() / setLang(code)     -> the language chosen on this device
     setUserLang(id, code)         -> user | null   (the language travels with the account)
     setUserName(id, name)         -> user | null
     setUserVerified(id, bool)     -> user | null
     getUpdateDismissed()          -> version the user said "later" to
     setUpdateDismissed(version)   -> version
     getSession()                  -> {userId, startedAt} | null
     setSession({userId})          -> session
     clearSession()                -> true
     stats()                       -> {users:number, backend:string}
   User shape: {id, name, email, password, createdAt}
   ============================================================ */
(function (global) {
  'use strict';

  var KEY = 'omh.app.v1';

  function blank() {
    return { version: 1, users: [], session: null, lang: '' };
  }

  function readRaw() {
    try {
      var raw = global.localStorage.getItem(KEY);
      if (!raw) return blank();
      var db = JSON.parse(raw);
      if (!db || !Array.isArray(db.users)) return blank();
      if (!db.session || typeof db.session !== 'object') db.session = null;
      return db;
    } catch (e) {
      return blank();
    }
  }

  function writeRaw(db) {
    global.localStorage.setItem(KEY, JSON.stringify(db));
  }

  function norm(email) {
    return String(email || '').trim().toLowerCase();
  }

  function makeId() {
    var rnd = '';
    var chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var i = 0; i < 10; i++) rnd += chars.charAt(Math.floor(Math.random() * chars.length));
    return 'u_' + Date.now().toString(36) + rnd;
  }

  function publicUser(u) {
    if (!u) return null;
    return { id: u.id, name: u.name, email: u.email, createdAt: u.createdAt, lang: u.lang || '',
             gender: u.gender || '', cover: u.cover || '', avatar: u.avatar || '',
             coverOrig: u.coverOrig || '', avatarOrig: u.avatarOrig || '',
             cloudLinked: !!u.firebaseUid, emailVerified: !!u.emailVerified, google: !!u.google };
  }

  var LocalBackend = {
    findUserByEmail: function (email) {
      var db = readRaw(), e = norm(email);
      for (var i = 0; i < db.users.length; i++) {
        if (norm(db.users[i].email) === e) return db.users[i];
      }
      return null;
    },
    getUserById: function (id) {
      var db = readRaw();
      for (var i = 0; i < db.users.length; i++) {
        if (db.users[i].id === id) return db.users[i];
      }
      return null;
    },
    createUser: function (input) {
      var db = readRaw();
      var email = norm(input.email);
      for (var i = 0; i < db.users.length; i++) {
        if (norm(db.users[i].email) === email) {
          var err = new Error('EMAIL_TAKEN');
          err.code = 'EMAIL_TAKEN';
          throw err;
        }
      }
      var user = {
        id: makeId(),
        name: String(input.name || '').trim(),
        email: email,
        password: String(input.password || ''),
        createdAt: new Date().toISOString(),
        lang: String(input.lang || ''),
        gender: String(input.gender || '')
      };
      db.users.push(user);
      writeRaw(db);
      return user;
    },
    updateUserPassword: function (id, hash) {
      var db = readRaw();
      for (var i = 0; i < db.users.length; i++) {
        if (db.users[i].id === id) {
          db.users[i].password = String(hash || '');
          db.users[i].passwordChangedAt = new Date().toISOString();
          writeRaw(db);
          return db.users[i];
        }
      }
      return null;
    },
    deleteUser: function (id) {
      var db = readRaw(), before = db.users.length;
      db.users = db.users.filter(function (u) { return u.id !== id; });
      if (db.session && db.session.userId === id) db.session = null;
      writeRaw(db);
      return db.users.length < before;
    },
    getFirebaseProfile: function (input) {
      var db = readRaw(), uid = input.uid, email = norm(input.email), user = null;
      if (typeof uid !== 'string' || !uid || !email) throw new Error('INVALID_PROFILE');
      for (var i = 0; i < db.users.length; i++) {
        if (db.users[i].firebaseUid === uid) { user = db.users[i]; break; }
      }
      if (!user && input.legacyId) {
        for (var j = 0; j < db.users.length; j++) {
          var c = db.users[j];
          if (c.id === input.legacyId && !c.firebaseUid && norm(c.email) === email) {
            user = c;
            break;
          }
        }
      }
      if (!user) {
        user = { id: makeId(), createdAt: new Date().toISOString(),
                 name: String(input.name || email.split('@')[0]), lang: input.lang || '' };
        db.users.push(user);
      }
      user.firebaseUid = uid;
      user.email = email;
      user.emailVerified = !!input.verified;
      /* how this account signs in: a Google account's address is confirmed by
         Google itself, and the app must not invite it to confirm again */
      if (input.google) user.google = true; else delete user.google;
      if (input.gender === 'm' || input.gender === 'f') user.gender = input.gender;
      delete user.password;
      delete user.passwordChangedAt;
      writeRaw(db);
      return publicUser(user);
    },
    findLegacyByEmail: function (email) {
      var e = norm(email);
      var users = readRaw().users;
      for (var i = 0; i < users.length; i++) {
        var user = users[i];
        if (!user.firebaseUid && user.password && norm(user.email) === e) return user;
      }
      return null;
    },
    getSession: function () {
      var db = readRaw();
      return db.session && db.session.userId ? db.session : null;
    },
    setSession: function (input) {
      var db = readRaw();
      db.session = { userId: input.userId, startedAt: new Date().toISOString() };
      writeRaw(db);
      return db.session;
    },
    clearSession: function () {
      var db = readRaw();
      db.session = null;
      writeRaw(db);
      return true;
    },
    getLang: function () {
      var db = readRaw();
      return db.lang || '';
    },
    setLang: function (code) {
      var db = readRaw();
      db.lang = String(code || '');
      writeRaw(db);
      return db.lang;
    },
    setUserAvatar: function (id, dataUrl, source) {
      var db = readRaw();
      for (var i = 0; i < db.users.length; i++) {
        if (db.users[i].id === id) {
          if (dataUrl) db.users[i].avatar = String(dataUrl);
          else delete db.users[i].avatar;
          if (dataUrl && source) db.users[i].avatarOrig = String(source);
          else if (!dataUrl) delete db.users[i].avatarOrig;
          writeRaw(db);
          return publicUser(db.users[i]);
        }
      }
      return null;
    },
    setUserCover: function (id, dataUrl, source) {
      var db = readRaw();
      for (var i = 0; i < db.users.length; i++) {
        if (db.users[i].id === id) {
          if (dataUrl) db.users[i].cover = String(dataUrl);
          else delete db.users[i].cover;
          if (dataUrl && source) db.users[i].coverOrig = String(source);
          else if (!dataUrl) delete db.users[i].coverOrig;
          writeRaw(db);
          return publicUser(db.users[i]);
        }
      }
      return null;
    },
    setUserName: function (id, name) {
      var db = readRaw();
      for (var i = 0; i < db.users.length; i++) {
        if (db.users[i].id === id) {
          db.users[i].name = String(name || '').trim();
          writeRaw(db);
          return publicUser(db.users[i]);
        }
      }
      return null;
    },
    setUserVerified: function (id, value) {
      var db = readRaw();
      for (var i = 0; i < db.users.length; i++) {
        if (db.users[i].id === id) {
          db.users[i].emailVerified = !!value;
          writeRaw(db);
          return publicUser(db.users[i]);
        }
      }
      return null;
    },
    setUserGender: function (id, value) {
      var db = readRaw();
      for (var i = 0; i < db.users.length; i++) {
        if (db.users[i].id === id) {
          db.users[i].gender = (value === 'm' || value === 'f') ? value : '';
          writeRaw(db);
          return publicUser(db.users[i]);
        }
      }
      return null;
    },
    setUserLang: function (id, code) {
      var db = readRaw();
      for (var i = 0; i < db.users.length; i++) {
        if (db.users[i].id === id) {
          db.users[i].lang = String(code || '');
          writeRaw(db);
          return publicUser(db.users[i]);
        }
      }
      return null;
    },
    getUpdateDismissed: function () {
      var db = readRaw();
      return db.updateDismissed || '';
    },
    setUpdateDismissed: function (version) {
      var db = readRaw();
      db.updateDismissed = String(version || '');
      writeRaw(db);
      return db.updateDismissed;
    },
    stats: function () {
      var db = readRaw();
      return { users: db.users.length, backend: 'local' };
    }
  };

  /* wrap a synchronous backend into the async contract */
  function wrap(backend, label) {
    var api = { backend: label };
    Object.keys(backend).forEach(function (name) {
      api[name] = function () {
        var args = arguments;
        return new Promise(function (resolve, reject) {
          try { resolve(backend[name].apply(null, args)); }
          catch (e) { reject(e); }
        });
      };
    });
    /* never hand out the raw password hash */
    var rawFind = api.findUserByEmail;
    api.findUserByEmail = function (email) {
      return rawFind(email).then(function (u) { return u ? publicUser(u) : null; });
    };
    var rawGet = api.getUserById;
    api.getUserById = function (id) {
      return rawGet(id).then(function (u) { return u ? publicUser(u) : null; });
    };
    return api;
  }

  var OMHData = wrap(LocalBackend, 'local');

  /* used only by the auth module, which needs the stored hash */
  OMHData._rawUserByEmail = function (email) {
    return new Promise(function (resolve) {
      try { resolve(LocalBackend.findUserByEmail(email)); }
      catch (e) { resolve(null); }
    });
  };
  OMHData._rawUserById = function (id) {
    return new Promise(function (resolve) {
      try { resolve(LocalBackend.getUserById(id)); }
      catch (e) { resolve(null); }
    });
  };

  /* everything this app keeps on the phone lives under one key; deleting the
     account removes the whole key, not just the user row */
  OMHData.wipeAll = function () {
    try { global.localStorage.removeItem(KEY); return true; } catch (e) { return false; }
  };

  global.OMHData = OMHData;
  if (typeof module !== 'undefined' && module.exports) module.exports = OMHData;
})(typeof window !== 'undefined' ? window : globalThis);
