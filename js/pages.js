/*
 * Page plan + page renderers (CoverPage, WelcomePage, ContentsPage, OpenerPage,
 * MenuPage, MenuCategory, MenuItem, ContactPage, BackCover).
 * Every renderer returns an HTML string; the Booklet decides where it is mounted.
 */
(function () {
  'use strict';

  var MENU = window.BNB_MENU;
  var IMG = 'Assets/images/';

  /* ---------- page plan ---------- */
  /* media: { imgs: [[file, alt]], at: 'top' | 'bottom', h: px } */
  var PLAN = [
    { type: 'cover', label: 'Cover' },
    { type: 'welcome', label: 'Welcome' },
    { type: 'contents', label: 'Contents' },

    { type: 'opener', ch: 'hot', img: ['coffee-flatlay', 'Latte, ground coffee and roasted beans'] },
    { type: 'menu', ch: 'hot', label: 'Hot Coffee', blocks: [{ s: 'hot-coffee', from: 0, to: 10 }],
      media: { imgs: [['espresso', 'Espresso in a cup and saucer']], at: 'bottom', h: 210 } },
    { type: 'menu', ch: 'hot', label: 'Hot Coffee & Chai Latte', blocks: [{ s: 'hot-coffee', from: 10 }, { s: 'chai-latte' }],
      media: { imgs: [['hot-chocolate', 'Hot chocolate being poured'], ['chai', 'Tea being poured into a cup']], at: 'bottom', h: 210 } },

    { type: 'opener', ch: 'iced', img: ['iced-latte', 'Iced latte in a tall glass'] },
    { type: 'menu', ch: 'iced', label: 'Iced Brew & Cold Coffee', blocks: [{ s: 'iced-brew' }],
      media: { imgs: [['iced-coffee', 'Iced coffee with milk']], at: 'bottom', h: 98 } },
    { type: 'menu', ch: 'iced', label: 'Iced Chai, Cold Brew & Iced Tea', blocks: [{ s: 'iced-chai' }, { s: 'cold-brew' }, { s: 'iced-tea' }],
      media: { imgs: [['cold-brew', 'Cold brew coffee over ice'], ['iced-tea', 'Iced tea with lemon']], at: 'top', h: 320 } },

    { type: 'opener', ch: 'shakes', img: ['shake', 'Chocolate shake topped with cream'] },
    { type: 'menu', ch: 'shakes', label: 'Shakes', blocks: [{ s: 'shakes' }],
      media: { imgs: [['frappe', 'Cookie shake topped with cream']], at: 'bottom', h: 120 } },
    { type: 'menu', ch: 'shakes', label: 'Desserts, Protein Shakes & Smoothies', blocks: [{ s: 'desserts' }, { s: 'protein' }, { s: 'smoothies' }],
      media: { imgs: [['waffle', 'Waffle served with vanilla ice cream'], ['smoothie', 'Fruit smoothies']], at: 'top', h: 182 } },

    { type: 'menu', ch: 'chinese', feature: true, label: 'Chinese Starters', blocks: [{ s: 'chinese-starters' }],
      media: { imgs: [['momos', 'Steamed dumplings with a spicy dip']], at: 'top', h: 340 } },

    { type: 'opener', ch: 'sandwiches', img: ['sandwich', 'Grilled sandwiches'] },
    { type: 'menu', ch: 'sandwiches', label: 'Sandwiches', blocks: [{ s: 'sandwiches' }],
      media: { imgs: [['sandwich-grilled', 'Grilled sandwich with a dip']], at: 'bottom', h: 175 } },
    { type: 'menu', ch: 'sandwiches', label: 'Grilled Subs', blocks: [{ s: 'subs' }],
      media: { imgs: [['sub', 'Sub sandwich with lettuce and tomato']], at: 'top', h: 300 } },
    { type: 'menu', ch: 'sandwiches', label: 'Burgers', blocks: [{ s: 'burgers' }],
      media: { imgs: [['burger', 'Crispy chicken burger']], at: 'top', h: 360 } },

    { type: 'menu', ch: 'pasta', feature: true, label: 'Pasta', blocks: [{ s: 'pasta' }],
      media: { imgs: [['pasta', 'Pasta with black olives and peppers']], at: 'top', h: 316 } },
    { type: 'menu', ch: 'pasta', label: 'Garlic Bread', blocks: [{ s: 'garlic-bread' }],
      media: { imgs: [['garlic-bread', 'Cheesy garlic bread']], at: 'top', h: 242 } },

    { type: 'menu', ch: 'salads', feature: true, label: 'Salads', blocks: [{ s: 'salads' }],
      media: { imgs: [['salad', 'Bowl of fresh vegetable salad']], at: 'top', h: 178 } },
    { type: 'menu', ch: 'salads', label: 'Snacks, Chicken Starters & Zingy Parcel', blocks: [{ s: 'snacks' }, { s: 'chicken-starters' }, { s: 'zingy' }],
      media: { imgs: [['fries', 'French fries in a basket'], ['wings', 'Chicken wings with a dip']], at: 'bottom', h: 152 } },

    { type: 'opener', ch: 'pizza', img: ['pizza-oven', 'Pizza baking in a stone oven'] },
    { type: 'menu', ch: 'pizza', label: 'Classic, Signature & Vegetarian Pizzas', blocks: [{ s: 'pizza-classic' }, { s: 'pizza-veg' }],
      media: { imgs: [['pizza-slices', 'Sliced cheese pizza']], at: 'bottom', h: 222 } },
    { type: 'menu', ch: 'pizza', label: 'Toppings & Extras', blocks: [{ s: 'pizza-toppings' }],
      media: { imgs: [['pizza', 'Pizza topped with onion, red bell pepper, sweet corn, black olives and mushroom']], at: 'top', h: 358 } },

    { type: 'menu', ch: 'wraps', feature: true, label: 'Wraps & Rolls', blocks: [{ s: 'wraps' }],
      media: { imgs: [['wrap', 'Grilled tortilla wraps']], at: 'top', h: 130 } },
    { type: 'menu', ch: 'wraps', label: 'Maggi', blocks: [{ s: 'maggi' }],
      media: { imgs: [['noodles', 'Noodles in a pan']], at: 'top', h: 410 } },

    { type: 'menu', ch: 'mocktails', feature: true, label: 'Mocktails & Lemonades', blocks: [{ s: 'mocktails' }],
      media: { imgs: [['mojito', 'Mojito with lime and mint']], at: 'top', h: 94 } },
    { type: 'menu', ch: 'mocktails', label: 'Pulpy Lemonades', blocks: [{ s: 'pulpy' }],
      media: { imgs: [['lemonade', 'Lemonade with lemon slices']], at: 'top', h: 355 } },

    { type: 'menu', ch: 'mac', feature: true, label: 'Mac & Cheese', blocks: [{ s: 'mac-cheese' }],
      media: { imgs: [['mac-cheese', 'Macaroni and cheese']], at: 'top', h: 316 } },
    { type: 'menu', ch: 'mac', label: 'Rice Bowls', blocks: [{ s: 'rice-bowls' }],
      media: { imgs: [['rice-bowl', 'Rice served with a butter gravy']], at: 'top', h: 382 } },

    { type: 'menu', ch: 'breakfast', feature: true, label: 'Omelettes', blocks: [{ s: 'omelettes' }],
      media: { imgs: [['omelette', 'Omelette served in a pan']], at: 'top', h: 220 } },

    { type: 'contact', label: 'Thank You' },
    { type: 'back', label: 'Back Cover' }
  ];

  /* ---------- lookups ---------- */
  var chapterById = {};
  var sectionById = {};
  MENU.chapters.forEach(function (ch) {
    chapterById[ch.id] = ch;
    ch.sections.forEach(function (s, i) { s.chapter = ch; s.index = i + 1; sectionById[s.id] = s; });
  });

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function rupee(v) { return '<span class="cur">₹</span>' + v; }
  function svg(id, cls) { return '<svg class="' + (cls || id) + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; }

  var DIET = { v: 'Vegetarian', n: 'Non-vegetarian', e: 'Contains egg' };
  function dietMark(d) {
    return d ? '<span class="dm dm--' + d + '" role="img" aria-label="' + DIET[d] + '" title="' + DIET[d] + '"></span>' : '';
  }

  function figure(file, alt, cls, eager) {
    var src = IMG + file + '.jpg';
    return '<figure class="ph ' + (cls || '') + '">' +
      '<img ' + (eager ? 'src="' + src + '"' : 'data-src="' + src + '"') + ' alt="' + esc(alt) + '" decoding="async" draggable="false">' +
      '<span class="ph__fallback" aria-hidden="true">' + svg('bean', 'ph__bean') + '</span>' +
      '</figure>';
  }

  function corners() {
    return '<span class="frame" aria-hidden="true">' +
      svg('orn-corner', 'corner corner--tl') + svg('orn-corner', 'corner corner--tr') +
      svg('orn-corner', 'corner corner--bl') + svg('orn-corner', 'corner corner--br') + '</span>';
  }

  function divider(cls, i) {
    return '<span class="divider ' + (cls || '') + (i != null ? ' rv" style="--i:' + i : '') + '" aria-hidden="true"><i></i>' + svg('orn-diamond', 'divider__gem') + '<i></i></span>';
  }

  function folio(i) {
    return '<footer class="folio" aria-hidden="true"><i></i><span>' + pad(i + 1) + '</span><i></i></footer>';
  }

  function runningHead(text) {
    return '<header class="rhead rv" style="--i:0"><span>Beans N Brewers</span>' + svg('orn-diamond', 'rhead__gem') + '<span>' + esc(text) + '</span></header>';
  }

  /* ---------- MenuItem ---------- */
  function priceHTML(item, section) {
    if (!Array.isArray(item.p)) return '<span class="pc">' + rupee(item.p) + '</span>';
    var cols = section.cols || [];
    if (section.mixed) {
      return item.p.map(function (v, k) {
        return '<span class="pc pc--lab"><i>' + esc(cols[k]) + '</i>' + rupee(v) + '</span>';
      }).join('');
    }
    return item.p.map(function (v, k) {
      return '<span class="pc pc--col"><i class="sr">' + esc(cols[k]) + ' </i>' + rupee(v) + '</span>';
    }).join('');
  }

  function MenuItem(item, section, k) {
    var cls = 'mi rv' + (item.star ? ' mi--star' : '') + (item.addon ? ' mi--addon' : '') + (item.d ? '' : ' mi--plain');
    return '<li class="' + cls + '" style="--i:' + k + '">' +
      '<div class="mi__line">' +
        '<span class="mi__name">' + dietMark(item.diet) +
          (item.addon ? '<em class="mi__tag">Add-on</em>' : '') +
          '<span class="mi__text">' + esc(item.n) + '</span>' +
          (item.hi ? ' <span class="mi__hi" lang="hi">(' + esc(item.hi) + ')</span>' : '') +
        '</span>' +
        '<span class="mi__lead" aria-hidden="true"></span>' +
        '<span class="mi__price">' + priceHTML(item, section) + '</span>' +
      '</div>' +
      (item.d ? '<p class="mi__desc">' + esc(item.d) + '</p>' : '') +
      '</li>';
  }

  function addonsHTML(a, k) {
    var lab = a.cols ? ' <span>(' + a.cols.join(' / ') + ')</span>' : '';
    var list = a.items.map(function (x) {
      var p = Array.isArray(x.p) ? x.p.map(rupee).join(' <b>/</b> ') : rupee(x.p);
      return '<li><span>' + esc(x.n) + '</span> <strong>' + p + '</strong></li>';
    }).join('');
    return '<aside class="addons rv" style="--i:' + k + '"><h4 class="addons__title">' + esc(a.title) + lab + '</h4>' +
      '<ul class="addons__list">' + list + '</ul>' +
      (a.note ? '<p class="addons__note">' + esc(a.note) + '</p>' : '') + '</aside>';
  }

  /* ---------- MenuCategory ---------- */
  function MenuCategory(block, kStart, showTitle) {
    var s = sectionById[block.s];
    var from = block.from || 0;
    var to = block.to == null ? s.items.length : block.to;
    var cont = from > 0;
    var last = to >= s.items.length;
    var k = kStart;
    var h = '<section class="sec" aria-label="' + esc(s.title) + '">';

    if (showTitle !== false) {
      h += '<h3 class="sec__title rv" style="--i:' + (k++) + '">' +
        '<span class="sec__num">' + pad(s.chapter.num) + '.' + s.index + '</span>' +
        '<span class="sec__name">' + esc(s.title) + (cont ? ' <em>continued</em>' : '') + '</span>' +
        '</h3>';
    }
    if (s.intro && !cont) h += '<p class="sec__intro rv" style="--i:' + (k++) + '">' + esc(s.intro) + '</p>';
    if (s.cols && !s.mixed) {
      h += '<div class="cols-head rv" style="--i:' + (k++) + '" aria-hidden="true">' +
        s.cols.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>';
    }
    h += '<ul class="mlist' + (s.cols && !s.mixed ? ' mlist--cols mlist--c' + s.cols.length : '') + '">';
    for (var i = from; i < to; i++) h += MenuItem(s.items[i], s, k++);
    h += '</ul>';
    if (last && s.note) h += '<p class="sec__note rv" style="--i:' + (k++) + '">' + esc(s.note) + '</p>';
    if (last && s.addons) h += addonsHTML(s.addons, k++);
    h += '</section>';
    return { html: h, k: k };
  }

  function mediaHTML(m, cls) {
    var many = m.imgs.length > 1;
    return '<div class="media media--' + (many ? 'duo' : 'one') + ' ' + (cls || '') + ' rv" style="--i:1;--mh:' + m.h + 'px">' +
      m.imgs.map(function (x) { return figure(x[0], x[1]); }).join('') + '</div>';
  }

  /* ---------- MenuPage ---------- */
  function MenuPage(def, i) {
    var ch = chapterById[def.ch];
    var h = '<div class="page__body">' + runningHead(ch.short);
    var k = 2;

    if (def.feature) {
      if (def.media) h += mediaHTML(def.media, 'media--feature');
      h += '<header class="chead rv" style="--i:' + (k++) + '">' +
        '<span class="chead__num">Nº ' + pad(ch.num) + '</span>' +
        '<h2 class="chead__title">' + esc(ch.title) + '</h2>' + divider('chead__div') + '</header>';
      if (ch.intro) h += '<p class="chead__intro rv" style="--i:' + (k++) + '">' + esc(ch.intro) + '</p>';
    } else if (def.media && def.media.at === 'top') {
      h += mediaHTML(def.media);
    }

    var single = def.blocks.length === 1 && def.feature && sectionById[def.blocks[0].s].title === ch.title;
    h += '<div class="page__menu">';
    def.blocks.forEach(function (b) {
      var r = MenuCategory(b, k, !single);
      h += r.html; k = r.k;
    });
    h += '</div>';
    if (def.media && def.media.at === 'bottom' && !def.feature) h += mediaHTML(def.media, 'media--bottom');
    h += '</div>';
    return h;
  }

  /* ---------- OpenerPage ---------- */
  function OpenerPage(def, i) {
    var ch = chapterById[def.ch];
    var subs = ch.sections.map(function (s) { return '<li>' + esc(s.title) + '</li>'; }).join('');
    return figure(def.img[0], def.img[1], 'opener__img') +
      '<div class="opener__veil" aria-hidden="true"></div>' +
      '<div class="opener__body">' +
        '<span class="opener__kicker rv" style="--i:1">Chapter</span>' +
        '<span class="opener__num rv" style="--i:2">' + pad(ch.num) + '</span>' +
        divider('opener__div', 3) +
        '<h2 class="opener__title rv" style="--i:4">' + esc(ch.title) + '</h2>' +
        (ch.intro ? '<p class="opener__intro rv" style="--i:5">' + esc(ch.intro) + '</p>' : '') +
        '<ul class="opener__subs rv" style="--i:6">' + subs + '</ul>' +
      '</div>';
  }

  /* ---------- CoverPage ---------- */
  function CoverPage() {
    return '<div class="cover">' +
      '<div class="cover__top rv" style="--i:0"><span>Model Town</span>' + svg('orn-diamond', 'cover__gem') + '<span>Bathinda</span></div>' +
      '<div class="cover__mono rv" style="--i:1">' + svg('monogram', 'mono') + '</div>' +
      '<h1 class="cover__brand rv" style="--i:2"><span class="w1">Beans</span><span class="amp">n</span><span class="w2">Brewers</span></h1>' +
      '<div class="cover__sub rv" style="--i:3"><i></i><span>Cafe</span><i></i></div>' +
      '<div class="cover__arch rv" style="--i:4">' + figure('cover', 'Latte with leaf latte art in a brown cup', 'cover__img', true) + '</div>' +
      '<p class="cover__title rv" style="--i:5">The Menu</p>' +
      '<button type="button" class="cta rv" style="--i:6" data-goto="1"><span>Explore the Menu</span>' + svg('ico-arrow', 'cta__ico') + '</button>' +
      '</div>';
  }

  /* ---------- WelcomePage ---------- */
  function WelcomePage() {
    var notes = MENU.houseNotes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');
    return '<div class="page__body welcome">' + runningHead('Welcome') +
      '<div class="welcome__arch rv" style="--i:1">' + figure('latte-pour', 'Barista pouring latte art') + '</div>' +
      '<p class="welcome__kicker rv" style="--i:2">Welcome to</p>' +
      '<h2 class="welcome__title rv" style="--i:3">Beans N Brewers</h2>' +
      divider('', 4) +
      '<blockquote class="welcome__quote rv" style="--i:5">“We brew freshly roasted 100% Arabica beans sourced from coffee farms in Karnataka, India.”</blockquote>' +
      '<div class="welcome__notes rv" style="--i:6"><h4>House Notes</h4><ul>' + notes + '</ul></div>' +
      '<ul class="legend rv" style="--i:7" aria-label="Menu symbols">' +
        '<li>' + dietMark('v') + 'Vegetarian</li><li>' + dietMark('n') + 'Non-vegetarian</li><li>' + dietMark('e') + 'Contains egg</li>' +
        '<li><span class="legend__star" aria-hidden="true">' + svg('orn-diamond', 'gem') + '</span>BnB House Special</li>' +
      '</ul>' +
      '</div>';
  }

  /* ---------- ContentsPage ---------- */
  function ContentsPage(firstPageOf) {
    var rows = MENU.chapters.map(function (ch, k) {
      var p = firstPageOf[ch.id];
      return '<li class="rv" style="--i:' + (k + 3) + '"><button type="button" data-goto="' + p + '">' +
        '<span class="toc__num">' + pad(ch.num) + '</span>' +
        '<span class="toc__title">' + esc(ch.title) + '</span>' +
        '<span class="toc__lead" aria-hidden="true"></span>' +
        '<span class="toc__page">' + pad(p + 1) + '</span></button></li>';
    }).join('');
    return '<div class="page__body toc">' + runningHead('Contents') +
      '<p class="toc__kicker rv" style="--i:1">The Menu</p>' +
      '<h2 class="toc__heading rv" style="--i:2">Contents</h2>' +
      '<ol class="toc__list">' + rows + '</ol>' +
      '<div class="toc__strip rv" style="--i:16">' +
        figure('hot-chocolate', 'Hot chocolate being poured') + figure('frappe', 'Cookie frappe') + figure('brownie', 'Chocolate brownies') +
      '</div>' +
      '</div>';
  }

  /* ---------- ContactPage ---------- */
  function ContactPage() {
    var b = MENU.brand;
    return '<div class="page__body contact">' + runningHead('With Gratitude') +
      '<div class="contact__arch rv" style="--i:1">' + figure('coffee-beans', 'Roasted coffee beans') + '</div>' +
      '<h2 class="contact__title rv" style="--i:2">Thank You<br><em>for Being Here</em></h2>' +
      divider('', 3) +
      '<div class="contact__grid">' +
        '<div class="contact__block rv" style="--i:4"><h4>Find Us</h4><p>' + b.address.map(esc).join('<br>') + '</p></div>' +
        '<div class="contact__block rv" style="--i:5"><h4>Call</h4><p><a href="tel:' + b.tel + '">Mobile: ' + esc(b.mobile) + '</a></p></div>' +
      '</div>' +
      '<a class="insta rv" style="--i:6" href="' + b.instagramUrl + '" target="_blank" rel="noopener noreferrer" aria-label="Beans N Brewers on Instagram">' +
        svg('ico-insta', 'insta__ico') + '<span><small>Follow us on Instagram</small>' + esc(b.instagram) + '</span></a>' +
      '<p class="contact__notes rv" style="--i:7">' + MENU.houseNotes.map(esc).join(' &nbsp;·&nbsp; ') + '</p>' +
      '</div>';
  }

  /* ---------- BackCover ---------- */
  function BackCover() {
    var b = MENU.brand;
    return '<div class="cover cover--back">' +
      '<div class="cover__mono rv" style="--i:1">' + svg('monogram', 'mono') + '</div>' +
      '<p class="back__brand rv" style="--i:2">Beans N Brewers</p>' +
      '<div class="cover__sub rv" style="--i:3"><i></i><span>Cafe</span><i></i></div>' +
      '<a class="back__insta rv" style="--i:4" href="' + b.instagramUrl + '" target="_blank" rel="noopener noreferrer">' + svg('ico-insta', 'back__ico') + esc(b.instagram) + '</a>' +
      '<p class="back__addr rv" style="--i:5">' + b.address.map(esc).join(' &nbsp;·&nbsp; ') + '</p>' +
      '<button type="button" class="back__again rv" style="--i:6" data-goto="0">Back to Cover</button>' +
      '</div>';
  }

  /* ---------- build ---------- */
  function build() {
    var firstPageOf = {};
    PLAN.forEach(function (d, i) { if (d.ch && firstPageOf[d.ch] == null) firstPageOf[d.ch] = i; });

    return PLAN.map(function (def, i) {
      var ch = def.ch ? chapterById[def.ch] : null;
      var inner, variant;
      switch (def.type) {
        case 'cover': inner = CoverPage(); variant = 'dark cover-page'; break;
        case 'back': inner = BackCover(); variant = 'dark cover-page'; break;
        case 'opener': inner = OpenerPage(def, i); variant = 'dark opener'; break;
        case 'welcome': inner = WelcomePage(); variant = 'paper'; break;
        case 'contents': inner = ContentsPage(firstPageOf); variant = 'paper'; break;
        case 'contact': inner = ContactPage(); variant = 'paper'; break;
        default: inner = MenuPage(def, i); variant = 'paper menu' + (def.feature ? ' feature' : '');
      }
      var label = def.label || (ch && ch.title) || '';
      var showFolio = def.type !== 'cover' && def.type !== 'back';
      var html = '<article class="page page--' + variant.split(' ').join(' page--') + '" data-index="' + i + '" aria-label="Page ' + (i + 1) + ': ' + esc(label) + '">' +
        (def.type !== 'opener' ? corners() : '') + inner + (showFolio ? folio(i) : '') +
        '</article>';
      var thumb = def.img ? def.img[0] : def.media ? def.media.imgs[0][0] :
        ({ cover: 'cover', welcome: 'latte-pour', contents: 'hot-chocolate', contact: 'coffee-beans' })[def.type] || null;
      return {
        html: html,
        type: def.type,
        label: label,
        chapter: ch ? { id: ch.id, num: ch.num, title: ch.title, short: ch.short } : null,
        thumb: thumb ? IMG + thumb + '.jpg' : null
      };
    });
  }

  window.BNB = window.BNB || {};
  window.BNB.pages = { build: build, pad: pad, chapters: MENU.chapters, firstPageOf: function () {
    var m = {}; PLAN.forEach(function (d, i) { if (d.ch && m[d.ch] == null) m[d.ch] = i; }); return m;
  } };
})();
