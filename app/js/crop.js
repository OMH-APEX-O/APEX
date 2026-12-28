/* ============================================================
   APEX - picture cropping (0.3.22)
   ------------------------------------------------------------
   One modal for both pictures: the chosen photo sits in a frame of the
   shape the target needs, he drags it to place it and moves a slider to
   zoom, then confirms. The frame is what gets saved, so what he sees is
   exactly what the header and the card will show.
   ============================================================ */
(function (global) {
  'use strict';

  var state = null;
  var MIN_ZOOM = 1, MAX_ZOOM = 3;

  function $(id) { return document.getElementById(id); }
  function t(key) { return global.OMH ? global.OMH.t(key) : key; }

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  /* the frame's on-screen size decides everything; the image is drawn to
     cover it at zoom 1 and may be panned inside it */
  function frame() {
    var el = $('cropFrame');
    if (!el) return null;
    var r = el.getBoundingClientRect();
    return { w: r.width, h: r.height };
  }

  function layout() {
    if (!state) return;
    var f = frame();
    if (!f || !f.w) return;
    var base = Math.max(f.w / state.iw, f.h / state.ih);
    var scale = base * state.zoom;
    var w = state.iw * scale, h = state.ih * scale;
    state.w = w; state.h = h;
    state.x = clamp(state.x, f.w - w, 0);
    state.y = clamp(state.y, f.h - h, 0);
    var img = $('cropImg');
    if (img) {
      img.style.width = w + 'px';
      img.style.height = h + 'px';
      img.style.transform = 'translate(' + state.x + 'px,' + state.y + 'px)';
    }
  }

  function close() {
    var m = $('cropModal');
    if (m) { m.hidden = true; m.classList.remove('is-on'); }
    state = null;
  }

  function confirmCrop() {
    if (!state) return;
    var f = frame();
    if (!f) return close();
    var scale = Math.max(f.w / state.iw, f.h / state.ih) * state.zoom;
    var sx = (-state.x) / scale, sy = (-state.y) / scale;
    var sw = f.w / scale, sh = f.h / scale;
    var out = document.createElement('canvas');
    out.width = state.outW; out.height = state.outH;
    var ctx = out.getContext('2d');
    try {
      ctx.drawImage(state.img, sx, sy, sw, sh, 0, 0, out.width, out.height);
    } catch (e) { close(); state = null; return; }
    var data = out.toDataURL('image/jpeg', state.quality);
    var done = state.onDone;
    close();
    if (done) done(data);
  }

  /* editing an existing picture: the same modal, the picture already loaded */
  function openUrl(dataUrl, opts) {
    return new Promise(function (resolve) {
      if (!dataUrl) return resolve('');
      start(dataUrl, opts, resolve);
    });
  }

  function open(file, opts) {
    return new Promise(function (resolve) {
      if (!file) return resolve('');
      var reader = new FileReader();
      reader.onerror = function () { resolve(''); };
      reader.onload = function () { start(String(reader.result || ''), opts, resolve); };
      reader.readAsDataURL(file);
    });
  }

  function start(src, opts, resolve) {
        var img = new Image();
        img.onerror = function () { resolve(''); };
        img.onload = function () {
          state = {
            img: img, iw: img.naturalWidth || 1, ih: img.naturalHeight || 1,
            zoom: 1, x: 0, y: 0, w: 0, h: 0,
            outW: opts.outW || 512, outH: opts.outH || 512,
            quality: opts.quality || 0.85,
            onDone: resolve
          };
          var m = $('cropModal');
          var title = $('cropTitle');
          if (title) title.textContent = t(opts.titleKey || 'crop_title');
          var hint = $('cropHint');
          if (hint) hint.textContent = t('crop_hint');
          var use = $('cropUse'), cancel = $('cropCancel');
          if (use) use.textContent = t('crop_use');
          if (cancel) cancel.textContent = t('crop_cancel');
          var z = $('cropZoom');
          if (z) { z.value = '1'; z.min = '1'; z.max = String(MAX_ZOOM); z.step = '0.01'; }
          var f = $('cropFrame');
          if (f) {
            f.setAttribute('data-shape', opts.shape || 'square');
            var r = f.getBoundingClientRect();
            state.zoom = 1; state.x = 0; state.y = 0;
          }
          var im = $('cropImg');
          if (im) im.src = src;
          if (m) { m.hidden = false; }
          /* the frame has a size only once it is visible */
          global.setTimeout(function () {
            if (!state) return;
            var f2 = frame();
            if (f2 && f2.w) {
              var base = Math.max(f2.w / state.iw, f2.h / state.ih);
              state.x = (f2.w - state.iw * base) / 2;
              state.y = (f2.h - state.ih * base) / 2;
            }
            layout();
          }, 30);
        };
        img.src = src;
  }

  /* one place that changes the zoom, so the slider and a pinch behave the same */
  function setZoom(next) {
    if (!state) return;
    var f = frame();
    var prev = state.zoom;
    next = clamp(next, MIN_ZOOM, MAX_ZOOM);
    if (f && prev !== next) {
      var cx = f.w / 2, cy = f.h / 2;
      var k = next / prev;
      state.x = cx - (cx - state.x) * k;
      state.y = cy - (cy - state.y) * k;
    }
    state.zoom = next;
    var z = $('cropZoom');
    if (z && Math.abs(parseFloat(z.value) - next) > 0.001) z.value = String(next);
    layout();
  }

  function wire() {
    var frameEl = $('cropFrame');
    if (!frameEl) return;
    var dragging = false, startX = 0, startY = 0, baseX = 0, baseY = 0;
    var points = new Map();
    var pinchFrom = 0, pinchZoom = 1;

    function distance() {
      var list = Array.from(points.values());
      if (list.length < 2) return 0;
      var dx = list[0].x - list[1].x, dy = list[0].y - list[1].y;
      return Math.sqrt(dx * dx + dy * dy);
    }

    frameEl.addEventListener('pointerdown', function (e) {
      if (!state) return;
      points.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { frameEl.setPointerCapture(e.pointerId); } catch (err) {}
      if (points.size >= 2) {
        /* two fingers: pinch, and stop dragging */
        dragging = false;
        pinchFrom = distance();
        pinchZoom = state.zoom;
      } else {
        dragging = true; startX = e.clientX; startY = e.clientY;
        baseX = state.x; baseY = state.y;
      }
      e.preventDefault();
    });

    frameEl.addEventListener('pointermove', function (e) {
      if (!state) return;
      if (points.has(e.pointerId)) points.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (points.size >= 2 && pinchFrom > 0) {
        var d = distance();
        if (d > 0) setZoom(pinchZoom * (d / pinchFrom));
        e.preventDefault();
        return;
      }
      if (!dragging) return;
      state.x = baseX + (e.clientX - startX);
      state.y = baseY + (e.clientY - startY);
      layout();
      e.preventDefault();
    });

    function end(e) {
      points.delete(e.pointerId);
      if (points.size < 2) { pinchFrom = 0; }
      if (points.size === 0) dragging = false;
    }
    frameEl.addEventListener('pointerup', end);
    frameEl.addEventListener('pointercancel', end);
    frameEl.addEventListener('pointerleave', end);

    var z = $('cropZoom');
    if (z) z.addEventListener('input', function () { setZoom(parseFloat(z.value) || 1); });

    var use = $('cropUse'), cancel = $('cropCancel');
    if (use) use.addEventListener('click', confirmCrop);
    if (cancel) cancel.addEventListener('click', function () { var s = state; close(); if (s && s.onDone) s.onDone(''); });
  }

  global.OMHCrop = { open: open, openUrl: openUrl, close: close };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})(window);
