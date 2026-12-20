/*
 * Booklet — mounts pages and handles turning.
 *  spread mode : two-page spread, each leaf = front (right page) + back (left page), 3D flip
 *  single mode : one page at a time, page-turn animation, swipe friendly
 */
(function () {
  'use strict';

  var PAGE_W = 500, PAGE_H = 740;
  var MIN_SPREAD_SCALE = 0.74;
  var FLIP_MS = 1050;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function Booklet(root, pages) {
    this.root = root;
    this.pages = pages;
    this.n = pages.length;
    this.cur = 0;
    this.mode = null;
    this.busy = false;
    this.listeners = [];
    this.queue = null;
    this._onResize = this._onResize.bind(this);
    window.addEventListener('resize', this._onResize);
    this._onResize();
  }

  Booklet.prototype.on = function (fn) { this.listeners.push(fn); };
  Booklet.prototype._emit = function () {
    var self = this;
    this.listeners.forEach(function (fn) { fn(self.cur, self.visible()); });
  };

  Booklet.prototype._stageBox = function () {
    var stage = this.root.parentNode.parentNode;
    var cs = getComputedStyle(stage);
    return {
      w: stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight),
      h: stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
    };
  };

  Booklet.prototype._spreadScale = function (box) {
    return Math.min((box.w - 32) / (PAGE_W * 2), (box.h - 8) / PAGE_H, 1.3);
  };

  Booklet.prototype.desiredMode = function () {
    document.body.classList.add('measure-spread');
    var box = this._stageBox();
    document.body.classList.remove('measure-spread');
    return (window.innerWidth >= 1000 && this._spreadScale(box) >= MIN_SPREAD_SCALE) ? 'spread' : 'single';
  };

  Booklet.prototype._onResize = function () {
    var m = this.desiredMode();
    document.body.classList.toggle('is-spread', m === 'spread');
    document.body.classList.toggle('is-single', m === 'single');
    if (m !== this.mode) this.setMode(m);
    this.layout();
  };

  /* ---------- geometry ---------- */
  Booklet.prototype.layout = function () {
    var box = this._stageBox();
    if (this.mode === 'spread') {
      this.scale = this._spreadScale(box);
      this.root.style.width = PAGE_W * 2 + 'px';
      this.root.style.height = PAGE_H + 'px';
      this.root.style.setProperty('--scale', this.scale.toFixed(4));
      this._applyShift();
    } else {
      var w = Math.min(box.w, 620);
      var hgt = Math.min(box.h, 980);
      if (hgt / w > 1.75) hgt = Math.round(w * 1.75);
      this.root.style.width = Math.floor(w) + 'px';
      this.root.style.height = Math.floor(hgt) + 'px';
      this.root.style.removeProperty('--scale');
      this.root.style.removeProperty('--shift');
    }
  };

  /* ---------- mode setup ---------- */
  Booklet.prototype.setMode = function (mode) {
    this.mode = mode;
    this.busy = false;
    var root = this.root;
    root.className = 'book book--' + mode;
    root.innerHTML = '';
    var self = this;

    if (mode === 'spread') {
      this.leaves = [];
      var L = Math.ceil(this.n / 2);
      for (var k = 0; k < L; k++) {
        var leaf = document.createElement('div');
        leaf.className = 'leaf';
        var front = this.pages[2 * k].html;
        var back = 2 * k + 1 < this.n ? this.pages[2 * k + 1].html : '<article class="page page--dark page--endpaper" aria-hidden="true"></article>';
        leaf.innerHTML =
          '<div class="face face--front side-r">' + front + '<span class="shade" aria-hidden="true"></span>' +
            '<button class="curl curl--next" type="button" tabindex="-1" aria-hidden="true" data-turn="next"></button></div>' +
          '<div class="face face--back side-l">' + back + '<span class="shade" aria-hidden="true"></span>' +
            '<button class="curl curl--prev" type="button" tabindex="-1" aria-hidden="true" data-turn="prev"></button></div>';
        root.appendChild(leaf);
        this.leaves.push(leaf);
      }
      var edgeL = document.createElement('span'); edgeL.className = 'edge edge--l'; edgeL.setAttribute('aria-hidden', 'true');
      var edgeR = document.createElement('span'); edgeR.className = 'edge edge--r'; edgeR.setAttribute('aria-hidden', 'true');
      root.appendChild(edgeL); root.appendChild(edgeR);
      this.state = this.spreadOf(this.cur);
      this._paintLeaves(true);
    } else {
      this.sheets = this.pages.map(function (p, i) {
        var d = document.createElement('div');
        d.className = 'sheet';
        d.innerHTML = p.html + '<span class="shade" aria-hidden="true"></span>';
        d.style.zIndex = 1;
        root.appendChild(d);
        return d;
      });
      this.sheets.forEach(function (s, i) {
        s.classList.toggle('is-current', i === self.cur);
        s.hidden = i !== self.cur;
      });
      this._bindParallax();
    }
    this._wireImages();
    this._refresh(true);
  };

  Booklet.prototype.spreadOf = function (i) { return Math.ceil(i / 2); };
  Booklet.prototype.maxState = function () { return Math.floor((this.n - 1) / 2); };

  Booklet.prototype.visible = function () {
    if (this.mode === 'spread') {
      var s = this.state, out = [];
      if (s > 0) out.push(2 * s - 1);
      if (2 * s < this.n) out.push(2 * s);
      return out;
    }
    return [this.cur];
  };

  /* ---------- leaves (spread) ---------- */
  Booklet.prototype._zFor = function (k, s) {
    var L = this.leaves.length;
    return k < s ? k + 1 : L - k;
  };

  Booklet.prototype._paintLeaves = function (instant) {
    var s = this.state, self = this;
    this.leaves.forEach(function (leaf, k) {
      if (instant) leaf.style.transition = 'none';
      leaf.classList.toggle('is-flipped', k < s);
      leaf.style.zIndex = self._zFor(k, s);
      if (instant) { void leaf.offsetWidth; leaf.style.transition = ''; }
    });
    this._applyShift();
    this._edges();
  };

  Booklet.prototype._applyShift = function () {
    if (this.mode !== 'spread') return;
    var s = this.state, shift = 0;
    if (s === 0) shift = -PAGE_W / 2;
    else if (2 * s >= this.n) shift = PAGE_W / 2;
    this.root.style.setProperty('--shift', shift + 'px');
  };

  Booklet.prototype._edges = function () {
    var L = this.leaves.length, s = this.state;
    this.root.style.setProperty('--stack-l', Math.min(s, 12) * 0.55 + 'px');
    this.root.style.setProperty('--stack-r', Math.min(L - s - 1, 12) * 0.55 + 'px');
    this.root.classList.toggle('is-closed', s === 0);
  };

  Booklet.prototype._flipTo = function (target) {
    var self = this, from = this.state;
    if (target === from) return;
    var dir = target > from ? 1 : -1;
    var steps = Math.abs(target - from);
    var stagger = steps > 1 ? Math.max(40, Math.min(110, 700 / steps)) : 0;
    var dur = reduceMotion.matches ? 1 : steps > 1 ? 720 : FLIP_MS;
    this.busy = true;
    this.root.classList.add('is-turning');

    var order = [];
    for (var t = 0; t < steps; t++) order.push(dir > 0 ? from + t : from - 1 - t);

    order.forEach(function (k, n) {
      var leaf = self.leaves[k];
      setTimeout(function () {
        leaf.style.transitionDuration = dur + 'ms';
        leaf.style.zIndex = 400 + (dir > 0 ? n : steps - n);
        leaf.classList.add('is-flipping', dir > 0 ? 'turn-fwd' : 'turn-back');
        leaf.classList.toggle('is-flipped', dir > 0);
      }, n * stagger);
    });

    this.state = target;
    this.cur = target === 0 ? 0 : 2 * target - 1;
    this._applyShift();
    this._edges();
    this._refresh(false, dur * 0.42 + (steps - 1) * stagger);

    var total = dur + (steps - 1) * stagger + 40;
    clearTimeout(this._flipT);
    this._flipT = setTimeout(function () {
      self.leaves.forEach(function (leaf, k) {
        leaf.classList.remove('is-flipping', 'turn-fwd', 'turn-back');
        leaf.style.transitionDuration = '';
        leaf.style.zIndex = self._zFor(k, self.state);
      });
      self.root.classList.remove('is-turning');
      self.busy = false;
      self._drain();
    }, total);
  };

  /* ---------- sheets (single) ---------- */
  Booklet.prototype._turnSingle = function (target) {
    var self = this, from = this.cur;
    if (target === from) return;
    var a = this.sheets[from], b = this.sheets[target];
    var fwd = target > from;
    this.busy = true;
    this.cur = target;

    b.hidden = false;
    var body = b.querySelector('.page__body');
    if (body) body.scrollTop = 0;

    var finished = false;
    var done = function () {
      if (finished) return;
      finished = true;
      clearTimeout(guard);
      [a, b].forEach(function (el) { if (el.getAnimations) el.getAnimations().forEach(function (an) { an.cancel(); }); });
      a.hidden = true;
      a.classList.remove('is-current', 'is-turning');
      b.classList.remove('is-turning');
      b.classList.add('is-current');
      a.style.zIndex = 1; b.style.zIndex = 1;
      self.busy = false;
      self._drain();
    };
    var guard = setTimeout(done, reduceMotion.matches ? 400 : 1300);

    this._refresh(false, reduceMotion.matches ? 0 : 260);

    if (reduceMotion.matches || !a.animate) {
      if (b.animate) {
        b.style.zIndex = 3;
        b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' }).onfinish = done;
      } else done();
      return;
    }

    var ease = 'cubic-bezier(.645,.045,.355,1)';
    var D = 820;
    if (fwd) {
      a.style.zIndex = 3; b.style.zIndex = 2;
      a.classList.add('is-turning');
      a.animate([
        { transform: 'rotateY(0deg)', filter: 'brightness(1)' },
        { transform: 'rotateY(-62deg)', filter: 'brightness(.92)', offset: 0.55 },
        { transform: 'rotateY(-100deg)', filter: 'brightness(.75)', opacity: 0 }
      ], { duration: D, easing: ease, fill: 'forwards' }).onfinish = done;
      b.animate([{ filter: 'brightness(.82)' }, { filter: 'brightness(1)' }], { duration: D, easing: 'ease-out' });
    } else {
      b.style.zIndex = 3; a.style.zIndex = 2;
      b.classList.add('is-turning');
      b.animate([
        { transform: 'rotateY(-100deg)', filter: 'brightness(.75)', opacity: 0 },
        { transform: 'rotateY(-62deg)', filter: 'brightness(.92)', opacity: 1, offset: 0.45 },
        { transform: 'rotateY(0deg)', filter: 'brightness(1)', opacity: 1 }
      ], { duration: D, easing: ease }).onfinish = done;
      a.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(.82)' }], { duration: D, easing: 'ease-in' });
    }
  };

  Booklet.prototype._bindParallax = function () {
    if (reduceMotion.matches) return;
    this.sheets.forEach(function (sheet) {
      var body = sheet.querySelector('.page__body');
      var media = sheet.querySelector('.media img');
      if (!body || !media) return;
      body.addEventListener('scroll', function () {
        var y = Math.min(body.scrollTop, 400);
        media.style.transform = 'translate3d(0,' + (y * 0.18) + 'px,0) scale(1.04)';
      }, { passive: true });
    });
  };

  /* ---------- navigation ---------- */
  Booklet.prototype.goTo = function (i) {
    i = Math.max(0, Math.min(this.n - 1, i | 0));
    if (this.busy) { this.queue = i; return; }
    if (this.mode === 'spread') this._flipTo(this.spreadOf(i));
    else this._turnSingle(i);
  };

  Booklet.prototype._drain = function () {
    if (this.queue == null) return;
    var q = this.queue; this.queue = null;
    var curTarget = this.mode === 'spread' ? this.spreadOf(q) : q;
    var now = this.mode === 'spread' ? this.state : this.cur;
    if (curTarget !== now) this.goTo(q);
  };

  Booklet.prototype.next = function () {
    if (this.mode === 'spread') {
      var base = this.busy && this.queue != null ? this.spreadOf(this.queue) : this.state;
      if (base < this.maxState()) this.goTo(2 * (base + 1) - 1);
    } else {
      var c = this.busy && this.queue != null ? this.queue : this.cur;
      if (c < this.n - 1) this.goTo(c + 1);
    }
  };

  Booklet.prototype.prev = function () {
    if (this.mode === 'spread') {
      var base = this.busy && this.queue != null ? this.spreadOf(this.queue) : this.state;
      if (base > 0) this.goTo(base - 1 === 0 ? 0 : 2 * (base - 1) - 1);
    } else {
      var c = this.busy && this.queue != null ? this.queue : this.cur;
      if (c > 0) this.goTo(c - 1);
    }
  };

  Booklet.prototype.atStart = function () { return this.mode === 'spread' ? this.state === 0 : this.cur === 0; };
  Booklet.prototype.atEnd = function () { return this.mode === 'spread' ? this.state >= this.maxState() : this.cur >= this.n - 1; };

  /* ---------- visibility, reveals, lazy images ---------- */
  Booklet.prototype._pageEls = function () {
    return this.root.querySelectorAll('.page[data-index]');
  };

  Booklet.prototype._refresh = function (instant, revealDelay) {
    var vis = this.visible(), self = this;
    this._hydrate(vis);
    var els = this._pageEls();
    clearTimeout(this._revealT);
    Array.prototype.forEach.call(els, function (el) {
      var i = +el.getAttribute('data-index');
      var on = vis.indexOf(i) !== -1;
      var host = el.parentNode;
      if (on) { host.removeAttribute('inert'); host.removeAttribute('aria-hidden'); }
      else { host.setAttribute('inert', ''); host.setAttribute('aria-hidden', 'true'); el.classList.remove('is-visible'); }
    });
    var show = function () {
      Array.prototype.forEach.call(els, function (el) {
        if (vis.indexOf(+el.getAttribute('data-index')) !== -1) el.classList.add('is-visible');
      });
    };
    if (instant || !revealDelay) requestAnimationFrame(show);
    else this._revealT = setTimeout(show, revealDelay);
    this._emit();
  };

  Booklet.prototype._hydrate = function (vis) {
    var want = {};
    vis.forEach(function (i) { for (var d = -3; d <= 4; d++) want[i + d] = true; });
    Array.prototype.forEach.call(this._pageEls(), function (el) {
      if (!want[+el.getAttribute('data-index')]) return;
      Array.prototype.forEach.call(el.querySelectorAll('img[data-src]'), function (img) {
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
      });
    });
  };

  /* after first paint, quietly fetch remaining photography so page turns never wait */
  Booklet.prototype.prefetchAll = function () {
    var self = this;
    var idle = window.requestIdleCallback || function (fn) { return setTimeout(fn, 200); };
    var step = function () {
      var img = self.root.querySelector('img[data-src]');
      if (!img) return;
      img.src = img.getAttribute('data-src');
      img.removeAttribute('data-src');
      var next = function () { idle(step); };
      if (img.complete) next();
      else { img.addEventListener('load', next, { once: true }); img.addEventListener('error', next, { once: true }); }
    };
    idle(step);
  };

  Booklet.prototype._wireImages = function () {
    Array.prototype.forEach.call(this.root.querySelectorAll('.ph img'), function (img) {
      var fig = img.parentNode;
      var ok = function () { fig.classList.add('is-loaded'); };
      var bad = function () { fig.classList.add('is-broken'); };
      if (img.complete && img.naturalWidth) ok();
      img.addEventListener('load', ok);
      img.addEventListener('error', bad);
    });
  };

  window.BNB = window.BNB || {};
  window.BNB.Booklet = Booklet;
})();
