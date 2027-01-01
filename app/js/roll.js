/* ============================================================
   APEX - rolling numbers
   ------------------------------------------------------------
   Every figure the app shows rolls to its new value instead of
   being swapped in: the weight, the body cards, the InBody grid,
   the measurement rows, and any other number on a screen.

   Plain ES5 on purpose, so it runs on the old Android WebViews the
   app still supports. It only ever wraps the digits of a text node
   and puts the plain text back afterwards, and it measures the run
   before and after: if the box would change size by more than a
   pixel it leaves the plain number alone. So the layout cannot move
   because of this, and a browser that cannot animate gets the same
   number it always had.
   ============================================================ */
(function (global) {
  'use strict';

  var MS = 380;
  var cache = {};        /* one remembered value per text node, by key */
  var busy = 0;

  function canAnimate() {
    try {
      var d = global.document.documentElement;
      return !!(d.style && ('transition' in d.style || 'WebkitTransition' in d.style));
    } catch (e) { return false; }
  }
  var ANIMATE = canAnimate();

  /* the first number in the string, with its decimal part if it has one */
  function numberIn(text) {
    var m = /(-?\d+(?:[.,]\d+)?)/.exec(text || '');
    return m ? m[1] : null;
  }

  /* a key that survives the repaint: the number's own element is rebuilt on
     every paint, so the key is its nearest named ancestor plus the text node's
     position inside it */
  function keyFor(node) {
    var doc = global.document;
    var host = node.parentNode, guard = 0;
    while (host && host !== doc.body && !host.id && guard++ < 8) host = host.parentNode;
    if (!host) host = doc.body;
    if (!host) return '?';
    var base = host.id || 'body';
    var it = doc.createTreeWalker(host, 4, null, false), n, i = 0;
    while ((n = it.nextNode())) {
      if (n === node) return base + ':' + i;
      i++;
    }
    return base + ':?';
  }

  /* the old number on one line and the new one under it: the strip slides up,
     which reads as the figure rolling over. One inline box for the whole run,
     so the line keeps its own height and the text around it does not move. */
  function build(from, to, lineHeight) {
    var lh = Math.max(10, Math.round(lineHeight));
    var wrap = document.createElement('span');
    wrap.className = 'roll';
    wrap.style.height = lh + 'px';
    wrap.style.lineHeight = lh + 'px';
    var strip = document.createElement('span');
    strip.className = 'roll__strip';
    strip.style.height = (lh * 2) + 'px';
    [from, to].forEach(function (txt) {
      var i = document.createElement('i');
      i.textContent = txt;
      i.style.height = lh + 'px';
      i.style.lineHeight = lh + 'px';
      strip.appendChild(i);
    });
    strip.style.transform = 'translateY(0)';
    wrap.appendChild(strip);
    return wrap;
  }

  function animate(wrap) {
    var strip = wrap.querySelector('.roll__strip');
    if (!strip) return;
    global.setTimeout(function () {
      strip.style.transition = 'transform ' + MS + 'ms cubic-bezier(.2,.85,.25,1)';
      strip.style.transform = 'translateY(-50%)';
    }, 16);
  }

  /* roll one text node from its remembered value to the value it holds now */
  function rollNode(node) {
    var text = node.nodeValue || '';
    var next = numberIn(text);
    if (!next) return;
    var key = keyFor(node);
    var prev = cache[key];
    cache[key] = next;
    if (!ANIMATE || prev === undefined || prev === next) return;
    if (prev.length !== next.length) {
      /* the number grew or lost a digit: the box would change width, so it is
         left to change plainly rather than push the line about */
      return;
    }
    var parent = node.parentNode;
    if (!parent) return;
    var before = parent.getBoundingClientRect();
    var at = text.indexOf(next);
    var head = text.slice(0, at), tail = text.slice(at + next.length);
    var wrap = build(prev, next, before.height);
    var frag = document.createDocumentFragment();
    if (head) frag.appendChild(document.createTextNode(head));
    frag.appendChild(wrap);
    if (tail) frag.appendChild(document.createTextNode(tail));
    var plain = document.createTextNode(text);
    parent.replaceChild(frag, node);
    var after = parent.getBoundingClientRect();
    if (Math.abs(after.height - before.height) > 2) {
      /* the box moved: put the plain number back and keep it that way */
      if (wrap.parentNode === parent) parent.replaceChild(plain, wrap);
      return;
    }
    animate(wrap);
    global.setTimeout(function () {
      if (wrap.parentNode === parent) parent.replaceChild(plain, wrap);
    }, MS + 120);
  }

  function walk(root) {
    if (!root) return;
    var nodes = [], it = global.document.createTreeWalker(root, 4 /* SHOW_TEXT */, null, false);
    var n;
    while ((n = it.nextNode())) {
      if (n.nodeValue && /[0-9]/.test(n.nodeValue)) nodes.push(n);
    }
    for (var i = 0; i < nodes.length; i++) {
      try { rollNode(nodes[i]); } catch (e) {}
    }
  }

  global.OMHRoll = { sweep: walk, enabled: ANIMATE };
})(window);
