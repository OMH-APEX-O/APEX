/* ============================================================
   APEX - the weekly measurement reminder's day and time
   ------------------------------------------------------------
   Mockup 8: a clock, three columns (day / hour / minute), the
   summary line and one save button. The screen only picks the
   slot; the shell owns the scheduling, so the choice is handed
   over the bridge and kept on the device for the next open.
   ============================================================ */
(function (global) {
  'use strict';

  var KEY = 'omh.reminder.v1';
  var MIN_STEP = 15;
  var day = 0, hour = 10, minute = 30;
  var wired = false;
  /* where the picker goes back to: the profile from settings, the sign-up
     screen when the weekly time is being set as part of the first run */
  var returnTo = 'profile';

  function $(id) { return document.getElementById(id); }
  function t(key) { return global.OMH ? global.OMH.t(key) : key; }
  function lang() { return (global.OMH && global.OMH.state && global.OMH.state.lang) || 'ar'; }

  function read() {
    try {
      var raw = global.localStorage.getItem(KEY);
      if (!raw) return null;
      var v = JSON.parse(raw);
      if (!v || typeof v.day !== 'number' || typeof v.hour !== 'number' || typeof v.minute !== 'number') return null;
      return v;
    } catch (e) { return null; }
  }
  function write(v) {
    try { global.localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
  }

  /* the weekday names and the time come from the device's own locale data, so
     the screen speaks every language the app offers without a table of names */
  function localeTag() {
    var l = lang();
    return l === 'ar' ? 'ar-EG-u-nu-latn' : l;
  }
  function weekdayName(index) {
    try {
      /* 2024-01-07 was a Sunday; index 0 is Sunday like Date.getDay() */
      var d = new Date(2024, 0, 7 + index);
      return new Intl.DateTimeFormat(localeTag(), { weekday: 'long' }).format(d);
    } catch (e) { return String(index); }
  }
  function firstDayOfWeek() {
    try {
      var info = new Intl.Locale(localeTag()).weekInfo || (new Intl.Locale(localeTag()).getWeekInfo && new Intl.Locale(localeTag()).getWeekInfo());
      if (info && typeof info.firstDay === 'number') return info.firstDay % 7; /* 7=Sunday -> 0 */
    } catch (e) {}
    return 6; /* Saturday, the week the mockup draws */
  }
  function hour12(h) { return ((h + 11) % 12) + 1; }
  function to24(h12, mer) { var h = h12 % 12; return mer === 'pm' ? h + 12 : h; }
  function dayPeriod(h) {
    try {
      var d = new Date(2024, 0, 7, h, 0);
      var parts = new Intl.DateTimeFormat(localeTag(), { hour: 'numeric', hour12: true }).formatToParts(d);
      for (var i = 0; i < parts.length; i++) if (parts[i].type === 'dayPeriod') return parts[i].value;
    } catch (e) {}
    return h < 12 ? 'AM' : 'PM';
  }
  function timeLabel(h, m) {
    try {
      var d = new Date(2024, 0, 7, h, m);
      return new Intl.DateTimeFormat(localeTag(), { hour: 'numeric', minute: '2-digit', hour12: true }).format(d);
    } catch (e) { return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m; }
  }

  function option(value, label, on, pick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'rem-opt' + (on ? ' is-on' : '');
    b.setAttribute('role', 'option');
    b.setAttribute('aria-selected', on ? 'true' : 'false');
    b.textContent = label;
    b.addEventListener('click', function () { pick(value); });
    return b;
  }

  function paint() {
    var trail = $('remTrail');
    if (trail) trail.textContent = t('rem_trail');

    var ticks = $('remTicks');
    if (ticks && !ticks.childNodes.length) {
      for (var i = 0; i < 12; i++) {
        var a = (i / 12) * Math.PI * 2;
        var r1 = 78, r2 = i % 3 === 0 ? 88 : 84;
        var ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        ln.setAttribute('x1', 100 + Math.sin(a) * r1);
        ln.setAttribute('y1', 100 - Math.cos(a) * r1);
        ln.setAttribute('x2', 100 + Math.sin(a) * r2);
        ln.setAttribute('y2', 100 - Math.cos(a) * r2);
        ln.setAttribute('class', 'rem-clock__tick');
        ticks.appendChild(ln);
      }
    }
    var hh = $('remHourHand'), mh = $('remMinHand');
    if (hh) hh.style.transform = 'rotate(' + ((hour % 12) * 30 + minute * 0.5) + 'deg)';
    if (mh) mh.style.transform = 'rotate(' + (minute * 6) + 'deg)';
    var tl = $('remTime');
    if (tl) tl.textContent = timeLabel(hour, minute);

    var days = $('remDays');
    if (days) {
      days.innerHTML = '';
      var start = firstDayOfWeek();
      for (var k = 0; k < 7; k++) {
        var idx = (start + k) % 7;
        days.appendChild(option(idx, weekdayName(idx), idx === day, pickDay));
      }
    }
    var hours = $('remHours');
    if (hours) {
      hours.innerHTML = '';
      for (var h = 1; h <= 12; h++) hours.appendChild(option(h, String(h), h === hour12(hour), pickHour));
    }
    var mer = $('remMer');
    if (mer) {
      var amBtn = mer.querySelector('[data-mer="am"]');
      var pmBtn = mer.querySelector('[data-mer="pm"]');
      if (amBtn) { amBtn.textContent = dayPeriod(9); amBtn.setAttribute('aria-pressed', hour < 12 ? 'true' : 'false'); }
      if (pmBtn) { pmBtn.textContent = dayPeriod(15); pmBtn.setAttribute('aria-pressed', hour >= 12 ? 'true' : 'false'); }
    }
    var mins = $('remMins');
    if (mins) {
      mins.innerHTML = '';
      for (var m = 0; m < 60; m += MIN_STEP) mins.appendChild(option(m, (m < 10 ? '0' : '') + m, m === minute, pickMin));
    }
    ['remDays', 'remHours', 'remMins'].forEach(function (id) {
      var list = $(id);
      if (!list) return;
      var on = list.querySelector('.rem-opt.is-on');
      if (!on) return;
      try { list.scrollTop = Math.max(0, (on.offsetTop - list.offsetTop) - (list.clientHeight - on.offsetHeight) / 2); } catch (e) {}
    });
    var sum = $('remSummary');
    if (sum) sum.textContent = weekdayName(day) + ' · ' + timeLabel(hour, minute);
    var save = $('remSave');
    if (save) save.textContent = t('rem_save');
  }

  function pickDay(v) { day = v; paint(); }
  function pickHour(v) { hour = to24(v, hour < 12 ? 'am' : 'pm'); paint(); }
  function pickMer(v) { hour = to24(hour12(hour), v); paint(); }
  function pickMin(v) { minute = v; paint(); }

  function load() {
    var v = read();
    if (v) { day = v.day; hour = v.hour; minute = v.minute; return; }
    /* nothing saved yet: the slot the mockup drew, so the screen opens on a
       real choice he can move one step from instead of on the top of a list */
    day = 0;
    hour = 10;
    minute = 30;
  }

  function summaryForRow(useDefault) {
    var v = read();
    if (!v) {
      /* the sign-up rows show the slot that will actually be set when the
         account is created; the settings row says plainly that nothing has
         been picked on this device yet */
      if (!useDefault) return t('rem_none');
      v = { day: 0, hour: 10, minute: 30 };
    }
    return weekdayName(v.day) + ' · ' + timeLabel(v.hour, v.minute);
  }

  function paintRow() {
    var settings = $('settingsReminderValue');
    if (settings) settings.textContent = summaryForRow(false);
    ['signupReminderValue', 'googleReminderValue'].forEach(function (id) {
      var el = $(id);
      if (el) el.textContent = summaryForRow(true);
    });
  }

  /* the account is created after the picker was used, so the choice is handed
     to the shell once there is a session to keep it for */
  function pushToShell() {
    var v = read() || { day: day, hour: hour, minute: minute };
    try {
      var bridge = global.AndroidBridge;
      if (bridge && typeof bridge.setReminderTime === 'function') bridge.setReminderTime(v.day, v.hour, v.minute);
    } catch (e) {}
  }

  function save() {
    var v = { day: day, hour: hour, minute: minute };
    write(v);
    paintRow();
    if (returnTo === 'auth') {
      if (global.OMH && global.OMH.show) global.OMH.show('auth');
      return;
    }
    try {
      var bridge2 = global.AndroidBridge;
      if (bridge2 && typeof bridge2.setReminderTime === 'function') bridge2.setReminderTime(day, hour, minute);
    } catch (e) {}
    if (global.OMH && global.OMH.toast) global.OMH.toast(t('rem_saved'), 'ok');
    if (global.OMH && global.OMH.show) global.OMH.show('profile');
  }

  /* where the picker goes on back: the screen it was opened from, and never a
     signed-in screen once the account has been signed out */
  function back() {
    if (!global.OMH || !global.OMH.show) return false;
    var to = returnTo;
    if (to === 'profile' && !(global.OMH.state && global.OMH.state.user)) to = 'auth';
    global.OMH.show(to);
    return true;
  }

  function open(target) {
    returnTo = target === 'auth' ? 'auth' : 'profile';
    load();
    paint();
    if (global.OMH && global.OMH.show) global.OMH.show('reminder');
  }

  function wire() {
    if (wired) return;
    wired = true;
    var row = $('settingsReminder');
    if (row) row.addEventListener('click', function () { open('profile'); });
    var signRow = $('signupReminder');
    if (signRow) signRow.addEventListener('click', function () { open('auth'); });
    var googleRow = $('googleReminder');
    if (googleRow) googleRow.addEventListener('click', function () { open('auth'); });
    var backBtn = $('reminderBack');
    if (backBtn) backBtn.addEventListener('click', back);
    var mer = $('remMer');
    if (mer) mer.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-mer]');
      if (b) pickMer(b.getAttribute('data-mer'));
    });
    var saveBtn = $('remSave');
    if (saveBtn) saveBtn.addEventListener('click', save);
    paintRow();
  }

  global.OMHReminder = { init: wire, open: open, paint: paint, paintRow: paintRow, pushToShell: pushToShell, back: back };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})(window);
