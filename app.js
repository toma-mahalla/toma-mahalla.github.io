/* TOMA concept site — interactions + data */
(function () {
  var DATA = {
    offers: [
      { t: { ar: 'توفير ١', en: 'Saver 1' }, d: { ar: 'كشري بلاس + بيج كولا', en: 'Koshary Plus + Big Cola' }, p: 45, img: 'assets/food-1.jpg' },
      { t: { ar: 'توفير ٢', en: 'Saver 2' }, d: { ar: 'كشري بلاس + أرز باللبن', en: 'Koshary Plus + rice pudding' }, p: 50, img: 'assets/food-2.jpg' },
      { t: { ar: 'دويتو', en: 'Duo' }, d: { ar: '٢ كشري بلاس + ٢ عيش تومه + ٢ بيج كولا', en: '2 Koshary Plus + 2 Toma bread + 2 Big Cola' }, p: 100, img: 'assets/food-3.jpg' },
      { t: { ar: 'دويتو بلاس', en: 'Duo Plus' }, d: { ar: '٢ كشري بلاس + ٢ عيش تومه + ٢ أرز باللبن', en: '2 Koshary Plus + 2 Toma bread + 2 rice pudding' }, p: 115, img: 'assets/food-1.jpg' }
    ],
    cats: [
      { key: 'koshary', ar: 'كشري', en: 'Koshary' },
      { key: 'tawagen', ar: 'طواجن', en: 'Tawagen' },
      { key: 'fattah', ar: 'فتة', en: 'Fattah' },
      { key: 'sweet', ar: 'حلو', en: 'Desserts' },
      { key: 'sides', ar: 'مقبلات', en: 'Sides' },
      { key: 'drinks', ar: 'مشروبات', en: 'Drinks' },
      { key: 'savers', ar: 'منيو التوفير', en: 'Savers' }
    ],
    menu: {
      koshary: { type: 'circles', on: 3, items: [
        { ar: 'ميني تومه', en: 'Mini Toma', p: 18 },
        { ar: 'تومه', en: 'Toma', p: 25 },
        { ar: 'تومه اسبيشيال', en: 'Toma Special', p: 35 },
        { ar: 'تومه بلاس', en: 'Toma Plus', p: 40 },
        { ar: 'تومه تريبل', en: 'Toma Triple', p: 45 },
        { ar: 'تومه كواترو', en: 'Toma Quattro', p: 60 },
        { ar: 'تومه جراند', en: 'Toma Grand', p: 65 }
      ] },
      tawagen: { type: 'rows', items: [
        { ar: 'كازروله تشكن', en: 'Chicken casserole', p: 55 },
        { ar: 'كازروله ميت', en: 'Meat casserole', p: 55 },
        { ar: 'كازروله سجق', en: 'Sausage casserole', p: 55 }
      ] },
      fattah: { type: 'rows', items: [
        { ar: 'فتة شاورما', en: 'Shawarma fattah', p: 55 }
      ] },
      sweet: { type: 'rows', items: [
        { ar: 'أرز باللبن', en: 'Rice pudding', p: 20 },
        { ar: 'كريم كراميل', en: 'Creme caramel', p: 20 }
      ] },
      sides: { type: 'rows', items: [
        { ar: 'عيش تومه', en: 'Toma bread', p: 10 },
        { ar: 'صلصة وسط', en: 'Medium sauce', p: 10 },
        { ar: 'علبة دقة وسط', en: 'Medium dakka', p: 7 },
        { ar: 'تومية', en: 'Toumiya', p: 3 },
        { ar: 'تقلية', en: 'Fried onions', p: 10 },
        { ar: 'صلصة فتة وسط', en: 'Medium fattah sauce', p: 10 },
        { ar: 'حمص', en: 'Chickpeas', p: 10 },
        { ar: 'عدس', en: 'Lentils', p: 10 }
      ] },
      drinks: { type: 'rows', items: [
        { ar: 'مياه صغيرة', en: 'Small water', p: 8 },
        { ar: 'مياه كبيرة', en: 'Large water', p: 10 },
        { ar: 'في كولا كانز', en: 'V Cola can', p: 20 },
        { ar: 'سلاش', en: 'Slush', p: 20 },
        { ar: 'بيج كولا صغير', en: 'Small Big Cola', p: 10 }
      ] },
      savers: { type: 'rows', items: [
        { ar: 'توفير ١ — كشري بلاس + بيج كولا', en: 'Saver 1 — Koshary Plus + Big Cola', p: 45 },
        { ar: 'توفير ٢ — كشري بلاس + أرز بلبن', en: 'Saver 2 — Koshary Plus + rice pudding', p: 50 },
        { ar: 'دويتو — ٢ بلاس + ٢ عيش + ٢ بيج كولا', en: 'Duo — 2 Plus + 2 bread + 2 Big Cola', p: 100 },
        { ar: 'دويتو بلاس — ٢ بلاس + ٢ عيش + ٢ أرز بلبن', en: 'Duo Plus — 2 Plus + 2 bread + 2 rice pudding', p: 115 }
      ] }
    },
    branches: [
      { ar: 'المحلة الكبرى', en: 'Mahalla El-Kubra', slug: '/mahalla-el-kubra', c: { ar: '٢ فرع', en: '2 branches' }, on: true },
      { ar: 'طنطا', en: 'Tanta', slug: '/tanta', c: { ar: '٣ فروع', en: '3 branches' } },
      { ar: 'المنصورة', en: 'Mansoura', slug: '/mansoura', c: { ar: '٢ فرع', en: '2 branches' } },
      { ar: 'القاهرة', en: 'Cairo', slug: '/cairo', c: { ar: '٤ فروع', en: '4 branches' } },
      { ar: 'الزقازيق', en: 'Zagazig', slug: '/zagazig', c: { ar: 'فرع', en: '1 branch' } },
      { ar: 'بنها', en: 'Banha', slug: '/banha', c: { ar: 'فرع', en: '1 branch' } },
      { ar: 'قليوب', en: 'Qalyub', slug: '/qalyub', c: { ar: 'فرع', en: '1 branch' } },
      { ar: 'سمنود', en: 'Samannoud', slug: '/samannoud', c: { ar: 'فرع', en: '1 branch' } },
      { ar: 'أسيوط', en: 'Assiut', slug: '/assuit', c: { ar: 'فرع', en: '1 branch' } }
    ],
    cities: [
      { ar: 'المحلة الكبرى', en: 'Mahalla El-Kubra', slug: '/mahalla-el-kubra' },
      { ar: 'طنطا', en: 'Tanta', slug: '/tanta' },
      { ar: 'المنصورة', en: 'Mansoura', slug: '/mansoura' },
      { ar: 'القاهرة', en: 'Cairo', slug: '/cairo' },
      { ar: 'أسيوط', en: 'Assiut', slug: '/assuit' }
    ]
  };

  var lang = 'ar';
  var cat = 'koshary';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var T = function (o) { return o[lang]; };

  /* ---------- renderers ---------- */
  function renderOffers() {
    var host = $('#offerList'); if (!host) return;
    host.innerHTML = DATA.offers.map(function (o) {
      return '<article class="offer">' +
        '<img class="thumb" src="' + o.img + '" alt="">' +
        '<h4>' + T(o.t) + '</h4>' +
        '<p>' + T(o.d) + '</p>' +
        '<div class="rule"></div>' +
        '<div class="row"><span class="price"><b>' + o.p + '</b><i>' + (lang === 'ar' ? 'ج' : 'EGP') + '</i></span>' +
        '<button class="get" type="button" data-order>' + (lang === 'ar' ? 'اطلب' : 'Order') +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button></div></article>';
    }).join('');
  }

  function renderChips() {
    var host = $('#menuChips'); if (!host) return;
    host.innerHTML = DATA.cats.map(function (c) {
      return '<button type="button" data-cat="' + c.key + '" class="' + (c.key === cat ? 'on' : '') + '">' + T(c) + '</button>';
    }).join('');
  }

  function renderPanel() {
    var host = $('#menuPanel'); if (!host) return;
    var m = DATA.menu[cat];
    if (m.type === 'circles') {
      host.innerHTML = '<div class="menu-circles">' + m.items.map(function (it, i) {
        return '<div class="mcell' + (i === m.on ? ' on' : '') + '">' +
          '<span class="mcircle">' + it.p + '</span><span>' + T(it) + '</span></div>';
      }).join('') + '</div>';
    } else {
      host.innerHTML = '<div class="menu-rows">' + m.items.map(function (it) {
        return '<div class="mrow"><b>' + T(it) + '</b><span class="dots"></span>' +
          '<span class="price"><b>' + it.p + '</b><i>' + (lang === 'ar' ? 'ج' : 'EGP') + '</i></span></div>';
      }).join('') + '</div>';
    }
  }

  function renderBranches() {
    var host = $('#branchGrid'); if (!host) return;
    host.innerHTML = DATA.branches.map(function (b) {
      return '<a class="bcard' + (b.on ? ' on' : '') + '" href="#branches">' +
        '<span class="nm"><b>' + T(b) + '</b><i>' + b.slug + '</i></span>' +
        '<span class="cnt">' + T(b.c) + '</span></a>';
    }).join('');
  }

  function renderCities() {
    var host = $('#footCities'); if (!host) return;
    host.innerHTML = DATA.cities.map(function (c) {
      return '<li><b>' + T(c) + '</b><i>' + c.slug + '</i></li>';
    }).join('');
  }

  /* ---------- language ---------- */
  function applyLang(next) {
    lang = next;
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-en]').forEach(function (el) {
      if (!el.dataset.ar) el.dataset.ar = el.textContent;
      el.textContent = lang === 'ar' ? el.dataset.ar : el.dataset.en;
    });
    var top = $('#langTop'); if (top) top.textContent = lang === 'ar' ? 'EN' : 'AR';
    var dr = $('#langDrawer span');
    if (dr) { dr.textContent = lang === 'ar' ? 'English' : 'العربية'; }
    renderOffers(); renderChips(); renderPanel(); renderBranches(); renderCities();
    if (confirmText) showConfirm(confirmText);
  }

  /* ---------- drawer ---------- */
  var drawer = $('#drawer'), scrim = $('#scrim'), burger = $('#burger');
  function openDrawer() {
    drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false');
    scrim.hidden = false; burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true');
    scrim.hidden = true; burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  burger.addEventListener('click', openDrawer);
  scrim.addEventListener('click', closeDrawer);
  $('#drawerX').addEventListener('click', closeDrawer);
  $$('#drawer .drawer-links a').forEach(function (a) { a.addEventListener('click', closeDrawer); });

  /* ---------- order sheet ---------- */
  var sheet = $('#sheet'), sheetScrim = $('#sheetScrim');
  function openSheet() {
    sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false');
    sheetScrim.hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeSheet() {
    sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true');
    sheetScrim.hidden = true; document.body.style.overflow = '';
  }
  sheetScrim.addEventListener('click', closeSheet);
  $('#sheetX').addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeSheet(); closeDrawer(); }
  });

  /* ---------- delivery / pickup ---------- */
  var confirmText = null;
  var dBox = $('#dConfirm');
  function showConfirm(mode) {
    confirmText = mode;
    if (!dBox) return;
    dBox.hidden = false;
    dBox.textContent = lang === 'ar'
      ? (mode === 'delivery'
        ? 'تمام — توصيل من فرع المحلة الكبرى. الأوردر بيتأكد على 19397 أو من تطبيق تومة.'
        : 'تمام — استلام من فرع المحلة الكبرى، ٧١ شارع البحر. الأوردر بيتأكد على 19397 أو من تطبيق تومة.')
      : (mode === 'delivery'
        ? 'Got it. Delivery from the Mahalla El‑Kubra branch. Orders are confirmed on 19397 or in the TOMA app.'
        : 'Got it. Pickup at the Mahalla El‑Kubra branch, 71 El Bahr St. Orders are confirmed on 19397 or in the TOMA app.');
  }

  /* ---------- delegated clicks ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('[data-order]')) { e.preventDefault(); openSheet(); return; }
    var mode = t.closest('[data-mode]');
    if (mode) { showConfirm(mode.dataset.mode); return; }
    var chip = t.closest('[data-cat]');
    if (chip) { cat = chip.dataset.cat; renderChips(); renderPanel(); return; }
  });

  $('#langTop').addEventListener('click', function () { applyLang(lang === 'ar' ? 'en' : 'ar'); });
  $('#langDrawer').addEventListener('click', function () { applyLang(lang === 'ar' ? 'en' : 'ar'); });

  /* ---------- sticky nav shadow ---------- */
  var nav = $('#navstrip');
  window.addEventListener('scroll', function () {
    if (nav) nav.classList.toggle('stuck', window.scrollY > 40);
  }, { passive: true });

  /* ---------- boot ---------- */
  $$('[data-en]').forEach(function (el) { el.dataset.ar = el.textContent; });
  renderOffers(); renderChips(); renderPanel(); renderBranches(); renderCities();
})();
