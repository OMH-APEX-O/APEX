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
      for (var h = 0; h < 24; h++) hours.appendChild(option(h, String(h), h === hour, pickHour));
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
  function pickHour(v) { hour = v; paint(); }
  function pickMin(v) { minute = v; paint(); }

  function load() {
    var v = read();
    if (v) { day = v.day; hour = v.hour; minute = v.minute; return; }
    var now = new Date();
    day = now.getDay();
    hour = now.getHours();
    minute = Math.round(now.getMinutes() / MIN_STEP) * MIN_STEP;
    if (minute > 45) { minute = 0; hour = (hour + 1) % 24; }
  }

  function summaryForRow() {
    var v = read();
    if (!v) return t('rem_none');
    return weekdayName(v.day) + ' · ' + timeLabel(v.hour, v.minute);
  }

  function paintRow() {
    var el = $('settingsReminderValue');
    if (el) el.textContent = summaryForRow();
  }

  function save() {
    var v = { day: day, hour: hour, minute: minute };
    write(v);
    try {
      var bridge = global.AndroidBridge;
      if (bridge && typeof bridge.setReminderTime === 'function') bridge.setReminderTime(day, hour, minute);
    } catch (e) {}
    paintRow();
    if (global.OMH && global.OMH.toast) global.OMH.toast(t('rem_saved'), 'ok');
    if (global.OMH && global.OMH.show) global.OMH.show('profile');
  }

  function open() {
    load();
    paint();
    if (global.OMH && global.OMH.show) global.OMH.show('reminder');
  }

  function wire() {
    if (wired) return;
    wired = true;
    var row = $('settingsReminder');
    if (row) row.addEventListener('click', open);
    var back = $('reminderBack');
    if (back) back.addEventListener('click', function () { if (global.OMH) global.OMH.show('profile'); });
    var saveBtn = $('remSave');
    if (saveBtn) saveBtn.addEventListener('click', save);
    paintRow();
  }

  global.OMHReminder = { init: wire, open: open, paint: paint, paintRow: paintRow };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})(window);
