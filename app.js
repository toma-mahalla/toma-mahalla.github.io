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
        { ar: 'ميني تومه', en: 'Mini Toma', p: 18, img: 'assets/dish-koshary-18.jpg',
          l: { ar: 'طبق صغير، وجبة خفيفة.', en: 'A small bowl for a light bite.' } },
        { ar: 'تومه', en: 'Toma', p: 25, img: 'assets/dish-koshary-25.jpg',
          l: { ar: 'الحجم الأساسي — عدس وأرز ومكرونة وصلصة.', en: 'The standard bowl: lentils, rice, pasta and sauce.' } },
        { ar: 'تومه اسبيشيال', en: 'Toma Special', p: 35, img: 'assets/dish-koshary-35.jpg',
          l: { ar: 'زيادة كشري وزيادة تقلية.', en: 'More koshary, more fried onions.' } },
        { ar: 'تومه بلاس', en: 'Toma Plus', p: 40, img: 'assets/dish-koshary-40.jpg',
          l: { ar: 'الطلب الأشهر — كشري أكتر ومكونات زيادة.', en: 'The favourite: more koshary and more toppings.' } },
        { ar: 'تومه تريبل', en: 'Toma Triple', p: 45, img: 'assets/dish-koshary-45.jpg',
          l: { ar: 'لمين بياكل بجد.', en: 'For a proper appetite.' } },
        { ar: 'تومه كواترو', en: 'Toma Quattro', p: 60, img: 'assets/dish-koshary-60.jpg',
          l: { ar: 'يكفي اتنين.', en: 'Enough for two.' } },
        { ar: 'تومه جراند', en: 'Toma Grand', p: 65, img: 'assets/dish-koshary-65.jpg',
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
      { ar: 'المنصورة', en: 'Mansoura', slug: '/mansoura', c: { ar: 'فرع', en: '1 branch' } },
      { ar: 'القاهرة', en: 'Cairo', slug: '/cairo', c: { ar: '٣ فروع', en: '3 branches' } },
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

  /* ---------- restaurant contact ---------- */
  /* The restaurant's number as customers write it. The WhatsApp checkout link is derived from it,
     so this is the only place the number lives. Change it here only. */
  var PHONE_LOCAL = '01098709645';
  var WA_NUMBER = '20' + PHONE_LOCAL.replace(/^0/, ''); /* international, digits only */
  var CART_KEY = 'toma_cart_v1';

  /* ---------- branches ----------
     One flat list of branches, each carrying its city. The picker groups it by city at render
     time: pick the city first, then the branch inside it, and its search box matches city
     names too, so typing "المحلة" surfaces both Mahalla branches. Adding or renaming a branch
     is one edit here.
     While any entry still has placeholder: true the site keeps the old single-branch wording
     and the picker stays hidden, so a deploy before the real list arrives can never show
     placeholder names to a visitor. */
  var BRANCHES = [
    /* Mahalla El-Kubra */
    { id: 'mh-abdelnem', city: { ar: 'المحلة الكبرى', en: 'Mahalla El-Kubra' },
      name: { ar: 'ش عبد النعم سالم', en: 'Abd El-Ne\'m Salem St' },
      addr: { ar: 'ش عبد النعم سالم، المحلة الكبرى', en: 'Abd El-Ne\'m Salem St, Mahalla El-Kubra' } },
    { id: 'mh-bahr', city: { ar: 'المحلة الكبرى', en: 'Mahalla El-Kubra' },
      name: { ar: '٧١ ش البحر', en: '71 El Bahr St' },
      addr: { ar: '٧١ ش البحر، المحلة الكبرى', en: '71 El Bahr St, Mahalla El-Kubra' } },
    /* Tanta */
    { id: 'tn-bahr', city: { ar: 'طنطا', en: 'Tanta' },
      name: { ar: 'ش البحر', en: 'El Bahr St' },
      addr: { ar: 'ش البحر، طنطا', en: 'El Bahr St, Tanta' } },
    { id: 'tn-mall', city: { ar: 'طنطا', en: 'Tanta' },
      name: { ar: 'مول طنطا', en: 'Tanta Mall' },
      addr: { ar: 'مول طنطا، طنطا', en: 'Tanta Mall, Tanta' } },
    { id: 'tn-helw', city: { ar: 'طنطا', en: 'Tanta' },
      name: { ar: '٢ ش الحلو', en: '2 El Helw St' },
      addr: { ar: '٢ ش الحلو، طنطا', en: '2 El Helw St, Tanta' } },
    /* Cairo */
    { id: 'ca-nozha', city: { ar: 'القاهرة', en: 'Cairo' },
      name: { ar: 'النزهة — ش جمال عبد الناصر', en: 'El Nozha, Gamal Abd El-Nasser St' },
      addr: { ar: 'ش جمال عبد الناصر، النزهة، القاهرة', en: 'Gamal Abd El-Nasser St, El Nozha, Cairo' } },
    { id: 'ca-tahrir', city: { ar: 'القاهرة', en: 'Cairo' },
      name: { ar: 'وسط البلد — ميدان التوفيقية', en: 'Downtown, El Tahrir Sq' },
      addr: { ar: 'ميدان التوفيقية، وسط البلد، القاهرة', en: 'El Tahrir Sq, Downtown, Cairo' } },
    { id: 'ca-talaat', city: { ar: 'القاهرة', en: 'Cairo' },
      name: { ar: 'وسط البلد — ش طلعت حرب', en: 'Downtown, Talaat Harb St' },
      addr: { ar: 'ش طلعت حرب، وسط البلد، القاهرة', en: 'Talaat Harb St, Downtown, Cairo' } },
    /* Mansoura */
    { id: 'mn-mitkhamis', city: { ar: 'المنصورة', en: 'Mansoura' },
      name: { ar: 'ميت خميس — ش الجمهورية', en: 'Mit Khamis, El Gomhoreya St' },
      addr: { ar: 'ميت خميس، ش الجمهورية، المنصورة', en: 'Mit Khamis, El Gomhoreya St, Mansoura' } },
    /* Assiut */
    { id: 'as-assiut', city: { ar: 'أسيوط', en: 'Assiut' },
      name: { ar: 'أسيوط', en: 'Assiut' },
      addr: { ar: 'أسيوط', en: 'Assiut' } },
    /* Qalyub */
    { id: 'ql-komashfin', city: { ar: 'قليوب', en: 'Qalyub' },
      name: { ar: 'كوم اشفين — ش الجمهورية', en: 'Kom Ashfin, El Gomhoreya St' },
      addr: { ar: 'كوم اشفين، ش الجمهورية، قليوب', en: 'Kom Ashfin, El Gomhoreya St, Qalyub' } },
    /* Banha */
    { id: 'bn-zaghloul', city: { ar: 'بنها', en: 'Banha' },
      name: { ar: 'ش سعد زغلول', en: 'Saad Zaghloul St' },
      addr: { ar: 'ش سعد زغلول، بنها', en: 'Saad Zaghloul St, Banha' } },
    /* Zagazig */
    { id: 'zg-ismail', city: { ar: 'الزقازيق', en: 'Zagazig' },
      name: { ar: 'ش الشهيد أحمد إسماعيل', en: 'El Shaheed Ahmed Ismail St' },
      addr: { ar: 'ش الشهيد أحمد إسماعيل، الزقازيق', en: 'El Shaheed Ahmed Ismail St, Zagazig' } },
    /* Samannoud */
    { id: 'sm-saidi', city: { ar: 'سمنود', en: 'Samannoud' },
      name: { ar: 'برج الصعيدي', en: 'El Saidi Tower' },
      addr: { ar: 'سمنود، برج الصعيدي بجوار الحكمة، الغربية', en: 'Samannoud, El Saidi Tower next to El Hekma, Gharbia' } }
  ];
  var BRANCHES_READY = BRANCHES.every(function (b) { return !b.placeholder; });
  var BRANCH_KEY = 'toma_branch_v1';
  var branchId = 'mh-bahr';   /* 71 El Bahr St, the branch the page described before the picker */
  var SINGLE_AR = 'فرع المحلة الكبرى', SINGLE_EN = 'Mahalla El-Kubra branch';
  var SINGLE_ADDR = { ar: '٧١ شارع البحر', en: '71 El Bahr St' };
  var bCity = '', bQuery = '';   /* picker state, this visit only */
  function branch() {
    for (var i = 0; i < BRANCHES.length; i++) if (BRANCHES[i].id === branchId) return BRANCHES[i];
    return BRANCHES[0];
  }
  function branchName() { return BRANCHES_READY ? T(branch().name) : (lang === 'ar' ? SINGLE_AR : SINGLE_EN); }
  function branchShort() { return BRANCHES_READY ? T(branch().name) + ' · ' + T(branch().city) : (lang === 'ar' ? SINGLE_AR : SINGLE_EN); }
  function branchAddr() { return BRANCHES_READY ? T(branch().addr) : T(SINGLE_ADDR); }
  function branchCityName() { return BRANCHES_READY ? T(branch().city) : (lang === 'ar' ? 'المحلة الكبرى' : 'Mahalla El-Kubra'); }
  function branchCities() {
    var out = [];
    BRANCHES.forEach(function (b) {
      if (!out.some(function (c) { return c.ar === b.city.ar; })) out.push(b.city);
    });
    return out;
  }
  function loadBranch() {
    try { var v = localStorage.getItem(BRANCH_KEY); if (v && BRANCHES.some(function (b) { return b.id === v; })) branchId = v; } catch (e) {}
  }
  function saveBranch() { try { localStorage.setItem(BRANCH_KEY, branchId); } catch (e) {} }
  var PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10" r="2.4" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>';
  var CHEV = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  var lang = 'ar';
  var cat = 'koshary';
  var dish = 0;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var T = function (o) { return o[lang]; };

  /* ---------- renderers ---------- */
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u0623\u0625\u0622]/g, '\u0627')
      .replace(/\u0629/g, '\u0647')
      .replace(/\u0649/g, '\u064a')
      .replace(/\u0640/g, '');
  }

  function renderBranch() {
    var host = $('#branchPick');
    if (host) {
      if (!BRANCHES_READY) {
        host.classList.remove('pick');
        host.innerHTML = '<p class="pill-pin">' + PIN + '<span>' + (lang === 'ar' ? SINGLE_AR : SINGLE_EN) + '</span></p>';
      } else {
        host.classList.add('pick');
        host.innerHTML = '<button type="button" class="bpill on" id="branchOpen" aria-haspopup="dialog" aria-expanded="false">' +
          PIN + '<span>' + branchName() + '</span>' + CHEV + '</button>';
      }
    }
    var ob = $('#offerBranch'); if (ob) ob.textContent = branchShort();
    var df = $('#delivFrom'); if (df) df.textContent = (lang === 'ar' ? 'من ' : 'From ') + branchAddr();
    var pf = $('#pickupFrom'); if (pf) pf.textContent = (lang === 'ar' ? 'من ' : 'From ') + branchAddr();
    renderBranchSheet();
  }

  /* city first, then the branch inside it; the search box matches city names too */
  function renderBranchSheet() {
    if (!BRANCHES_READY) return;
    var t = $('#bTitle');
    if (t) t.textContent = lang === 'ar' ? 'اختار الفرع' : 'Choose a branch';
    var inp = $('#bSearch');
    if (inp) inp.placeholder = lang === 'ar' ? 'اكتب اسم الفرع أو المدينة' : 'Search a branch or a city';
    var cities = $('#bCities');
    if (cities) {
      cities.innerHTML = '<button type="button" class="bcity' + (bCity ? '' : ' on') + '" data-bcity="">' +
        (lang === 'ar' ? 'كل الفروع' : 'All branches') + '</button>' +
        branchCities().map(function (c) {
          var on = bCity === c.ar;
          return '<button type="button" class="bcity' + (on ? ' on' : '') + '" data-bcity="' + c.ar + '">' + T(c) + '</button>';
        }).join('');
    }
    var list = $('#bList'); if (!list) return;
    var q = norm(bQuery.trim());
    var rows = BRANCHES.filter(function (b) {
      if (bCity && b.city.ar !== bCity) return false;
      if (!q) return true;
      return norm(b.name.ar + ' ' + b.name.en + ' ' + b.city.ar + ' ' + b.city.en + ' ' + b.addr.ar + ' ' + b.addr.en).indexOf(q) !== -1;
    });
    if (!rows.length) {
      list.innerHTML = '<p class="bempty">' + (lang === 'ar' ? 'مفيش فرع بالاسم ده.' : 'No branch matches that.') + '</p>';
      return;
    }
    list.innerHTML = rows.map(function (b) {
      var on = b.id === branchId;
      return '<button type="button" class="brow' + (on ? ' on' : '') + '" data-branch="' + b.id + '" aria-pressed="' + on + '">' +
        '<span class="brow-main"><b>' + T(b.name) + '</b><i>' + T(b.city) + '</i></span>' +
        '<span class="brow-addr">' + T(b.addr) + '</span>' +
        (on ? '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '') +
        '</button>';
    }).join('');
  }

  function openBranchSheet() {
    var sh = $('#bSheet'), sc = $('#bScrim'), op = $('#branchOpen');
    if (!sh || !BRANCHES_READY) return;
    bQuery = ''; var inp = $('#bSearch'); if (inp) inp.value = '';
    bCity = ''; renderBranchSheet();
    sh.classList.add('open'); sh.setAttribute('aria-hidden', 'false');
    if (sc) sc.hidden = false;
    if (op) op.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    var i2 = $('#bSearch'); if (i2) setTimeout(function () { try { i2.focus(); } catch (e) {} }, 60);
  }
  function closeBranchSheet() {
    var sh = $('#bSheet'), sc = $('#bScrim'), op = $('#branchOpen');
    if (!sh) return;
    sh.classList.remove('open'); sh.setAttribute('aria-hidden', 'true');
    if (sc) sc.hidden = true;
    if (op) op.setAttribute('aria-expanded', 'false');
    if (!document.querySelector('.cart.open')) document.body.style.overflow = '';
  }

  function renderOffers() {
    var host = $('#offerList'); if (!host) return;
    host.innerHTML = DATA.offers.map(function (o, i) {
      return '<article class="offer">' +
        '<img class="thumb" src="' + o.img + '" alt="">' +
        '<h4>' + T(o.t) + '</h4>' +
        '<p>' + T(o.d) + '</p>' +
        '<div class="rule"></div>' +
        '<div class="row"><span class="price"><b>' + o.p + '</b><i>' + (lang === 'ar' ? 'ج' : 'EGP') + '</i></span>' +
        '<button class="get" type="button" data-add="savers:' + i + '">' + (lang === 'ar' ? 'أضف للسلة' : 'Add to cart') +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>' +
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
        return '<div class="mcell' + (i === dish ? ' on' : '') + '">' +
          '<button type="button" class="mcell-pick" data-dish="' + i + '">' +
            '<span class="mcircle">' + it.p + '</span><span class="mname">' + T(it) + '</span>' +
          '</button>' +
          '<button type="button" class="mcell-add" data-add="' + cat + ':' + i + '">' + (lang === 'ar' ? 'أضف' : 'Add') + '</button>' +
        '</div>';
      }).join('') + '</div>';
    } else {
      host.innerHTML = '<div class="dish-grid">' + m.items.map(function (it, i) {
        return '<div class="dcard' + (i === dish ? ' on' : '') + '">' +
          '<button type="button" class="dcard-pick" data-dish="' + i + '">' +
            (it.img ? '<img src="' + it.img + '" alt="" loading="lazy">' : '<span class="dph"></span>') +
            '<b>' + T(it) + '</b>' +
            '<span class="price"><b>' + it.p + '</b><i>' + (lang === 'ar' ? 'ج' : 'EGP') + '</i></span>' +
          '</button>' +
          '<button type="button" class="dcard-add" data-add="' + cat + ':' + i + '">' + (lang === 'ar' ? 'أضف للسلة' : 'Add to cart') + '</button>' +
        '</div>';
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
          '<button class="dish-add" type="button" data-add="' + cat + ':' + dish + '">' + (lang === 'ar' ? 'أضف للسلة' : 'Add to cart') + '</button>' +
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


  /* ---------- cart ---------- */
  var cart = [];

  function loadCart() {
    try { cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch (e) { cart = []; }
    if (!Array.isArray(cart)) cart = [];
    cart = cart.filter(function (l) { return l && l.k && l.q > 0 && typeof l.p === 'number'; });
  }
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function cartQty() { return cart.reduce(function (n, l) { return n + l.q; }, 0); }
  function cartTotal() { return cart.reduce(function (n, l) { return n + l.q * l.p; }, 0); }
  function findLine(k) { return cart.filter(function (l) { return l.k === k; })[0]; }

  function itemByKey(k) {
    var parts = String(k).split(':'), c = parts[0], i = parseInt(parts[1], 10);
    var m = DATA.menu[c];
    if (!m || !m.items || !m.items[i]) return null;
    var it = m.items[i];
    return { k: k, ar: it.ar, en: it.en, p: it.p, img: it.img || '' };
  }

  function addToCart(k) {
    var it = itemByKey(k); if (!it) return;
    var line = findLine(k);
    if (line) { line.q += 1; } else { it.q = 1; cart.push(it); }
    saveCart(); renderCart();
    toast(lang === 'ar' ? 'اتضاف للسلة ✓' : 'Added to cart ✓');
    bump();
  }

  function setQty(k, q) {
    cart.forEach(function (l) { if (l.k === k) l.q = q; });
    cart = cart.filter(function (l) { return l.q > 0; });
    saveCart(); renderCart();
  }

  function money(n) { return lang === 'ar' ? n + ' ج.م' : n + ' EGP'; }

  function waMessage() {
    var lines = cart.map(function (l) { return l.q + ' x ' + l.ar + ' - ' + (l.q * l.p) + ' ج.م'; });
    return 'أوردر من موقع تومة — ' + (BRANCHES_READY ? branch().addr.ar : SINGLE_ADDR.ar) + '\n\n' +
      lines.join('\n') +
      '\n\nالإجمالي: ' + cartTotal() + ' ج.م\n\n' +
      'اكتب بياناتك قبل ما تبعت الرسالة:\nالاسم: \nرقم التواصل: \nالعنوان: ';
  }
  function waHref() { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(waMessage()); }

  function renderCart() {
    var n = cartQty();
    var badge = $('#cartN'), btn = $('#cartBtn'), top = $('#cartCountTop');
    if (badge) { badge.textContent = n; badge.hidden = n === 0; }
    if (btn) btn.setAttribute('aria-label', (lang === 'ar' ? 'السلة' : 'Cart') + ' (' + n + ')');
    if (top) top.textContent = n ? '(' + n + ')' : '';

    var body = $('#cartBody'), foot = $('#cartFoot');
    if (!body || !foot) return;

    if (!cart.length) {
      body.innerHTML = '<div class="cart-empty">' +
        '<b>' + (lang === 'ar' ? 'السلة فاضية' : 'Your cart is empty') + '</b>' +
        '<p>' + (lang === 'ar' ? 'اختار من المنيو واضغط «أضف للسلة» تحت أي طبق.' : 'Pick something from the menu and tap “Add to cart”.') + '</p>' +
        '<button type="button" class="cart-browse" data-browse>' + (lang === 'ar' ? 'تصفح المنيو' : 'Browse the menu') + '</button>' +
        '</div>';
      foot.innerHTML = '';
      return;
    }

    body.innerHTML = cart.map(function (l) {
      var nm = lang === 'ar' ? l.ar : (l.en || l.ar);
      return '<div class="cl">' +
        (l.img ? '<img class="cl-img" src="' + l.img + '" alt="">' : '<span class="cl-img cl-ph"></span>') +
        '<div class="cl-main">' +
          '<b class="cl-name">' + nm + '</b>' +
          '<span class="cl-unit">' + money(l.p) + '</span>' +
          '<div class="cl-q">' +
            '<button type="button" data-dec="' + l.k + '" aria-label="−">−</button>' +
            '<b>' + l.q + '</b>' +
            '<button type="button" data-inc="' + l.k + '" aria-label="+">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="cl-side"><b class="cl-tot">' + (l.q * l.p) + '</b>' +
          '<button type="button" class="cl-x" data-del="' + l.k + '" aria-label="' + (lang === 'ar' ? 'شيل' : 'Remove') + '">✕</button>' +
        '</div>' +
      '</div>';
    }).join('');

    foot.innerHTML =
      '<div class="cart-tot"><span>' + (lang === 'ar' ? 'الإجمالي' : 'Total') + '</span>' +
        '<b>' + cartTotal() + '<i>' + (lang === 'ar' ? 'ج.م' : 'EGP') + '</i></b></div>' +
      '<a class="cart-checkout" id="cartCheckout" href="' + waHref() + '" target="_blank" rel="noopener">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6a9.4 9.4 0 0 0-8.1 14.1L2.6 21.4l4.8-1.3A9.4 9.4 0 1 0 12 2.6z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 7.6c-.3 0-.7.1-.9.5-.3.4-.9 1-.9 2.1 0 1.2.9 2.4 1 2.6.1.2 1.7 2.8 4.2 3.8 1.9.8 2.3.7 2.8.6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.1-.1-.1-.2-.2-.5-.3l-1.5-.7c-.2-.1-.4 0-.5.1l-.7.9c-.1.2-.3.2-.5.1-.3-.1-1.2-.5-2.1-1.3-.8-.7-1.3-1.5-1.4-1.8-.1-.2 0-.3.1-.4l.4-.5c.1-.2.2-.3.2-.5.1-.2 0-.4 0-.5l-.7-1.6c-.2-.4-.4-.4-.6-.4z" fill="currentColor"/></svg>' +
        '<span>' + (lang === 'ar' ? 'اطلب' : 'Order') + '</span></a>' +
      '<p class="cart-hint">' + (lang === 'ar' ? 'هيتبعت لـ ' + branchAddr() + '. واتساب هيفتح برسالة فيها الأوردر كله جاهزة.' : 'Goes to ' + branchAddr() + '. WhatsApp opens with the whole order written out.') + '</p>' +
      '<button type="button" class="cart-alt" data-order-sheet>' + (lang === 'ar' ? 'أو اطلب من التطبيق أو على 19397' : 'Or order in the app / on 19397') + '</button>';
  }

  var cartEl = $('#cart'), cartScrim = $('#cartScrim');
  function openCart() {
    if (!cartEl) return;
    var tt = $('#toast');
    if (tt) { tt.classList.remove('on'); clearTimeout(toastT); }
    renderCart();
    cartEl.classList.add('open'); cartEl.setAttribute('aria-hidden', 'false');
    if (cartScrim) cartScrim.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    if (!cartEl) return;
    cartEl.classList.remove('open'); cartEl.setAttribute('aria-hidden', 'true');
    if (cartScrim) cartScrim.hidden = true;
    document.body.style.overflow = '';
  }
  if (cartScrim) cartScrim.addEventListener('click', closeCart);
  var cartX = $('#cartX'); if (cartX) cartX.addEventListener('click', closeCart);

  var toastT = null;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    if (cartEl && cartEl.classList.contains('open')) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('on'); }, 1700);
  }
  function bump() {
    var btn = $('#cartBtn'); if (!btn) return;
    btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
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
    renderBranch(); renderOffers(); renderChips(); renderDish(); renderPanel(); renderBranches(); renderCities(); renderCart();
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
    if (e.key === 'Escape') { closeSheet(); closeDrawer(); closeCart(); closeBranchSheet(); }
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
        ? 'تمام — توصيل من ' + branchAddr() + '. الأوردر بيتأكد على 19397 أو من تطبيق تومة.'
        : 'تمام — استلام من ' + branchAddr() + '. الأوردر بيتأكد على 19397 أو من تطبيق تومة.')
      : (mode === 'delivery'
        ? 'Got it. Delivery from ' + branchAddr() + '. Orders are confirmed on 19397 or in the TOMA app.'
        : 'Got it. Pickup at ' + branchAddr() + '. Orders are confirmed on 19397 or in the TOMA app.');
  }

  /* ---------- delegated clicks ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('#branchOpen')) { e.preventDefault(); openBranchSheet(); return; }
    if (t.closest('#bSheetX') || t.closest('#bScrim')) { closeBranchSheet(); return; }
    var bc = t.closest('[data-bcity]');
    if (bc) { bCity = bc.dataset.bcity; renderBranchSheet(); return; }
    var bp = t.closest('[data-branch]');
    if (bp) {
      branchId = bp.dataset.branch; saveBranch();
      closeBranchSheet(); renderBranch(); renderCart();
      toast(lang === 'ar' ? 'الفرع اتغير ✓' : 'Branch updated ✓');
      return;
    }
    var add = t.closest('[data-add]');
    if (add) { e.preventDefault(); addToCart(add.dataset.add); return; }
    var inc = t.closest('[data-inc]');
    if (inc) { var li = findLine(inc.dataset.inc); if (li) setQty(li.k, li.q + 1); return; }
    var dec = t.closest('[data-dec]');
    if (dec) { var ld = findLine(dec.dataset.dec); if (ld) setQty(ld.k, ld.q - 1); return; }
    var del = t.closest('[data-del]');
    if (del) { setQty(del.dataset.del, 0); return; }
    if (t.closest('[data-browse]')) {
      closeCart();
      var menuEl = $('#menu');
      if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (t.closest('[data-order-sheet]')) { e.preventDefault(); openSheet(); return; }
    if (t.closest('#cartBtn')) { openCart(); return; }
    if (t.closest('[data-order]')) {
      e.preventDefault();
      if (cartQty()) { openCart(); }
      else {
        var mEl = $('#menu');
        if (mEl) mEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    var mode = t.closest('[data-mode]');
    if (mode) { showConfirm(mode.dataset.mode); return; }
    var d = t.closest('[data-dish]');
    if (d) { dish = parseInt(d.dataset.dish, 10) || 0; renderPanel(); renderDish(); return; }
    var chip = t.closest('[data-cat]');
    if (chip) { cat = chip.dataset.cat; dish = defaultDish(cat); renderChips(); renderPanel(); renderDish(); return; }
  });

  $('#langTop').addEventListener('click', function () { applyLang(lang === 'ar' ? 'en' : 'ar'); });
  $('#langDrawer').addEventListener('click', function () { applyLang(lang === 'ar' ? 'en' : 'ar'); });

  /* ---------- branch picker search ---------- */
  var bSearchEl = $('#bSearch');
  if (bSearchEl) bSearchEl.addEventListener('input', function () { bQuery = bSearchEl.value; renderBranchSheet(); });

  /* ---------- sticky nav shadow ---------- */
  var nav = $('#navstrip');
  window.addEventListener('scroll', function () {
    if (nav) nav.classList.toggle('stuck', window.scrollY > 40);
  }, { passive: true });

  /* ---------- boot ---------- */
  $$('[data-en]').forEach(function (el) { el.dataset.ar = el.textContent; });
  loadCart(); loadBranch();
  renderBranch(); renderOffers(); renderChips(); renderDish(); renderPanel(); renderBranches(); renderCities(); renderCart();
})();
