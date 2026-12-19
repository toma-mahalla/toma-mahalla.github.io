/* TOMA concept site — interactions + data */
(function () {
  var DATA = {
    offers: [
      { t: { ar: 'توفير ١', en: 'Saver 1' }, d: { ar: 'كشري بلاس + بيج كولا', en: 'Koshary Plus + Big Cola' }, p: 45, img: 'assets/dish-saver-1.jpg' },
      { t: { ar: 'توفير ٢', en: 'Saver 2' }, d: { ar: 'كشري بلاس + أرز باللبن', en: 'Koshary Plus + rice pudding' }, p: 50, img: 'assets/dish-saver-2.jpg' },
      { t: { ar: 'دويتو', en: 'Duo' }, d: { ar: '٢ كشري بلاس + ٢ عيش تومه + ٢ بيج كولا', en: '2 Koshary Plus + 2 Toma bread + 2 Big Cola' }, p: 100, img: 'assets/dish-saver-duo.jpg' },
      { t: { ar: 'دويتو بلاس', en: 'Duo Plus' }, d: { ar: '٢ كشري بلاس + ٢ عيش تومه + ٢ أرز باللبن', en: '2 Koshary Plus + 2 Toma bread + 2 rice pudding' }, p: 115, img: 'assets/dish-saver-duo-plus.jpg' }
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
      koshary: { type: 'circles', items: [
        { ar: 'ميني تومه', en: 'Mini Toma', p: 18, img: 'assets/dish-koshary.jpg',
          l: { ar: 'طبق صغير، وجبة خفيفة.', en: 'A small bowl for a light bite.' } },
        { ar: 'تومه', en: 'Toma', p: 25, img: 'assets/dish-koshary.jpg',
          l: { ar: 'الحجم الأساسي — عدس وأرز ومكرونة وصلصة.', en: 'The standard bowl: lentils, rice, pasta and sauce.' } },
        { ar: 'تومه اسبيشيال', en: 'Toma Special', p: 35, img: 'assets/dish-koshary.jpg',
          l: { ar: 'زيادة كشري وزيادة تقلية.', en: 'More koshary, more fried onions.' } },
        { ar: 'تومه بلاس', en: 'Toma Plus', p: 40, img: 'assets/dish-koshary.jpg',
          l: { ar: 'الطلب الأشهر — كشري أكتر ومكونات زيادة.', en: 'The favourite: more koshary and more toppings.' } },
        { ar: 'تومه تريبل', en: 'Toma Triple', p: 45, img: 'assets/dish-koshary.jpg',
          l: { ar: 'لمين بياكل بجد.', en: 'For a proper appetite.' } },
        { ar: 'تومه كواترو', en: 'Toma Quattro', p: 60, img: 'assets/dish-koshary.jpg',
          l: { ar: 'يكفي اتنين.', en: 'Enough for two.' } },
        { ar: 'تومه جراند', en: 'Toma Grand', p: 65, img: 'assets/dish-koshary.jpg',
          l: { ar: 'أكبر طبق عندنا — للمشاركة.', en: 'The biggest bowl, made for sharing.' } }
      ] },
      tawagen: { type: 'rows', items: [
        { ar: 'كازروله تشكن', en: 'Chicken casserole', p: 55, img: 'assets/dish-tawagen-chicken.jpg',
          l: { ar: 'مكرونة بالفرن مع قطع فراخ متبلة.', en: 'Baked pasta with marinated chicken.' } },
        { ar: 'كازروله ميت', en: 'Meat casserole', p: 55, img: 'assets/dish-tawagen-meat.jpg',
          l: { ar: 'مكرونة بالفرن مع لحمة مفرومة.', en: 'Baked pasta with minced beef.' } },
        { ar: 'كازروله سجق', en: 'Sausage casserole', p: 55, img: 'assets/dish-tawagen-sausage.jpg',
          l: { ar: 'مكرونة بالفرن مع سجق بلدي.', en: 'Baked pasta with local sausage.' } }
      ] },
      fattah: { type: 'rows', items: [
        { ar: 'فتة شاورما', en: 'Shawarma fattah', p: 55, img: 'assets/dish-fattah.jpg',
          l: { ar: 'أرز وعيش محمص وشاورما وصلصة توم.', en: 'Rice, toasted bread, shawarma and garlic sauce.' } }
      ] },
      sweet: { type: 'rows', items: [
        { ar: 'أرز باللبن', en: 'Rice pudding', p: 20, img: 'assets/dish-sweet-ricepudding.jpg',
          l: { ar: 'أرز باللبن بلدي بالقرفة.', en: 'Home-style rice pudding with cinnamon.' } },
        { ar: 'كريم كراميل', en: 'Creme caramel', p: 20, img: 'assets/dish-sweet-caramel.jpg',
          l: { ar: 'كريم كراميل بكراميل سايح.', en: 'Creme caramel with runny caramel.' } }
      ] },
      sides: { type: 'rows', items: [
        { ar: 'عيش تومه', en: 'Toma bread', p: 10, img: 'assets/dish-side-bread.jpg',
          l: { ar: 'عيش بلدي طازة من فرن الفرع.', en: 'Fresh baladi bread from the branch oven.' } },
        { ar: 'صلصة وسط', en: 'Medium sauce', p: 10, img: 'assets/dish-side-sauce.jpg',
          l: { ar: 'صلصة كشري بالخل والشطة.', en: 'Koshary sauce with vinegar and chilli.' } },
        { ar: 'علبة دقة وسط', en: 'Medium dakka', p: 7, img: 'assets/dish-side-dakka.jpg',
          l: { ar: 'دقة بالليمون والكمون.', en: 'Dakka with lemon and cumin.' } },
        { ar: 'تومية', en: 'Toumiya', p: 3, img: 'assets/dish-side-toumiya.jpg',
          l: { ar: 'تومية بالليمون.', en: 'Toumiya with lemon.' } },
        { ar: 'تقلية', en: 'Fried onions', p: 10, img: 'assets/dish-side-onions.jpg',
          l: { ar: 'بصل محمر مقرمش.', en: 'Crisp fried onions.' } },
        { ar: 'صلصة فتة وسط', en: 'Medium fattah sauce', p: 10, img: 'assets/dish-side-fattah-sauce.jpg',
          l: { ar: 'صلصة فتة بالخل.', en: 'Fattah sauce with vinegar.' } },
        { ar: 'حمص', en: 'Chickpeas', p: 10, img: 'assets/dish-side-chickpeas.jpg',
          l: { ar: 'حمص مسلوق.', en: 'Boiled chickpeas.' } },
        { ar: 'عدس', en: 'Lentils', p: 10, img: 'assets/dish-side-lentils.jpg',
          l: { ar: 'عدس أسود مسلوق.', en: 'Boiled black lentils.' } }
      ] },
      drinks: { type: 'rows', items: [
        { ar: 'مياه صغيرة', en: 'Small water', p: 8, img: 'assets/dish-drink-water-small.jpg',
          l: { ar: 'زجاجة ٦٠٠ مل.', en: '600 ml bottle.' } },
        { ar: 'مياه كبيرة', en: 'Large water', p: 10, img: 'assets/dish-drink-water-large.jpg',
          l: { ar: 'زجاجة ١.٥ لتر.', en: '1.5 L bottle.' } },
        { ar: 'في كولا كانز', en: 'V Cola can', p: 20, img: 'assets/dish-drink-cola-can.jpg',
          l: { ar: 'كانز مبرد.', en: 'Chilled can.' } },
        { ar: 'سلاش', en: 'Slush', p: 20, img: 'assets/dish-drink-slush.jpg',
          l: { ar: 'سلاش فواكه.', en: 'Fruit slush.' } },
        { ar: 'بيج كولا صغير', en: 'Small Big Cola', p: 10, img: 'assets/dish-drink-cola-small.jpg',
          l: { ar: 'بيج كولا صغير.', en: 'Small Big Cola.' } }
      ] },
      savers: { type: 'rows', items: [
        { ar: 'توفير ١', en: 'Saver 1', p: 45, img: 'assets/dish-saver-1.jpg',
          l: { ar: 'كشري بلاس + بيج كولا، بسعر أقل.', en: 'Koshary Plus + Big Cola, for less.' } },
        { ar: 'توفير ٢', en: 'Saver 2', p: 50, img: 'assets/dish-saver-2.jpg',
          l: { ar: 'كشري بلاس + أرز بلبن.', en: 'Koshary Plus + rice pudding.' } },
        { ar: 'دويتو', en: 'Duo', p: 100, img: 'assets/dish-saver-duo.jpg',
          l: { ar: '٢ كشري بلاس + ٢ عيش + ٢ بيج كولا.', en: '2 Koshary Plus + 2 bread + 2 Big Cola.' } },
        { ar: 'دويتو بلاس', en: 'Duo Plus', p: 115, img: 'assets/dish-saver-duo-plus.jpg',
          l: { ar: '٢ كشري بلاس + ٢ عيش + ٢ أرز بلبن.', en: '2 Koshary Plus + 2 bread + 2 rice pudding.' } }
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
  var dish = 0;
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
        return '<button type="button" class="mcell' + (i === dish ? ' on' : '') + '" data-dish="' + i + '">' +
          '<span class="mcircle">' + it.p + '</span><span>' + T(it) + '</span></button>';
      }).join('') + '</div>';
    } else {
      host.innerHTML = '<div class="dish-grid">' + m.items.map(function (it, i) {
        return '<button type="button" class="dcard' + (i === dish ? ' on' : '') + '" data-dish="' + i + '">' +
          (it.img ? '<img src="' + it.img + '" alt="" loading="lazy">' : '<span class="dph"></span>') +
          '<b>' + T(it) + '</b>' +
          '<span class="price"><b>' + it.p + '</b><i>' + (lang === 'ar' ? 'ج' : 'EGP') + '</i></span></button>';
      }).join('') + '</div>';
    }
  }

  function defaultDish(key) {
    var m = DATA.menu[key], i;
    for (i = 0; i < m.items.length; i++) { if (m.items[i].img) return i; }
    return 0;
  }

  function renderDish() {
    var host = $('#dishPanel'); if (!host) return;
    var m = DATA.menu[cat], it = m.items[dish] || m.items[0];
    var c = DATA.cats.filter(function (x) { return x.key === cat; })[0];
    var has = !!it.img;
    host.innerHTML =
      '<div class="dish-media' + (has ? '' : ' empty') + '">' +
        (has ? '<img src="' + it.img + '" alt="' + T(it) + '">' : '') +
      '</div>' +
      '<div class="dish-body">' +
        '<p class="dish-cat">' + T(c) + '</p>' +
        '<h3 class="dish-name">' + T(it) + '<i>' + (lang === 'ar' ? it.en : it.ar) + '</i></h3>' +
        '<p class="dish-line">' + (it.l ? T(it.l) : '') + '</p>' +
        '<div class="dish-buy">' +
          '<span class="dish-price"><b>' + it.p + '</b><i>' + (lang === 'ar' ? 'ج' : 'EGP') + '</i></span>' +
          '<button class="dish-add" type="button" data-order>' + (lang === 'ar' ? 'اطلب' : 'Order') + '</button>' +
        '</div>' +
      '</div>';
    host.classList.remove('swap');
    void host.offsetWidth;
    host.classList.add('swap');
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
    renderOffers(); renderChips(); renderDish(); renderPanel(); renderBranches(); renderCities();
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
    var d = t.closest('[data-dish]');
    if (d) { dish = parseInt(d.dataset.dish, 10) || 0; renderPanel(); renderDish(); return; }
    var chip = t.closest('[data-cat]');
    if (chip) { cat = chip.dataset.cat; dish = defaultDish(cat); renderChips(); renderPanel(); renderDish(); return; }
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
  renderOffers(); renderChips(); renderDish(); renderPanel(); renderBranches(); renderCities();
})();
