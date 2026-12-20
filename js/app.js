/*
 * App bootstrap — intro, PageNavigation, PageIndicator, index drawer,
 * keyboard / swipe / deep-link handling.
 */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var pad = window.BNB.pages.pad;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var pages = window.BNB.pages.build();
  var total = pages.length;
  var bookEl = $('#book');
  var booklet = new window.BNB.Booklet(bookEl, pages);

  /* ---------- PageIndicator ---------- */
  var counterNow = $('#counter-now');
  var counterTotal = $('#counter-total');
  var chapterLabel = $('#chapter-label');
  var dockLabel = $('#dock-label');
  var progress = $('#progress');
  var prevBtn = $('#btn-prev');
  var nextBtn = $('#btn-next');
  counterTotal.textContent = pad(total);

  progress.innerHTML = pages.map(function (p, i) {
    var major = p.type === 'opener' || p.type === 'cover' || p.type === 'contact' ||
      (p.chapter && pages[i - 1] && (!pages[i - 1].chapter || pages[i - 1].chapter.id !== p.chapter.id));
    return '<button type="button" class="tick' + (major ? ' tick--major' : '') + '" data-goto="' + i + '" ' +
      'aria-label="Go to page ' + (i + 1) + ': ' + p.label.replace(/"/g, '') + '"><span class="tick__tip">' +
      pad(i + 1) + ' · ' + p.label + '</span></button>';
  }).join('');
  var ticks = $$('.tick', progress);

  function labelFor(vis) {
    var p = pages[vis[vis.length - 1]];
    var q = pages[vis[0]];
    var src = (p.chapter ? p : q);
    if (src.chapter) return pad(src.chapter.num) + ' — ' + src.chapter.title;
    return p.label;
  }

  var lastLabel = '';
  booklet.on(function (cur, vis) {
    counterNow.textContent = vis.map(function (i) { return pad(i + 1); }).join('–');
    var lab = labelFor(vis);
    if (lab !== lastLabel) {
      lastLabel = lab;
      [chapterLabel, dockLabel].forEach(function (el) {
        el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap');
        el.textContent = lab;
      });
    }
    ticks.forEach(function (t, i) {
      t.classList.toggle('is-active', vis.indexOf(i) !== -1);
      t.classList.toggle('is-past', i < vis[0]);
    });
    prevBtn.disabled = booklet.atStart();
    nextBtn.disabled = booklet.atEnd();
    document.body.classList.toggle('at-cover', vis.length === 1 && vis[0] === 0);
    $$('.drawer__page').forEach(function (b) { b.classList.toggle('is-active', vis.indexOf(+b.getAttribute('data-goto')) !== -1); });
    $$('.drawer__chapter').forEach(function (b) {
      var c = pages[vis[vis.length - 1]].chapter || pages[vis[0]].chapter;
      b.classList.toggle('is-active', !!c && b.getAttribute('data-ch') === c.id);
    });
    if (started) history.replaceState(null, '', vis[0] === 0 ? location.pathname + location.search : '#page-' + (vis[vis.length - 1] + 1));
  });
  booklet._emit();

  /* ---------- Index drawer ---------- */
  var drawer = $('#drawer');
  var firstPageOf = window.BNB.pages.firstPageOf();
  $('#drawer-chapters').innerHTML = window.BNB.pages.chapters.map(function (ch) {
    var p = firstPageOf[ch.id];
    return '<li><button type="button" class="drawer__chapter" data-ch="' + ch.id + '" data-goto="' + p + '">' +
      '<span class="dc__num">' + pad(ch.num) + '</span><span class="dc__title">' + ch.title + '</span>' +
      '<span class="dc__page">p. ' + pad(p + 1) + '</span></button></li>';
  }).join('');
  $('#drawer-pages').innerHTML = pages.map(function (p, i) {
    return '<li><button type="button" class="drawer__page" data-goto="' + i + '" aria-label="Page ' + (i + 1) + ': ' + p.label.replace(/"/g, '') + '">' +
      '<span class="dp__thumb">' + (p.thumb ? '<img data-thumb="' + p.thumb + '" alt="">' : '<svg aria-hidden="true"><use href="#monogram"/></svg>') + '</span>' +
      '<span class="dp__num">' + pad(i + 1) + '</span><span class="dp__label">' + p.label + '</span></button></li>';
  }).join('');

  var lastFocus = null;
  function openDrawer() {
    lastFocus = document.activeElement;
    $$('img[data-thumb]', drawer).forEach(function (img) { img.src = img.getAttribute('data-thumb'); img.removeAttribute('data-thumb'); });
    drawer.hidden = false;
    requestAnimationFrame(function () { drawer.classList.add('is-open'); });
    drawer.setAttribute('aria-hidden', 'false');
    $('#btn-index').setAttribute('aria-expanded', 'true');
    setTimeout(function () { var a = $('.drawer__chapter.is-active', drawer) || $('.drawer__close', drawer); a.focus({ preventScroll: true }); }, 60);
  }
  function closeDrawer() {
    if (drawer.hidden) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    $('#btn-index').setAttribute('aria-expanded', 'false');
    setTimeout(function () { drawer.hidden = true; }, 420);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  /* ---------- PageNavigation (delegated) ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-goto], [data-turn], [data-action]');
    if (!t) return;
    if (t.hasAttribute('data-goto')) {
      e.preventDefault();
      closeDrawer();
      booklet.goTo(+t.getAttribute('data-goto'));
    } else if (t.hasAttribute('data-turn')) {
      t.getAttribute('data-turn') === 'next' ? booklet.next() : booklet.prev();
    } else {
      var a = t.getAttribute('data-action');
      if (a === 'next') booklet.next();
      else if (a === 'prev') booklet.prev();
      else if (a === 'home') { closeDrawer(); booklet.goTo(0); }
      else if (a === 'index') drawer.hidden ? openDrawer() : closeDrawer();
      else if (a === 'close-index') closeDrawer();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (!started) { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') finishIntro(); return; }
    if (e.key === 'Escape') { closeDrawer(); return; }
    if (!drawer.hidden) return;
    if (e.target.matches && e.target.matches('input, textarea, select')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); booklet.next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); booklet.prev(); }
    else if (e.key === 'Home') { e.preventDefault(); booklet.goTo(0); }
    else if (e.key === 'End') { e.preventDefault(); booklet.goTo(total - 1); }
  });

  /* swipe — horizontal gestures turn pages; vertical stays native scroll */
  var stage = $('#stage');
  var sx = 0, sy = 0, st = 0, tracking = false;
  stage.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    tracking = true; sx = e.clientX; sy = e.clientY; st = Date.now();
  }, { passive: true });
  stage.addEventListener('pointerup', function (e) {
    if (!tracking) return;
    tracking = false;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - st < 900) {
      dx < 0 ? booklet.next() : booklet.prev();
    }
  }, { passive: true });
  stage.addEventListener('pointercancel', function () { tracking = false; }, { passive: true });

  /* subtle tilt on large screens */
  var tilt = $('#tilt');
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var raf = 0, tx = 0, ty = 0;
    stage.addEventListener('mousemove', function (e) {
      if (booklet.mode !== 'spread') return;
      var r = stage.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(function () {
        raf = 0;
        tilt.style.transform = 'rotateX(' + (ty * -2.2).toFixed(2) + 'deg) rotateY(' + (tx * 2.8).toFixed(2) + 'deg)';
      });
    });
    stage.addEventListener('mouseleave', function () { tilt.style.transform = ''; });
  }

  /* ---------- Intro ---------- */
  var intro = $('#intro');
  var started = false;
  function finishIntro() {
    if (started) return;
    started = true;
    intro.classList.add('is-leaving');
    document.body.classList.add('is-ready');
    setTimeout(function () { intro.remove(); }, 1100);
    var m = /^#page-(\d+)$/.exec(location.hash);
    if (m) setTimeout(function () { booklet.goTo(+m[1] - 1); }, 900);
    setTimeout(function () { booklet.prefetchAll(); }, 2500);
  }
  intro.addEventListener('click', finishIntro);
  var coverImg = new Image();
  coverImg.src = 'Assets/images/cover.jpg';
  var minTime = reduceMotion ? 300 : 2900;
  var t0 = Date.now();
  function whenLoaded() { setTimeout(finishIntro, Math.max(0, minTime - (Date.now() - t0))); }
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 2500); })]).then(whenLoaded);
  } else whenLoaded();
})();
