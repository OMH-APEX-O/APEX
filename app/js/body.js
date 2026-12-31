/* ============================================================
   APEX - the body screen: the InBody numbers and the tape
   measurements, computed on the phone. No server, no photo reading.
   ============================================================ */
(function (global) {
  'use strict';

  var KEY = 'apex.body.';
  var PROFILE_KEY = 'apex.body.profile.';
  var state = { readings: [], profile: { height: '', age: '' } };

  function store() {
    try { return global.localStorage; } catch (e) { return null; }
  }
  function userId() {
    var u = (global.OMH && global.OMH.state && global.OMH.state.user) || null;
    return (u && u.id) ? String(u.id) : 'guest';
  }
  function readJSON(key) {
    var s = store();
    var raw = s ? s.getItem(key) : null;
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }
  function writeJSON(key, value) {
    var s = store();
    if (!s) return;
    try { s.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function load() {
    var data = readJSON(KEY + userId());
    state.readings = (data && data.readings) || [];
    var prof = readJSON(PROFILE_KEY + userId()) || {};
    state.profile = { height: prof.height || '', age: prof.age || '' };
    return state.readings;
  }
  function save() { writeJSON(KEY + userId(), { readings: state.readings }); }
  function saveProfile() { writeJSON(PROFILE_KEY + userId(), state.profile); }

  /* ---------------- the maths ----------------
     Everything runs on the phone from numbers he typed. When there is no
     InBody sheet the app uses height, weight and age only. */
  function n(value) {
    var v = Number(value);
    return (value === '' || value === null || value === undefined || isNaN(v)) ? null : v;
  }
  function round1(v) { return Math.round(v * 10) / 10; }

  function estimate(input) {
    var w = n(input.weight), h = n(input.height), a = n(input.age);
    var male = input.gender !== 'f';
    var out = { bodyFat: n(input.bodyFat), muscle: n(input.muscle), water: n(input.water),
                visceral: n(input.visceral), bmr: n(input.bmr) };
    /* which of the five he typed off a sheet, and which the app had to work out */
    var estimated = [];
    var lean = null;

    if (out.bodyFat === null && w && h && a) {
      /* Deurenberg body-fat estimate from BMI, age and gender */
      var bmi = w / Math.pow(h / 100, 2);
      var bf = 1.20 * bmi + 0.23 * a - 10.8 * (male ? 1 : 0) - 5.4;
      if (isFinite(bf)) { out.bodyFat = round1(Math.min(60, Math.max(3, bf))); estimated.push('bodyFat'); }
    }
    if (w && out.bodyFat !== null) lean = w * (1 - out.bodyFat / 100);
    if (out.muscle === null && lean !== null) { out.muscle = round1(lean * (male ? 0.55 : 0.49)); estimated.push('muscle'); }
    if (out.water === null && lean !== null) { out.water = round1(lean * 0.73); estimated.push('water'); }
    if (out.bmr === null && w && h && a) {
      /* Mifflin-St Jeor */
      out.bmr = Math.round(10 * w + 6.25 * h - 5 * a + (male ? 5 : -161));
      estimated.push('bmr');
    }
    out.estimated = estimated;
    return out;
  }

  function num(value, digits) {
    if (value === null || value === undefined || value === '' || isNaN(value)) return '—';
    var s = Number(value).toFixed(digits === undefined ? 1 : digits);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  /* ---------------- reading helpers ---------------- */
  function latest() { return state.readings.length ? state.readings[state.readings.length - 1] : null; }
  function previous() { return state.readings.length > 1 ? state.readings[state.readings.length - 2] : null; }
  function delta(now, before) {
    var a = n(now), b = n(before);
    if (a === null || b === null) return null;
    var d = Math.round((a - b) * 10) / 10;
    return isNaN(d) ? null : d;
  }
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function dateParts(iso) {
    var d = iso ? new Date(iso) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    return { day: d.getDate(), month: MONTHS[d.getMonth()], iso: d.toISOString() };
  }
  function T(key, vars) { return (global.OMH && global.OMH.t) ? global.OMH.t(key, vars) : key; }
  /* the wording that addresses the person follows the account's gender */
  function TG(key, vars) { return (global.OMH && global.OMH.tg) ? global.OMH.tg(key, vars) : T(key, vars); }

  /* one string may mark the words that carry weight with ** ... ** */
  function emphasis(text) {
    var safe = String(text).replace(/[&<>]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c];
    });
    return safe.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }

  /* ---------------- rendering ---------------- */
  function el(id) { return document.getElementById(id); }
  function setText(id, text) { var node = el(id); if (node) node.textContent = text; }
  function setValue(id, text) {
    var node = el(id);
    if (!node) return;
    node.innerHTML = text;
  }
  function unit(value, suffix) {
    if (value === null || value === undefined || value === '') return '—';
    return '<b>' + num(value, String(value).indexOf('.') >= 0 ? 1 : 0) + '</b>'
      + (suffix ? '<span class="u">' + suffix + '</span>' : '');
  }

  function paintHero() {
    var last = latest(), prev = previous();
    var photo = el('bodyHeroPhoto');
    var female = (global.OMH && global.OMH.state && global.OMH.state.gender) === 'f';
    if (photo) photo.setAttribute('src', female ? 'assets/models/female-verified.png' : 'assets/models/male-verified.png');
    var deltaNode = el('bodyDelta');
    if (!last) {
      setText('bodyDate', T('body_no_reading'));
      setText('bodyWeight', '—');
      if (deltaNode) { deltaNode.textContent = ''; deltaNode.hidden = true; }
      return;
    }
    var parts = dateParts(last.date);
    setText('bodyDate', '• ' + T('body_last_reading') + ' · ' + parts.day + ' ' + parts.month);
    setValue('bodyWeight', '<b>' + num(last.weight, String(last.weight).indexOf('.') >= 0 ? 1 : 0) + '</b>'
      + '<span class="body-hero__unit">' + T('body_kg') + '</span>');
    var d = delta(last.weight, prev && prev.weight);
    if (!deltaNode) return;
    if (d === null || d === 0) { deltaNode.hidden = true; return; }
    deltaNode.hidden = false;
    deltaNode.className = 'body-hero__delta ' + (d < 0 ? 'is-down' : 'is-up');
    deltaNode.textContent = (d < 0 ? '▼ ' : '▲ ') + T(d < 0 ? 'body_down' : 'body_up') + ' '
      + num(Math.abs(d)) + ' ' + T('body_kg') + ' ' + T('body_vs_prev');
  }

  function estimatedList(reading) {
    if (!reading) return [];
    if (reading.estimated && reading.estimated.length) return reading.estimated;
    /* readings saved before this existed: the old flag said the whole row was estimated */
    return reading.source === 'estimate' ? ['bodyFat', 'muscle', 'water', 'bmr'] : [];
  }
  function mark(key, list) {
    return list.indexOf(key) >= 0 ? '<span class="body-card__tag">' + T('body_est_tag') + '</span>' : '';
  }
  function paintNumbers() {
    var last = latest() || {};
    var est = estimatedList(last);
    setValue('bodyFat', unit(last.bodyFat, '%') + mark('bodyFat', est));
    setValue('bodyMuscle', unit(last.muscle, T('body_kg')) + mark('muscle', est));
    setValue('bodyWater', unit(last.water, '%') + mark('water', est));
    setValue('bodyVisceral', unit(last.visceral, T('body_level')) + mark('visceral', est));
    setValue('bodyBmr', unit(last.bmr, T('body_kcal_day')) + mark('bmr', est));
    var legend = el('bodyLegend');
    if (legend) legend.hidden = !(est.length);
    var note = el('bodyNoSheet');
    if (note) {
      note.innerHTML = emphasis(TG('body_no_sheet'));
      note.hidden = !!(last && last.bodyFat !== null && last.bodyFat !== undefined && est.indexOf('bodyFat') < 0);
    }
  }

  var ROWS = [
    { key: 'chest', label: 'body_chest', input: 'bodyInChest' },
    { key: 'waist', label: 'body_waist', input: 'bodyInWaist' },
    { key: 'hips', label: 'body_hips', input: 'bodyInHips' },
    { key: 'arm', label: 'body_arm', input: 'bodyInArm' },
    { key: 'thigh', label: 'body_thigh', input: 'bodyInThigh' }
  ];

  function paintMeasurements() {
    var last = latest() || {}, prev = previous() || {};
    var host = el('bodyMeasures');
    if (!host) return;
    var html = '';
    for (var i = 0; i < ROWS.length; i++) {
      var row = ROWS[i];
      var now = last[row.key], d = delta(now, prev[row.key]);
      var cls = 'body-row__delta', text = '—';
      if (d !== null && d !== 0) {
        cls += d > 0 ? ' is-up' : ' is-down';
        text = (d > 0 ? '▲ ' : '▼ ') + num(Math.abs(d), Math.abs(d) % 1 ? 1 : 0);
      }
      html += '<li class="body-row">'
        + '<span class="body-row__name">' + T(row.label) + '</span>'
        + '<span class="body-row__value">' + (now === null || now === undefined || now === '' ? '—' : num(now, Number(now) % 1 ? 1 : 0)) + '</span>'
        + '<span class="' + cls + '">' + text + '</span>'
        + '</li>';
    }
    host.innerHTML = html;
  }

  function paint() {
    paintHero();
    paintNumbers();
    paintMeasurements();
  }

  /* ---------------- a new reading ---------------- */
  var INPUTS = {
    weight: 'bodyInWeight', height: 'bodyInHeight', age: 'bodyInAge',
    muscle: 'bodyInMuscle', bodyFat: 'bodyInFat', water: 'bodyInWater',
    visceral: 'bodyInVisceral', bmr: 'bodyInBmr',
    chest: 'bodyInChest', waist: 'bodyInWaist', hips: 'bodyInHips',
    arm: 'bodyInArm', thigh: 'bodyInThigh'
  };
  function fieldValue(key) {
    var node = el(INPUTS[key]);
    return node ? node.value : '';
  }
  function setField(key, value) {
    var node = el(INPUTS[key]);
    if (node) node.value = (value === null || value === undefined) ? '' : value;
  }
  function clearForm() {
    Object.keys(INPUTS).forEach(function (key) { setField(key, ''); });
    var err = el('bodyNewError');
    if (err) { err.hidden = true; err.textContent = ''; }
  }
  function returnScreen() {
    return (global.OMH && global.OMH.state && global.OMH.state.bodyInfoReturn === 'bodyNew') ? 'bodyNew' : 'body';
  }
  function openInfo(from) {
    if (global.OMH && global.OMH.state) global.OMH.state.bodyInfoReturn = from === 'bodyNew' ? 'bodyNew' : '';
    if (global.OMH && global.OMH.show) global.OMH.show('bodyInfo');
  }
  /* ---------------- the measuring guide ----------------
     Mockups 4 and 5: the same five points drawn on the photo, and how the
     tape wraps. The chip at the top flips the photo, and with it the one
     instruction that really differs between the two, the waist. */
  var measureGender = '';

  function paintMeasure() {
    var g = measureGender || ((global.OMH && global.OMH.state && global.OMH.state.gender) === 'f' ? 'f' : 'm');
    var img = el('measurePhoto');
    if (img) img.setAttribute('src', 'assets/body/measure-' + (g === 'f' ? 'female' : 'male') + '.jpg');
    setText('measureGenderLabel', T(g === 'f' ? 'gender_female' : 'gender_male'));
    var chip = el('measureGender');
    if (chip) chip.setAttribute('aria-label', T('measure_flip'));
    var waist = el('measureP2');
    if (waist) waist.textContent = T(g === 'f' ? 'measure_p2_f' : 'measure_p2_m');
    var tagW = el('measureTagWaist');
    var tagH = el('measureTagHips');
    if (tagW) tagW.hidden = g !== 'f';
    if (tagH) tagH.hidden = g !== 'f';
  }

  function openMeasure() {
    measureGender = (global.OMH && global.OMH.state && global.OMH.state.gender) === 'f' ? 'f' : 'm';
    paintMeasure();
    if (global.OMH && global.OMH.show) global.OMH.show('measure');
  }

  function openNew() {
    clearForm();
    var parts = dateParts(null);
    setText('bodyNewDate', parts.day + ' ' + parts.month);
    var last = latest();
    if (last) setField('weight', last.weight);
    setField('height', state.profile.height);
    setField('age', state.profile.age);
    if (global.OMH && global.OMH.show) global.OMH.show('bodyNew');
  }
  function showError(message) {
    var err = el('bodyNewError');
    if (!err) return;
    err.textContent = message;
    err.hidden = false;
  }
  function saveNew() {
    var weight = n(fieldValue('weight'));
    if (!weight || weight < 20 || weight > 400) { showError(TG('body_err_weight')); return; }
    var height = n(fieldValue('height'));
    if (height !== null && (height < 100 || height > 230)) { showError(TG('body_err_height')); return; }
    var age = n(fieldValue('age'));
    if (age !== null && (age < 10 || age > 100)) { showError(TG('body_err_age')); return; }

    var gender = (global.OMH && global.OMH.state && global.OMH.state.gender) === 'f' ? 'f' : 'm';
    var typed = {
      weight: weight, height: height, age: age, gender: gender,
      bodyFat: n(fieldValue('bodyFat')), muscle: n(fieldValue('muscle')),
      water: n(fieldValue('water')), visceral: n(fieldValue('visceral')),
      bmr: n(fieldValue('bmr'))
    };
    var computed = estimate(typed);
    var reading = {
      date: new Date().toISOString(),
      weight: weight,
      height: height,
      age: age,
      bodyFat: computed.bodyFat,
      muscle: computed.muscle,
      water: computed.water,
      visceral: computed.visceral,
      bmr: computed.bmr,
      chest: n(fieldValue('chest')),
      waist: n(fieldValue('waist')),
      hips: n(fieldValue('hips')),
      arm: n(fieldValue('arm')),
      thigh: n(fieldValue('thigh')),
      /* a reading is only an InBody one when he typed the InBody numbers himself */
      source: (typed.bodyFat !== null || typed.muscle !== null || typed.water !== null
               || typed.visceral !== null || typed.bmr !== null) ? 'manual' : 'estimate',
      estimated: computed.estimated
    };
    if (height !== null) state.profile.height = height;
    if (age !== null) state.profile.age = age;
    saveProfile();
    addReading(reading);
    if (global.OMH && global.OMH.show) global.OMH.show('body');
    if (global.OMH && global.OMH.toast) global.OMH.toast(T('body_saved'), 'ok', 1800);
  }

  function addReading(reading) {
    reading.id = 'r' + Date.now();
    reading.date = reading.date || new Date().toISOString();
    state.readings.push(reading);
    state.readings.sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
    save();
    paint();
    return reading;
  }

  /* ---------------- public ---------------- */
  function init() {
    load();
    var back = el('bodyBack');
    if (back) back.addEventListener('click', function () { global.OMH.show('home'); });
    var info = el('bodyInfo');
    if (info) info.addEventListener('click', function () { openInfo('body'); });
    var close = el('bodyInfoClose');
    if (close) close.addEventListener('click', function () { global.OMH.show(returnScreen()); });
    var add = el('bodyAdd');
    if (add) add.addEventListener('click', openNew);
    var newBack = el('bodyNewBack');
    if (newBack) newBack.addEventListener('click', function () { global.OMH.show('body'); });
    var newInfo = el('bodyNewInfo');
    if (newInfo) newInfo.addEventListener('click', function () { openInfo('bodyNew'); });
    var saveBtn = el('bodySave');
    if (saveBtn) saveBtn.addEventListener('click', saveNew);
    var guide = el('bodyMeasureOpen');
    if (guide) guide.addEventListener('click', openMeasure);
    var mClose = el('measureClose');
    if (mClose) mClose.addEventListener('click', function () { global.OMH.show('bodyInfo'); });
    var mChip = el('measureGender');
    if (mChip) mChip.addEventListener('click', function () {
      measureGender = measureGender === 'f' ? 'm' : 'f';
      paintMeasure();
    });
  }

  global.OMHBody = {
    init: init,
    paint: paint,
    load: load,
    openNew: openNew,
    openMeasure: openMeasure,
    paintMeasure: paintMeasure,
    save: saveNew,
    readings: function () { return state.readings; },
    addReading: addReading,
    estimate: estimate,
    num: num
  };
})(window);
