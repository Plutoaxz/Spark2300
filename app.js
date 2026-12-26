/* Spark 2300 核心词汇 · 正式前端
 * 数据来自 window.BOOK（data.js）。全部页面离线可用，不依赖外部资源。
 * 路由：#/ 首页 · #/g/<groupId>/<index> 组页 · #/search?q= 搜索
 *       #/favorites 生词本 · #/quiz?range= 听音选词 · #/export 导出
 */
(function () {
  'use strict';

  /* =========================================================
     常量与工具
     ========================================================= */
  var SPEEDS = [1, 0.75, 1.25];
  var SPEED_LABELS = ['1.0×', '0.75×', '1.25×'];
  var QUIZ_SIZE = 10;
  var SPLASH_QUOTES = [
    '今天多记住一个词，明天就少一点慌张。',
    '不必一次全记住，今天先记住这一点。',
    '你背过的每一个词，都会在某个时刻帮你。',
    '慢慢来，比较快。',
    '把不会的变成会的，把会的变成熟的。',
    '现在多背一个，考场多一分底气。',
    '你今天的坚持，就是考场上的熟悉。',
    '别停下，2300 正在慢慢变成你的。',
    '不积跬步，无以至千里。',
    '锲而不舍，金石可镂。',
    '日日行，不怕千万里；常常做，不怕千万事。',
    '道虽迩，不行不至；事虽小，不为不成。',
    '一个词，一步路。',
    '今天，也算数。',
    '你正在靠近。',
    '继续，就好。'
  ];
  var LS_KEYS = {
    mastered: 'spark2300:mastered',
    favs: 'spark2300:favs',
    speed: 'spark2300:speed',
    last: 'spark2300:last',
    quizRange: 'spark2300:quizRange'
  };

  var ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.6"/><path d="M16 16l4.3 4.3"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4.5h10a1 1 0 011 1v14l-6-3.6-6 3.6v-14a1 1 0 011-1z"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.2L12 18V6L7.2 9.5H4z"/><path d="M15.5 9.2a4 4 0 010 5.6"/><path d="M18.2 6.6a7.6 7.6 0 010 10.8"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="M7.5 11.5L12 16l4.5-4.5"/><path d="M5 19.5h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.4 4.4L19 7"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.7l2.55 5.17 5.7.83-4.12 4.02.97 5.68L12 16.72l-5.1 2.68.97-5.68L3.75 9.7l5.7-.83L12 3.7z"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.2"/><path d="M8.3 12.3l2.4 2.4 5-5.1"/></svg>',
    loop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2.6l3.4 3.4L17 9.4"/><path d="M3.6 11.3V9.3a3.3 3.3 0 013.3-3.3h13.2"/><path d="M7 21.4L3.6 18 7 14.6"/><path d="M20.4 12.7v2a3.3 3.3 0 01-3.3 3.3H3.9"/></svg>',
    table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5.5" width="16" height="13" rx="2.5"/><path d="M8 10h8M8 14h5"/></svg>'
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var pad2 = function (n) { return String(n).padStart(2, '0'); };
  var fmtTime = function (t) {
    t = Math.max(0, Number(t) || 0);
    return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var num = function (v, fallback) {
    var n = Number(v);
    return isFinite(n) ? n : fallback;
  };
  var isStandalone = function () {
    try {
      return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    } catch (e) { return false; }
  };
  var reEsc = function (s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function uniqueWords(list) {
    var seen = Object.create(null);
    var n = 0;
    list.forEach(function (e) {
      if (e.w && !seen[e.w]) { seen[e.w] = true; n++; }
    });
    return n;
  }
  var lsGet = function (key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } };
  var lsSet = function (key, val) { try { window.localStorage.setItem(key, val); } catch (e) {} };

  /* =========================================================
     书籍数据归一化
     ========================================================= */
  var BOOK = (function () {
    var src = (window.BOOK && typeof window.BOOK === 'object') ? window.BOOK : {};
    var days = [];
    var groupById = Object.create(null);
    var seenIds = Object.create(null);
    var rawDays = Array.isArray(src.days) ? src.days : [];

    rawDays.forEach(function (rd, di) {
      if (!rd || typeof rd !== 'object') return;
      var dayNo = num(rd.day, di + 1);
      var dayGroups = [];
      var rawGroups = Array.isArray(rd.groups) ? rd.groups : [];

      rawGroups.forEach(function (rg, gi) {
        if (!rg || typeof rg !== 'object') return;
        var gnum = num(rg.group, gi + 1);
        var gid = (rg.id != null && rg.id !== '') ? String(rg.id) : ('d' + dayNo + 'g' + gnum);
        if (groupById[gid]) gid = gid + '-' + (gi + 1);

        var rawEntries = Array.isArray(rg.entries) ? rg.entries : [];
        var list = [];
        var maxE = 0;

        rawEntries.forEach(function (re, ei) {
          if (!re || typeof re !== 'object') return;
          var id = (re.id != null && re.id !== '') ? String(re.id) : (gid + ':' + (re.w || ('w' + ei)));
          if (id.indexOf(':') < 0) id = gid + ':' + id;
          if (seenIds[id]) {
            var k = 2;
            while (seenIds[id + '#' + k]) k++;
            id = id + '#' + k;
          }
          seenIds[id] = true;

          var start = Math.max(0, num(re.s, 0));
          var end = num(re.e, start + 0.6);
          if (end <= start) end = start + 0.6;
          if (end > maxE) maxE = end;

          var senses = Array.isArray(re.senses)
            ? re.senses.map(function (s) { return String(s); })
            : (re.senses ? [String(re.senses)] : []);
          var collocs = Array.isArray(re.collocs)
            ? re.collocs.filter(function (c) { return c && typeof c === 'object'; }).map(function (c) {
                return { en: c.en == null ? '' : String(c.en), zh: c.zh == null ? '' : String(c.zh) };
              })
            : [];

          var item = {
            id: id,
            w: re.w == null ? '' : String(re.w),
            mark: re.mark == null ? '' : String(re.mark),
            ipa: re.ipa == null ? '' : String(re.ipa),
            senses: senses,
            collocs: collocs,
            s: start,
            e: end,
            groupId: gid,
            day: dayNo,
            group: gnum,
            index: list.length
          };
          var hay = item.w + ' ' + item.mark + ' ' + item.ipa;
          senses.forEach(function (t) { hay += ' ' + t; });
          collocs.forEach(function (c) { hay += ' ' + c.en + ' ' + c.zh; });
          item.hay = hay.toLowerCase();
          list.push(item);
        });

        var group = {
          id: gid,
          day: dayNo,
          group: gnum,
          title: (rg.title != null && rg.title !== '') ? String(rg.title) : ('DAY ' + dayNo + ' · GROUP ' + gnum),
          freq: (rg.freq != null && rg.freq !== '')
            ? String(rg.freq)
            : ((rd.freq != null && rd.freq !== '') ? String(rd.freq) : ''),
          audio: (rg.audio != null && rg.audio !== '') ? String(rg.audio) : ('audio/' + gid + '.m4a'),
          duration: Math.max(0, num(rg.duration, 0)),
          maxE: maxE,
          entries: list,
          wordCount: uniqueWords(list)
        };
        groupById[gid] = group;
        dayGroups.push(group);
      });

      days.push({
        day: dayNo,
        freq: (rd.freq != null && rd.freq !== '') ? String(rd.freq) : '',
        groups: dayGroups
      });
    });

    days.sort(function (a, b) { return a.day - b.day; });
    days.forEach(function (d) { d.groups.sort(function (a, b) { return a.group - b.group; }); });

    var groups = [];
    var entries = [];
    days.forEach(function (d) {
      d.groups.forEach(function (g) {
        groups.push(g);
        g.entries.forEach(function (e) { entries.push(e); });
      });
    });

    return {
      generatedAt: src.generatedAt || '',
      days: days,
      groups: groups,
      entries: entries,
      groupById: groupById
    };
  })();

  /* =========================================================
     本地状态（全库共用一套 id）
     ========================================================= */
  var Store = (function () {
    function readArray(key) {
      try {
        var v = JSON.parse(lsGet(key) || '[]');
        return Array.isArray(v) ? v.filter(function (x) { return typeof x === 'string'; }) : [];
      } catch (e) { return []; }
    }
    var mastered = {};
    var favs = {};
    readArray(LS_KEYS.mastered).forEach(function (id) { mastered[id] = true; });
    readArray(LS_KEYS.favs).forEach(function (id) { favs[id] = true; });

    var speedIdx = 0;
    var storedSpeed = parseFloat(lsGet(LS_KEYS.speed) || '1');
    var si = SPEEDS.indexOf(storedSpeed);
    if (si >= 0) speedIdx = si;

    var last = null;
    try {
      var rawLast = JSON.parse(lsGet(LS_KEYS.last) || 'null');
      if (rawLast && typeof rawLast === 'object') last = rawLast;
    } catch (e) {}

    var quizRange = lsGet(LS_KEYS.quizRange) || 'all';

    function saveSet(key, map) {
      lsSet(key, JSON.stringify(Object.keys(map)));
    }

    return {
      isMastered: function (id) { return !!mastered[id]; },
      isFav: function (id) { return !!favs[id]; },
      toggleMastered: function (id) {
        if (mastered[id]) delete mastered[id]; else mastered[id] = true;
        saveSet(LS_KEYS.mastered, mastered);
        return !!mastered[id];
      },
      toggleFav: function (id) {
        if (favs[id]) delete favs[id]; else favs[id] = true;
        saveSet(LS_KEYS.favs, favs);
        return !!favs[id];
      },
      speedIndex: function () { return speedIdx; },
      setSpeedIndex: function (i) {
        speedIdx = ((i % SPEEDS.length) + SPEEDS.length) % SPEEDS.length;
        lsSet(LS_KEYS.speed, String(SPEEDS[speedIdx]));
      },
      getLast: function () { return last; },
      setLast: function (groupId, index) {
        last = { g: groupId, i: index, t: Date.now() };
        lsSet(LS_KEYS.last, JSON.stringify(last));
      },
      quizRange: function () { return quizRange; },
      setQuizRange: function (id) {
        quizRange = id;
        lsSet(LS_KEYS.quizRange, id);
      },
      masteredCount: function () {
        var n = 0;
        BOOK.entries.forEach(function (e) { if (mastered[e.id]) n++; });
        return n;
      },
      favCount: function () {
        var n = 0;
        BOOK.entries.forEach(function (e) { if (favs[e.id]) n++; });
        return n;
      }
    };
  })();

  /* =========================================================
     路由与公共
     ========================================================= */
  var installEvent = null;
  var activeCleanup = null;

  function syncInstall() {
    var can = !!installEvent && !isStandalone();
    $$('[data-install]').forEach(function (b) { b.hidden = !can; });
  }
  function goHome() {
    if (location.hash === '' || location.hash === '#' || location.hash === '#/') renderRoute();
    else location.hash = '#/';
  }

  function parseRoute() {
    var hash = location.hash || '#/';
    if (hash.charAt(0) === '#') hash = hash.slice(1);
    if (!hash) hash = '/';
    var qi = hash.indexOf('?');
    var pathPart = qi >= 0 ? hash.slice(0, qi) : hash;
    var queryPart = qi >= 0 ? hash.slice(qi + 1) : '';
    var params;
    try { params = new URLSearchParams(queryPart); }
    catch (e) { params = { get: function () { return null; } }; }
    var parts = pathPart.split('/').filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    return { name: parts[0] || 'home', parts: parts, query: params };
  }

  function renderRoute() {
    var view;
    var root = document.getElementById('app');
    if (!root) return;
    if (activeCleanup) {
      try { activeCleanup(); } catch (e) {}
      activeCleanup = null;
    }
    var route = parseRoute();
    try {
      if (route.name === 'g') view = viewGroup(route);
      else if (route.name === 'search') view = viewSearch(route);
      else if (route.name === 'favorites' || route.name === 'book') view = viewFavorites();
      else if (route.name === 'quiz') view = viewQuiz(route);
      else if (route.name === 'export') view = viewExport();
      else view = viewHome();
    } catch (e) {
      if (window.console && console.error) console.error(e);
      view = viewHome();
    }
    if (!view) view = viewHome();
    root.innerHTML = '';
    root.appendChild(view.el);
    document.title = view.title || 'Spark 2300';
    activeCleanup = view.cleanup || null;
    try { if (view.mount) view.mount(); } catch (e) { if (window.console && console.error) console.error(e); }
    try { window.scrollTo(0, 0); } catch (e) {}
    syncInstall();
  }

  function firstUnmasteredIndex(group) {
    if (!group) return -1;
    for (var i = 0; i < group.entries.length; i++) {
      if (!Store.isMastered(group.entries[i].id)) return i;
    }
    return -1;
  }

  /* =========================================================
     首页
     ========================================================= */
  function viewHome() {
    var el = document.createElement('div');
    el.className = 'app home';

    var total = BOOK.entries.length;
    var done = Store.masteredCount();
    var pct = total ? Math.round(done / total * 100) : 0;
    var degree = total ? (done / total * 360) : 0;
    var favCount = Store.favCount();
    var studiedGroups = BOOK.groups.filter(function (g) {
      return g.entries.some(function (e) { return Store.isMastered(e.id); });
    }).length;

    var cont = null;
    var last = Store.getLast();
    if (last && BOOK.groupById[last.g]) {
      var lg = BOOK.groupById[last.g];
      if (lg.entries.length) {
        var li = firstUnmasteredIndex(lg);
        if (li < 0) li = clamp(Math.round(num(last.i, 0)), 0, lg.entries.length - 1);
        cont = { group: lg, entry: lg.entries[li], index: li, hasLast: true };
      }
    }
    if (!cont && BOOK.groups.length) {
      var fallbackGroup = BOOK.groups.find(function (x) { return x.entries.length; });
      if (fallbackGroup) {
        var fi = firstUnmasteredIndex(fallbackGroup);
        if (fi < 0) fi = 0;
        cont = { group: fallbackGroup, entry: fallbackGroup.entries[fi], index: fi, hasLast: false };
      }
    }

    var contHtml = cont ? (
      '<a class="continue" href="#/g/' + encodeURIComponent(cont.group.id) + '">' +
        '<span class="continue-ico">' + ICON.play + '</span>' +
        '<span class="continue-txt">' +
          '<span class="continue-k">继续上次 · ' + esc(cont.group.title) + '</span>' +
          '<span class="continue-v">' + esc(cont.entry.w) + (cont.entry.mark ? '<span class="cv-mark">' + esc(cont.entry.mark) + '</span>' : '') + '</span>' +
        '</span>' +
        '<span class="continue-arrow">' + ICON.chevron + '</span>' +
      '</a>'
    ) : '';

    var dayCards = BOOK.days.filter(function (d) { return d.groups.length; }).map(function (d) {
      var dayEntries = [];
      d.groups.forEach(function (g) { dayEntries = dayEntries.concat(g.entries); });
      var gHtml = d.groups.map(function (g) {
        var n = g.entries.length;
        if (!n) {
          return '<span class="gcard disabled">' +
            '<span class="gcard-top"><span class="gcard-label">GROUP ' + esc(g.group) + '</span><span class="gcard-pct">—</span></span>' +
            '<span class="gbar"><i style="width:0%"></i></span>' +
            '<span class="gcard-foot"><span></span><span></span></span>' +
          '</span>';
        }
        var m = g.entries.filter(function (e) { return Store.isMastered(e.id); }).length;
        var p = Math.round(m / n * 100);
        return '<a class="gcard" href="#/g/' + encodeURIComponent(g.id) + '">' +
          '<span class="gcard-top"><span class="gcard-label">GROUP ' + esc(g.group) + '</span><span class="gcard-pct">' + p + '%</span></span>' +
          '<span class="gbar"><i style="width:' + p + '%"></i></span>' +
          '<span class="gcard-foot"><span>' + m + ' / ' + n + '</span><span class="gcard-go">→</span></span>' +
        '</a>';
      }).join('');
      return '<article class="day-card">' +
        '<div class="day-head">' +
          '<div class="day-num"><span class="day-k">DAY</span><b>' + esc(d.day) + '</b></div>' +
          '<div class="day-info">' +
            (d.freq ? '<span class="freq-pill">' + esc(d.freq) + '</span>' : '') +
            '<span class="day-meta">' + d.groups.length + ' 组 · ' + uniqueWords(dayEntries) + ' 词</span>' +
          '</div>' +
        '</div>' +
        '<div class="group-row">' + gHtml + '</div>' +
      '</article>';
    }).join('');

    var quickHtml =
      '<a class="quick" href="#/search">' +
        '<span class="q-ico">' + ICON.search + '</span>' +
        '<span class="q-title">全库搜索</span><span class="q-sub">英文 · 中文</span>' +
      '</a>' +
      '<a class="quick gold" href="#/favorites">' +
        '<span class="q-ico">' + ICON.bookmark + '</span>' +
        '<span class="q-title">生词本</span><span class="q-sub">' + favCount + ' 个收藏</span>' +
      '</a>' +
      '<a class="quick gold" href="#/quiz">' +
        '<span class="q-ico">' + ICON.speaker + '</span>' +
        '<span class="q-title">听音选词</span><span class="q-sub">4 选 1 · 10 题</span>' +
      '</a>' +
      '<a class="quick" href="#/export">' +
        '<span class="q-ico">' + ICON.download + '</span>' +
        '<span class="q-title">导出</span><span class="q-sub">CSV · Anki</span>' +
      '</a>';

    el.innerHTML =
      '<header class="home-top">' +
        '<div class="brand">' +
          '<div class="eyebrow"><span class="spark">SPARK</span><span class="dot">·</span><span>2300 核心词汇</span></div>' +
          '<h1 class="home-title">Spark <em>2300</em></h1>' +
          '<p class="sub">点读 · 听测 · 复习</p>' +
        '</div>' +
        '<button class="install-btn" type="button" data-install hidden>' + ICON.download + '<span>安装</span></button>' +
      '</header>' +
      '<section class="hero card">' +
        '<div class="hero-top">' +
          '<div class="hero-prog">' +
            '<div class="ring ring-lg" style="--deg:' + degree + 'deg"><span class="ringTxt"><b>' + pct + '</b><small>%</small></span></div>' +
            '<div class="hero-copy">' +
              '<div class="kicker">OVERALL</div>' +
              '<div class="hero-title">全库掌握</div>' +
              '<div class="hero-sub">' + done + ' / ' + total + ' 条</div>' +
            '</div>' +
          '</div>' +
          '<div class="hero-stats">' +
            '<div class="hero-stat"><b>' + studiedGroups + '</b><span>已学组</span></div>' +
            '<div class="hero-stat"><b>' + favCount + '</b><span>收藏</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="hero-rule"></div>' +
        contHtml +
      '</section>' +
      '<section class="quick-grid" aria-label="功能">' + quickHtml + '</section>' +
      '<section class="board">' +
        '<div class="section-head"><h2 class="sec-title">课程看板</h2><span class="sec-sub">DAY 1–15</span></div>' +
        '<div class="day-list">' +
          (dayCards || '<div class="empty"><div class="empty-mark">Aa</div><div class="empty-title">Spark 2300</div></div>') +
        '</div>' +
      '</section>' +
      '<footer class="home-foot">SPARK 2300 · CORE VOCABULARY</footer>';

    return {
      el: el,
      title: 'Spark 2300 · 核心词汇',
      mount: function () { syncInstall(); }
    };
  }

  /* =========================================================
     全库搜索
     ========================================================= */
  function highlight(text, terms) {
    var out = esc(text);
    if (!terms || !terms.length) return out;
    var parts = terms.map(function (t) { return esc(t); }).filter(Boolean).map(reEsc);
    if (!parts.length) return out;
    try {
      return out.replace(new RegExp('(' + parts.join('|') + ')', 'gi'), '<mark>$1</mark>');
    } catch (e) { return out; }
  }

  function resultRowHtml(e, terms) {
    var g = BOOK.groupById[e.groupId];
    var groupLabel = g ? g.title : '';
    var firstSense = e.senses.length ? (e.senses[0] + (e.senses.length > 1 ? ' …' : '')) : '';
    var flags = '';
    if (Store.isFav(e.id)) flags += '<span class="flag flag-fav">★</span>';
    if (Store.isMastered(e.id)) flags += '<span class="flag flag-done">✓</span>';
    if (e.collocs.length) flags += '<span class="flag flag-colloc">搭</span>';
    return '<a class="result" href="#/g/' + encodeURIComponent(e.groupId) + '/' + e.index + '">' +
      '<span class="r-main">' +
        '<span class="r-head">' +
          '<span class="r-word">' + highlight(e.w, terms) + '</span>' +
          (e.mark ? '<span class="r-mark">' + esc(e.mark) + '</span>' : '') +
          (e.ipa ? '<span class="r-ipa">' + highlight(e.ipa, terms) + '</span>' : '') +
        '</span>' +
        (firstSense ? '<span class="r-sense">' + highlight(firstSense, terms) + '</span>' : '') +
      '</span>' +
      '<span class="r-side">' +
        '<span class="r-tag">' + esc(groupLabel) + '</span>' +
        '<span class="r-flags">' + flags + '</span>' +
      '</span>' +
    '</a>';
  }

  function viewSearch(route) {
    var q0 = (route.query && route.query.get) ? (route.query.get('q') || '') : '';
    var el = document.createElement('div');
    el.className = 'app subpage';
    el.innerHTML =
      '<header class="page-head">' +
        '<button class="backbtn" type="button" aria-label="返回首页">' + ICON.back + '</button>' +
        '<div class="page-head-text">' +
          '<div class="eyebrow"><span class="spark">SPARK 2300</span><span class="dot">·</span><span>SEARCH</span></div>' +
          '<h1 class="page-title">全库搜索</h1>' +
        '</div>' +
      '</header>' +
      '<div class="search-box card">' +
        '<span class="search-ico">' + ICON.search + '</span>' +
        '<input id="searchInput" type="search" placeholder="英文或中文" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="搜索词条">' +
        '<button class="search-clear" id="searchClear" type="button" aria-label="清空" hidden>' + ICON.x + '</button>' +
      '</div>' +
      '<div class="list-meta" id="searchMeta"></div>' +
      '<div class="result-list" id="searchResults"></div>';

    var input = el.querySelector('#searchInput');
    var clearBtn = el.querySelector('#searchClear');
    var metaEl = el.querySelector('#searchMeta');
    var listEl = el.querySelector('#searchResults');
    var timer = null;

    function syncUrl(q) {
      var h = q ? ('#/search?q=' + encodeURIComponent(q)) : '#/search';
      try { history.replaceState(null, '', h); } catch (e) {}
    }

    function render(q) {
      var terms = String(q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
      clearBtn.hidden = !q;
      if (!terms.length) {
        metaEl.textContent = '';
        listEl.innerHTML = '<div class="empty"><div class="empty-mark">Aa</div><div class="empty-title">英文 · 中文</div></div>';
        return;
      }
      var matches = [];
      var all = BOOK.entries;
      for (var i = 0; i < all.length; i++) {
        var e = all[i];
        var hay = e.hay || '';
        var ok = true;
        for (var j = 0; j < terms.length; j++) {
          if (hay.indexOf(terms[j]) < 0) { ok = false; break; }
        }
        if (ok) matches.push(e);
      }
      var cap = 200;
      metaEl.textContent = matches.length
        ? ('找到 ' + matches.length + ' 条' + (matches.length > cap ? ' · 显示前 ' + cap + ' 条' : ''))
        : '0 条';
      if (!matches.length) {
        listEl.innerHTML = '<div class="empty"><div class="empty-mark">∅</div><div class="empty-title">没有匹配的词条</div></div>';
        return;
      }
      var shown = matches.slice(0, cap);
      var html = '';
      for (var k = 0; k < shown.length; k++) html += resultRowHtml(shown[k], terms);
      listEl.innerHTML = html;
    }

    input.value = q0;

    input.addEventListener('input', function () {
      var q = input.value;
      syncUrl(q.trim());
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () { timer = null; render(q); }, 90);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        if (timer) { clearTimeout(timer); timer = null; }
        render(input.value);
        try { input.blur(); } catch (err) {}
      }
    });
    clearBtn.addEventListener('click', function () {
      input.value = '';
      syncUrl('');
      if (timer) { clearTimeout(timer); timer = null; }
      render('');
      try { input.focus(); } catch (e) {}
    });
    el.querySelector('.backbtn').addEventListener('click', goHome);

    render(q0);

    return {
      el: el,
      title: '全库搜索 · Spark 2300',
      cleanup: function () { if (timer) clearTimeout(timer); },
      mount: function () {
        if (!q0) {
          try { input.focus({ preventScroll: true }); } catch (e) { try { input.focus(); } catch (e2) {} }
        }
      }
    };
  }

  /* =========================================================
     生词本
     ========================================================= */
  function viewFavorites() {
    var el = document.createElement('div');
    el.className = 'app subpage';
    el.innerHTML =
      '<header class="page-head">' +
        '<button class="backbtn" type="button" aria-label="返回首页">' + ICON.back + '</button>' +
        '<div class="page-head-text">' +
          '<div class="eyebrow"><span class="spark">SAVED</span><span class="dot">·</span><span>生词本</span></div>' +
          '<h1 class="page-title">生词本</h1>' +
        '</div>' +
      '</header>' +
      '<section class="stats-strip card" id="favStats"></section>' +
      '<div class="result-list" id="favList"></div>';

    var statsEl = el.querySelector('#favStats');
    var listEl = el.querySelector('#favList');

    function favRowHtml(e) {
      var mastered = Store.isMastered(e.id);
      var sense = e.senses.length ? e.senses[0] : '';
      return '<div class="result fav-row" data-id="' + esc(e.id) + '">' +
        '<a class="r-main" href="#/g/' + encodeURIComponent(e.groupId) + '/' + e.index + '">' +
          '<span class="r-head">' +
            '<span class="r-word">' + esc(e.w) + '</span>' +
            (e.mark ? '<span class="r-mark">' + esc(e.mark) + '</span>' : '') +
            (e.ipa ? '<span class="r-ipa">' + esc(e.ipa) + '</span>' : '') +
          '</span>' +
          (sense ? '<span class="r-sense">' + esc(sense) + '</span>' : '') +
        '</a>' +
        '<div class="r-actions">' +
          '<button class="iconbtn sm check' + (mastered ? ' active' : '') + '" type="button" data-act="done" aria-label="已掌握">' + ICON.checkCircle + '</button>' +
          '<button class="iconbtn sm gold active" type="button" data-act="fav" aria-label="取消收藏">' + ICON.star + '</button>' +
        '</div>' +
      '</div>';
    }

    function renderList() {
      var list = BOOK.entries.filter(function (e) { return Store.isFav(e.id); });
      var done = list.filter(function (e) { return Store.isMastered(e.id); }).length;
      statsEl.innerHTML =
        '<div class="stat"><b>' + list.length + '</b><span>生词</span></div>' +
        '<div class="stat"><b>' + done + '</b><span>已掌握</span></div>' +
        '<div class="stat"><b>' + (list.length - done) + '</b><span>待复习</span></div>';
      if (!list.length) {
        listEl.innerHTML = '<div class="empty"><div class="empty-mark">☆</div><div class="empty-title">暂无收藏</div></div>';
        return;
      }
      var html = '';
      for (var i = 0; i < list.length; i++) html += favRowHtml(list[i]);
      listEl.innerHTML = html;
    }

    listEl.addEventListener('click', function (ev) {
      var btn = (ev.target && ev.target.closest) ? ev.target.closest('button[data-act]') : null;
      if (!btn) return;
      var row = btn.closest('.fav-row');
      if (!row) return;
      var id = row.getAttribute('data-id');
      var act = btn.getAttribute('data-act');
      if (act === 'fav') Store.toggleFav(id);
      else if (act === 'done') Store.toggleMastered(id);
      renderList();
    });

    el.querySelector('.backbtn').addEventListener('click', goHome);
    renderList();

    return { el: el, title: '生词本 · Spark 2300' };
  }

  /* =========================================================
     听音选词
     ========================================================= */
  function viewQuiz(route) {
    var el = document.createElement('div');
    el.className = 'app subpage quiz';
    var wrap = document.createElement('div');
    el.appendChild(wrap);
    var audio = document.createElement('audio');
    audio.preload = 'metadata';
    el.appendChild(audio);

    var state = {
      phase: 'setup',
      range: 'all',
      questions: [],
      qi: 0,
      score: 0,
      answered: false,
      wrong: []
    };

    var requested = (route.query && route.query.get) ? route.query.get('range') : null;
    var saved = Store.quizRange();
    if (requested && (requested === 'all' || BOOK.groupById[requested])) state.range = requested;
    else if (saved && (saved === 'all' || BOOK.groupById[saved])) state.range = saved;
    else state.range = 'all';

    var audioEntry = null;
    var audioGroupId = '';
    var seekToken = 0;

    function onTime() {
      if (!audioEntry) return;
      if (audio.currentTime >= audioEntry.e - 0.02) {
        try { audio.pause(); } catch (e) {}
      }
    }
    function onEnded() { audioEntry = null; }
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('ended', onEnded);

    function rangeLabel(id) {
      if (id === 'all') return '全部';
      var g = BOOK.groupById[id];
      return g ? g.title : '全部';
    }

    function playEntry(entry) {
      if (!entry) return;
      var g = BOOK.groupById[entry.groupId];
      if (!g) return;
      audioEntry = entry;
      var token = ++seekToken;
      var changed = false;
      if (audioGroupId !== g.id) {
        changed = true;
        audioGroupId = g.id;
        try { audio.pause(); } catch (e) {}
        audio.src = g.audio;
        try { audio.load(); } catch (e) {}
      }
      var seek = function () {
        if (token !== seekToken) return;
        try { audio.currentTime = entry.s; } catch (e) {}
      };
      if (!changed && audio.readyState >= 1) seek();
      else audio.addEventListener('loadedmetadata', seek, { once: true });
      try {
        var p = audio.play();
        if (p && typeof p.then === 'function') p.catch(function () {});
      } catch (e) {}
    }

    function buildQuestions(scope) {
      var usable = scope.filter(function (e) { return e.w; });
      var pool = shuffle(usable.slice());
      var picked = pool.slice(0, Math.min(QUIZ_SIZE, pool.length));
      return picked.map(function (entry) {
        var seen = Object.create(null);
        seen[entry.w] = true;
        var options = [entry.w];
        var candidates = shuffle(usable.slice()).concat(shuffle(BOOK.entries.slice()));
        for (var i = 0; i < candidates.length && options.length < 4; i++) {
          var w = candidates[i].w;
          if (!w || seen[w]) continue;
          seen[w] = true;
          options.push(w);
        }
        shuffle(options);
        return { entry: entry, options: options };
      });
    }

    function startRound(rangeId) {
      var scope = BOOK.entries;
      if (rangeId !== 'all') {
        var g = BOOK.groupById[rangeId];
        if (g) scope = g.entries;
        else { state.range = 'all'; rangeId = 'all'; scope = BOOK.entries; }
      }
      if (!scope.length) return;
      try { audio.pause(); } catch (e) {}
      audioEntry = null;
      seekToken++;
      state.phase = 'quiz';
      state.range = rangeId;
      state.questions = buildQuestions(scope);
      state.qi = 0;
      state.score = 0;
      state.answered = false;
      state.wrong = [];
      paintQuestion();
    }

    function paintSetup() {
      var optionHtml = '<option value="all">全部 · ' + BOOK.entries.length + ' 词</option>' +
        BOOK.groups.map(function (g) {
          return '<option value="' + esc(g.id) + '">' + esc(g.title) + ' · ' + g.entries.length + ' 词</option>';
        }).join('');

      wrap.innerHTML =
        '<header class="page-head">' +
          '<button class="backbtn" type="button" aria-label="返回首页">' + ICON.back + '</button>' +
          '<div class="page-head-text">' +
            '<div class="eyebrow"><span class="spark">SPARK 2300</span><span class="dot">·</span><span>LISTENING</span></div>' +
            '<h1 class="page-title">听音选词</h1>' +
          '</div>' +
        '</header>' +
        '<section class="quiz-card card">' +
          '<div class="quiz-hero-ico">' + ICON.speaker + '</div>' +
          '<div class="quiz-kicker">LISTENING QUIZ</div>' +
          '<div class="quiz-lead">4 选 1 · 一轮 10 题</div>' +
          '<label class="field"><span class="field-label">范围</span>' +
            '<span class="select-wrap"><select id="quizRange" aria-label="选择范围">' + optionHtml + '</select></span>' +
          '</label>' +
          '<div class="quiz-facts">' +
            '<span class="fact">4 选 1</span><span class="fact">10 题</span><span class="fact">全库 ' + BOOK.entries.length + ' 词</span>' +
          '</div>' +
          '<button class="btn-primary" id="quizStart" type="button">开始小测</button>' +
        '</section>';

      var sel = wrap.querySelector('#quizRange');
      sel.value = state.range;
      if (!sel.value) { state.range = 'all'; sel.value = 'all'; }
      sel.addEventListener('change', function () {
        state.range = sel.value || 'all';
        Store.setQuizRange(state.range);
      });
      wrap.querySelector('.backbtn').addEventListener('click', goHome);
      wrap.querySelector('#quizStart').addEventListener('click', function () {
        state.range = sel.value || 'all';
        Store.setQuizRange(state.range);
        startRound(state.range);
      });
    }

    function paintQuestion() {
      var q = state.questions[state.qi];
      if (!q) { finishRound(); return; }
      state.answered = false;
      var totalQ = state.questions.length;
      var pct = Math.round(state.qi / totalQ * 100);
      var optionHtml = q.options.map(function (w) {
        return '<button class="opt" type="button" data-w="' + esc(w) + '">' + esc(w) + '</button>';
      }).join('');

      wrap.innerHTML =
        '<header class="page-head">' +
          '<button class="backbtn" type="button" aria-label="返回首页">' + ICON.back + '</button>' +
          '<div class="page-head-text">' +
            '<div class="eyebrow"><span class="spark">LISTENING</span><span class="dot">·</span><span>' + esc(rangeLabel(state.range)) + '</span></div>' +
            '<h1 class="page-title">听音选词</h1>' +
          '</div>' +
          '<div class="quiz-count"><b>' + pad2(state.qi + 1) + '</b><span>/' + pad2(totalQ) + '</span></div>' +
        '</header>' +
        '<div class="quiz-progress"><i style="width:' + pct + '%"></i></div>' +
        '<section class="quiz-card card">' +
          '<button class="quiz-play" id="quizPlay" type="button" aria-label="播放发音">' + ICON.speaker + '</button>' +
          '<div class="quiz-options" id="quizOptions">' + optionHtml + '</div>' +
          '<div class="quiz-feedback" id="quizFeedback" hidden></div>' +
          '<button class="btn-primary" id="quizNext" type="button" hidden>' + (state.qi + 1 >= totalQ ? '查看结果' : '下一题') + '</button>' +
        '</section>';

      wrap.querySelector('.backbtn').addEventListener('click', goHome);
      wrap.querySelector('#quizPlay').addEventListener('click', function () { playEntry(q.entry); });
      var optsEl = wrap.querySelector('#quizOptions');
      optsEl.addEventListener('click', function (ev) {
        var btn = (ev.target && ev.target.closest) ? ev.target.closest('button.opt') : null;
        if (!btn) return;
        answer(btn.getAttribute('data-w'), btn);
      });
      wrap.querySelector('#quizNext').addEventListener('click', nextQuestion);
      playEntry(q.entry);
    }

    function answer(w, btn) {
      if (state.answered || state.phase !== 'quiz') return;
      var q = state.questions[state.qi];
      if (!q) return;
      state.answered = true;
      var correct = (w === q.entry.w);
      if (correct) state.score++; else state.wrong.push(q.entry);

      var optsEl = wrap.querySelector('#quizOptions');
      if (optsEl) {
        optsEl.classList.add('answered');
        $$('.opt', optsEl).forEach(function (b) {
          b.disabled = true;
          if (b.getAttribute('data-w') === q.entry.w) b.classList.add('correct');
          else if (b === btn) b.classList.add('wrong');
        });
      }
      var fb = wrap.querySelector('#quizFeedback');
      if (fb) {
        var entry = q.entry;
        var sense = entry.senses.length ? entry.senses[0] : '';
        fb.hidden = false;
        fb.className = 'quiz-feedback ' + (correct ? 'ok' : 'bad');
        fb.innerHTML =
          '<span class="fb-mark">' + (correct ? ICON.check : ICON.cross) + '</span>' +
          '<span class="fb-text"><b>' + (correct ? '回答正确' : '回答错误') + '</b>' +
            '<span class="fb-answer">' + esc(entry.w) +
              (entry.mark ? ' <sup>' + esc(entry.mark) + '</sup>' : '') +
              (entry.ipa ? ' <span class="fb-ipa">' + esc(entry.ipa) + '</span>' : '') +
              (sense ? '<br><span class="fb-sense">' + esc(sense) + '</span>' : '') +
            '</span>' +
          '</span>';
      }
      var nextBtn = wrap.querySelector('#quizNext');
      if (nextBtn) nextBtn.hidden = false;
    }

    function nextQuestion() {
      if (state.phase !== 'quiz' || !state.answered) return;
      state.qi++;
      if (state.qi >= state.questions.length) finishRound();
      else paintQuestion();
    }

    function finishRound() {
      state.phase = 'result';
      audioEntry = null;
      seekToken++;
      try { audio.pause(); } catch (e) {}
      var totalQ = state.questions.length;
      var pct = totalQ ? Math.round(state.score / totalQ * 100) : 0;
      var wrongHtml = state.wrong.map(function (e) {
        var g = BOOK.groupById[e.groupId];
        return '<a class="wrong-row" href="#/g/' + encodeURIComponent(e.groupId) + '/' + e.index + '">' +
          '<span class="wr-word">' + esc(e.w) + (e.mark ? '<sup>' + esc(e.mark) + '</sup>' : '') + '</span>' +
          '<span class="wr-meta">' + esc(e.ipa || '') + (g ? ' · ' + esc(g.title) : '') + '</span>' +
        '</a>';
      }).join('');

      wrap.innerHTML =
        '<header class="page-head">' +
          '<button class="backbtn" type="button" aria-label="返回首页">' + ICON.back + '</button>' +
          '<div class="page-head-text">' +
            '<div class="eyebrow"><span class="spark">RESULT</span><span class="dot">·</span><span>LISTENING</span></div>' +
            '<h1 class="page-title">本轮结果</h1>' +
          '</div>' +
        '</header>' +
        '<section class="quiz-card card result-card">' +
          '<div class="result-kicker">本轮得分</div>' +
          '<div class="result-score"><b>' + state.score + '</b><span>/ ' + totalQ + '</span></div>' +
          '<div class="result-ring-wrap"><div class="ring ring-lg" style="--deg:' + (totalQ ? (state.score / totalQ * 360) : 0) + 'deg">' +
            '<span class="ringTxt"><b>' + pct + '</b><small>%</small></span></div></div>' +
          (state.wrong.length ? '<div class="result-wrong-title">错词 · ' + state.wrong.length + '</div><div class="wrong-list">' + wrongHtml + '</div>' : '') +
          '<div class="btn-row">' +
            '<button class="btn-primary" id="quizAgain" type="button">再来一轮</button>' +
            '<button class="btn-ghost" id="quizSetup" type="button">更换范围</button>' +
          '</div>' +
          '<a class="result-home" href="#/">返回首页</a>' +
        '</section>';

      wrap.querySelector('.backbtn').addEventListener('click', goHome);
      wrap.querySelector('#quizAgain').addEventListener('click', function () { startRound(state.range); });
      wrap.querySelector('#quizSetup').addEventListener('click', function () {
        state.phase = 'setup';
        paintSetup();
      });
    }

    function cleanup() {
      state.phase = 'idle';
      audioEntry = null;
      seekToken++;
      try { audio.pause(); } catch (e) {}
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('ended', onEnded);
      try {
        audio.removeAttribute('src');
        audio.load();
      } catch (e) {}
    }

    paintSetup();

    return { el: el, title: '听音选词 · Spark 2300', cleanup: cleanup };
  }

  /* =========================================================
     导出
     ========================================================= */
  function csvCell(v) {
    var s = (v == null) ? '' : String(v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function buildCsv() {
    var rows = [['day', 'group', 'word', 'mark', 'ipa', 'senses', 'collocations']];
    BOOK.entries.forEach(function (e) {
      var g = BOOK.groupById[e.groupId];
      rows.push([
        g ? g.day : e.day,
        g ? g.group : e.group,
        e.w,
        e.mark,
        e.ipa,
        e.senses.join('；'),
        e.collocs.map(function (c) { return c.en + '：' + c.zh; }).join('；')
      ]);
    });
    return '\uFEFF' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n') + '\r\n';
  }

  function htmlEsc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function tsvField(s) {
    return String(s == null ? '' : s).replace(/\t/g, ' ').replace(/\r?\n/g, '<br>').trim();
  }

  function buildTsv() {
    var lines = ['#separator:tab', '#html:true'];
    BOOK.entries.forEach(function (e) {
      var front = htmlEsc(e.w) + (e.mark ? ' <sup>' + htmlEsc(e.mark) + '</sup>' : '') +
        (e.ipa ? '<br><span style="color:#6c8592">' + htmlEsc(e.ipa) + '</span>' : '');
      var back = '';
      if (e.senses.length) {
        back += e.senses.map(function (s) { return '<div>' + htmlEsc(s) + '</div>'; }).join('');
      }
      if (e.collocs.length) {
        back += '<div style="margin-top:8px"><b>搭</b></div>' + e.collocs.map(function (c) {
          return '<div><b>' + htmlEsc(c.en) + '</b> <span style="color:#6c8592">' + htmlEsc(c.zh) + '</span></div>';
        }).join('');
      }
      lines.push(tsvField(front) + '\t' + tsvField(back));
    });
    return lines.join('\n') + '\n';
  }

  function downloadFile(filename, text, type) {
    try {
      var blob = new Blob([text], { type: type });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.rel = 'noopener';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 4000);
    } catch (e) {}
  }

  function viewExport() {
    var el = document.createElement('div');
    el.className = 'app subpage';
    el.innerHTML =
      '<header class="page-head">' +
        '<button class="backbtn" type="button" aria-label="返回首页">' + ICON.back + '</button>' +
        '<div class="page-head-text">' +
          '<div class="eyebrow"><span class="spark">SPARK 2300</span><span class="dot">·</span><span>EXPORT</span></div>' +
          '<h1 class="page-title">导出</h1>' +
        '</div>' +
      '</header>' +
      '<div class="export-grid">' +
        '<section class="export-card card">' +
          '<div class="export-ico">' + ICON.table + '</div>' +
          '<div class="export-title">CSV 表格</div>' +
          '<div class="export-desc">全库 ' + BOOK.entries.length + ' 条 · UTF-8</div>' +
          '<div class="export-cols">day · group · word · mark · ipa · senses · collocations</div>' +
          '<button class="btn-primary" id="csvBtn" type="button">下载 CSV</button>' +
        '</section>' +
        '<section class="export-card card gold">' +
          '<div class="export-ico">' + ICON.card + '</div>' +
          '<div class="export-title">Anki 卡片</div>' +
          '<div class="export-desc">Front = word / ipa · Back = senses + 搭</div>' +
          '<div class="export-cols">Front · Back</div>' +
          '<button class="btn-primary" id="tsvBtn" type="button">下载 Anki TSV</button>' +
        '</section>' +
      '</div>';

    el.querySelector('.backbtn').addEventListener('click', goHome);
    el.querySelector('#csvBtn').addEventListener('click', function () {
      downloadFile('spark2300.csv', buildCsv(), 'text/csv;charset=utf-8');
    });
    el.querySelector('#tsvBtn').addEventListener('click', function () {
      downloadFile('spark2300-anki.tsv', buildTsv(), 'text/tab-separated-values;charset=utf-8');
    });

    return { el: el, title: '导出 · Spark 2300' };
  }

  /* =========================================================
     组页（复用试跑页的视觉与交互）
     ========================================================= */
  function renderSense(s) {
    var m = String(s).match(/^([a-z][a-z. \/]*?\.)\s+(.*)$/i);
    if (m) return '<span class="pos">' + esc(m[1]) + '</span> ' + esc(m[2]);
    return esc(s);
  }

  function viewGroup(route) {
    var gid = route.parts[1];
    var group = BOOK.groupById[gid];
    if (!group || !group.entries.length) return viewHome();

    var WORDS = group.entries;
    var explicitIndex = route.parts.length > 2 && route.parts[2] !== undefined;
    var startIdx;
    if (explicitIndex) {
      startIdx = clamp(Math.round(num(route.parts[2], 0)), 0, WORDS.length - 1);
    } else {
      startIdx = firstUnmasteredIndex(group);
      if (startIdx < 0) {
        var lastPos = Store.getLast();
        startIdx = (lastPos && lastPos.g === group.id)
          ? clamp(Math.round(num(lastPos.i, 0)), 0, WORDS.length - 1)
          : 0;
      }
    }
    var el = document.createElement('div');
    el.className = 'app group-page';

    var groupTitleHtml = esc(group.title).replace(/ · /g, ' <span class="hsep">·</span> ');
    var fallbackTotal = Math.max(group.maxE + 0.5, 1);
    var TOTAL = group.duration > 0 ? Math.max(group.duration, group.maxE) : fallbackTotal;

    el.innerHTML =
      '<header class="top">' +
        '<div class="brand">' +
          '<div class="top-row">' +
            '<button class="backbtn mini" id="gBack" type="button" aria-label="返回首页">' + ICON.back + '</button>' +
            '<div class="eyebrow"><span class="spark">SPARK 2300</span>' +
              (group.freq ? '<span class="dot">·</span><span id="freq">' + esc(group.freq) + '</span>' : '') +
            '</div>' +
          '</div>' +
          '<h1 id="groupTitle">' + groupTitleHtml + '</h1>' +
          '<p class="sub" id="sub">' + group.wordCount + ' 词 · ' + WORDS.length + ' 条</p>' +
        '</div>' +
        '<div class="mastery">' +
          '<div class="ring" id="ring"><span class="ringTxt"><b id="mCount">0</b><small>/<span id="mTotal">' + WORDS.length + '</span></small></span></div>' +
          '<span class="mlabel">已掌握</span>' +
        '</div>' +
      '</header>' +
      '<div class="strip-wrap" id="stripWrap"><div class="strip" id="strip"></div></div>' +
      '<section class="card">' +
        '<div class="card-head">' +
          '<div class="word-row"><h2 id="nowWord"></h2></div>' +
          '<span class="entry-idx" id="entryIdx"></span>' +
          '<div class="meta-row">' +
            '<div class="ipa-row"><span class="ipa" id="nowIpa"></span></div>' +
            '<div class="word-acts">' +
              '<button class="iconbtn gold" id="favBtn" type="button" aria-label="收藏这个词">' + ICON.star + '</button>' +
              '<button class="iconbtn check" id="doneBtn" type="button" aria-label="标为已掌握">' + ICON.checkCircle + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="details" id="details">' +
          '<div class="sec" id="sensesSec">' +
            '<div class="sec-head"><span class="sec-label">释义</span><span class="sec-en">meaning</span></div>' +
            '<div class="senses" id="senses"></div>' +
          '</div>' +
          '<div class="sec colloc-sec" id="collocSec">' +
            '<div class="sec-head"><span class="sec-pill">搭</span><span class="sec-label">搭配</span><span class="sec-en">collocations</span></div>' +
            '<div class="collocs" id="collocs"></div>' +
          '</div>' +
        '</div>' +
        '<div class="player">' +
          '<div class="bar-row">' +
            '<span class="time" id="timeNow">0:00</span>' +
            '<div class="bar" id="bar"><div class="bar-fill" id="barFill"></div><div class="bar-knob" id="barKnob"></div></div>' +
            '<span class="time" id="timeTotal">' + fmtTime(TOTAL) + '</span>' +
          '</div>' +
          '<div class="controls">' +
            '<button class="pill" id="loopBtn" type="button" aria-pressed="false">' + ICON.loop + '<span class="loopText">循环</span></button>' +
            '<div class="transport">' +
              '<button class="btn icon" id="prev" type="button" aria-label="上一个词条">' + ICON.prev + '</button>' +
              '<button class="btn play" id="play" type="button" aria-label="播放">' +
                '<svg id="icoPlay" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>' +
                '<svg id="icoPause" viewBox="0 0 24 24" fill="currentColor" style="display:none"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>' +
              '</button>' +
              '<button class="btn icon" id="next" type="button" aria-label="下一个词条">' + ICON.next + '</button>' +
            '</div>' +
            '<button class="pill" id="speedBtn" type="button">1.0×</button>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<audio id="gAudio" preload="metadata"></audio>';

    var byId = function (id) { return el.querySelector('#' + id); };
    var audio = byId('gAudio');
    var strip = byId('strip');
    var wrap = byId('stripWrap');
    var bar = byId('bar');
    var barFill = byId('barFill');
    var barKnob = byId('barKnob');
    var nowWord = byId('nowWord');
    var nowIpa = byId('nowIpa');
    var entryIdx = byId('entryIdx');
    var sensesSec = byId('sensesSec');
    var sensesEl = byId('senses');
    var collocSec = byId('collocSec');
    var collocsEl = byId('collocs');
    var details = byId('details');
    var favBtn = byId('favBtn');
    var doneBtn = byId('doneBtn');
    var timeNow = byId('timeNow');
    var timeTotal = byId('timeTotal');
    var playBtn = byId('play');
    var icoPlay = byId('icoPlay');
    var icoPause = byId('icoPause');
    var loopBtn = byId('loopBtn');
    var speedBtn = byId('speedBtn');
    var mCount = byId('mCount');
    var ring = byId('ring');

    var cur = -1;
    var mode = 'idle';
    var loopOn = false;
    var speedIdx = Store.speedIndex();
    var dragging = false;
    var userStrip = 0;
    var playToken = 0;

    var chips = [];
    WORDS.forEach(function (w, i) {
      var dur = Math.max(0.35, w.e - w.s);
      var width = Math.round(Math.min(150, Math.max(74, dur * 140)));
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.style.width = width + 'px';
      b.dataset.i = String(i);
      var cw = document.createElement('span');
      cw.className = 'cw';
      cw.appendChild(document.createTextNode(w.w + (w.mark ? ' ' : '')));
      if (w.mark) {
        var mk = document.createElement('span');
        mk.className = 'mk';
        mk.textContent = w.mark;
        cw.appendChild(mk);
      }
      b.appendChild(cw);
      if (w.ipa) {
        var ci = document.createElement('span');
        ci.className = 'ci';
        ci.textContent = w.ipa;
        b.appendChild(ci);
      }
      b.addEventListener('click', function () { playFrom(i, loopOn ? 'loop' : 'single'); });
      strip.appendChild(b);
      chips.push(b);
    });

    function setCurrent(i) {
      if (i === cur) return;
      cur = i;
      var w = WORDS[i];
      if (!w) return;

      nowWord.innerHTML = esc(w.w) + (w.mark ? ' <span class="wmark">' + esc(w.mark) + '</span>' : '');
      nowIpa.textContent = w.ipa || '';
      nowIpa.hidden = !w.ipa;
      entryIdx.textContent = pad2(i + 1) + '/' + pad2(WORDS.length);

      sensesEl.innerHTML = '';
      if (w.senses.length) {
        sensesSec.hidden = false;
        w.senses.forEach(function (s) {
          var d = document.createElement('div');
          d.className = 'sense';
          d.innerHTML = renderSense(s);
          sensesEl.appendChild(d);
        });
      } else {
        sensesSec.hidden = true;
      }

      collocsEl.innerHTML = '';
      if (w.collocs.length) {
        collocSec.hidden = false;
        w.collocs.forEach(function (c) {
          var d = document.createElement('div');
          d.className = 'colloc';
          d.innerHTML = '<span class="en">' + esc(c.en) + '</span><span class="zh">' + esc(c.zh) + '</span>';
          collocsEl.appendChild(d);
        });
      } else {
        collocSec.hidden = true;
      }

      var hasContent = w.senses.length || w.collocs.length;
      details.hidden = !hasContent;
      details.scrollTop = 0;

      favBtn.classList.toggle('active', Store.isFav(w.id));
      doneBtn.classList.toggle('active', Store.isMastered(w.id));

      chips.forEach(function (c, k) {
        c.classList.toggle('active', k === i);
        c.classList.toggle('done', k < i);
        c.classList.toggle('mastered', Store.isMastered(WORDS[k].id));
        c.style.setProperty('--p', k < i ? '100%' : '0%');
      });

      followStrip(i);
      fitWord();
      Store.setLast(group.id, i);
    }

    function fitWord() {
      nowWord.style.fontSize = '';
      if (!nowWord.clientWidth) return;
      var fs = parseFloat(window.getComputedStyle(nowWord).fontSize) || 38;
      while (nowWord.scrollWidth > nowWord.clientWidth + 1 && fs > 20) {
        fs -= 1;
        nowWord.style.fontSize = fs + 'px';
      }
    }

    function followStrip(i) {
      if (Date.now() - userStrip < 1500) return;
      var c = chips[i];
      if (!c) return;
      try {
        var left = c.offsetLeft - wrap.offsetLeft - (wrap.clientWidth - c.offsetWidth) / 2;
        wrap.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      } catch (e) {}
    }

    function safePlay() {
      try {
        var p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (e) {}
    }

    function playFrom(i, kind) {
      i = clamp(i, 0, WORDS.length - 1);
      mode = kind;
      setCurrent(i);
      var w = WORDS[i];
      var token = ++playToken;
      var go = function () {
        if (token !== playToken) return;
        var seek = function () {
          if (token !== playToken) return;
          try { audio.currentTime = w.s; } catch (e) {}
          safePlay();
        };
        if (audio.readyState >= 1) {
          seek();
        } else {
          var waited = false;
          var onMeta = function () { if (waited) return; waited = true; audio.removeEventListener('loadedmetadata', onMeta); seek(); };
          audio.addEventListener('loadedmetadata', onMeta);
          try { audio.load(); } catch (e) {}
          setTimeout(onMeta, 1200);
        }
      };
      if (audio.readyState >= 1) {
        go();
      } else {
        go();
      }
    }

    function togglePlay() {
      if (!audio.paused) { try { audio.pause(); } catch (e) {} return; }
      if (loopOn) {
        if (cur < 0) setCurrent(0);
        mode = 'loop';
        var lw = WORDS[cur];
        if (lw && (audio.currentTime < lw.s - 0.1 || audio.currentTime >= lw.e - 0.05)) {
          try { audio.currentTime = lw.s; } catch (e) {}
        }
        safePlay();
        return;
      }
      mode = 'continuous';
      if (cur < 0) {
        setCurrent(0);
        try { audio.currentTime = WORDS[0].s; } catch (e) {}
      } else {
        var w = WORDS[cur];
        if (audio.currentTime >= w.e - 0.05) {
          var n = Math.min(WORDS.length - 1, cur + 1);
          setCurrent(n);
          try { audio.currentTime = WORDS[n].s; } catch (e) {}
        } else if (audio.currentTime < w.s - 0.1) {
          try { audio.currentTime = w.s; } catch (e) {}
        }
      }
      safePlay();
    }

    function setLoop(on) {
      loopOn = !!on;
      loopBtn.classList.toggle('active', loopOn);
      loopBtn.setAttribute('aria-pressed', loopOn ? 'true' : 'false');
      if (audio && !audio.paused) {
        if (loopOn && cur >= 0) {
          mode = 'loop';
          try { audio.currentTime = WORDS[cur].s; } catch (e) {}
        } else if (!loopOn && mode === 'loop') {
          mode = 'continuous';
        }
      }
    }

    function applySpeed() {
      audio.defaultPlaybackRate = SPEEDS[speedIdx];
      audio.playbackRate = SPEEDS[speedIdx];
      speedBtn.textContent = SPEED_LABELS[speedIdx];
    }

    function paintTime(t) {
      var r = clamp(t / TOTAL, 0, 1);
      barFill.style.width = (r * 100) + '%';
      barKnob.style.left = (r * 100) + '%';
      timeNow.textContent = fmtTime(t);
    }

    function seekRatio(r) {
      r = clamp(r, 0, 1);
      try { audio.currentTime = r * TOTAL; } catch (e) {}
      paintTime(r * TOTAL);
    }

    function ratioFromEvent(e) {
      var rect = bar.getBoundingClientRect();
      if (!rect.width) return 0;
      return (e.clientX - rect.left) / rect.width;
    }

    function locate(t) {
      var lo = 0, hi = WORDS.length - 1, ans = 0;
      while (lo <= hi) {
        var mid = (lo + hi) >> 1;
        if (WORDS[mid].s <= t) { ans = mid; lo = mid + 1; } else hi = mid - 1;
      }
      return ans;
    }

    function tick() {
      var t = audio.currentTime || 0;
      paintTime(t);
      if (cur < 0) return;
      var w = WORDS[cur];
      if ((mode === 'single' || mode === 'loop') && t >= w.e - 0.02) {
        if (mode === 'loop') {
          try { audio.currentTime = w.s; } catch (e) {}
          return;
        }
        mode = 'idle';
        try { audio.pause(); } catch (e) {}
        try { audio.currentTime = w.e; } catch (e) {}
        paintTime(w.e);
        return;
      }
      var i = locate(t);
      if (i !== cur) setCurrent(i);
      if (chips[i]) {
        var cw = WORDS[i];
        var p = clamp((t - cw.s) / Math.max(0.001, cw.e - cw.s), 0, 1);
        chips[i].style.setProperty('--p', (p * 100).toFixed(1) + '%');
      }
    }

    function refreshMastered() {
      var n = 0;
      WORDS.forEach(function (w, i) {
        var has = Store.isMastered(w.id);
        if (has) n++;
        chips[i].classList.toggle('mastered', has);
      });
      mCount.textContent = n;
      if (ring) ring.style.setProperty('--deg', (WORDS.length ? n / WORDS.length * 360 : 0) + 'deg');
      var complete = WORDS.length > 0 && n === WORDS.length;
      el.classList.toggle('is-complete', complete);
      document.body.classList.toggle('group-complete', complete);
      if (cur >= 0) doneBtn.classList.toggle('active', Store.isMastered(WORDS[cur].id));
    }

    function applyMeta() {
      if (isFinite(audio.duration) && audio.duration > 0) {
        TOTAL = audio.duration;
        timeTotal.textContent = fmtTime(TOTAL);
        paintTime(audio.currentTime || 0);
      }
      applySpeed();
    }

    function onKey(e) {
      var t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        playFrom((cur < 0 ? 0 : cur) - 1, loopOn ? 'loop' : 'single');
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        playFrom((cur < 0 ? -1 : cur) + 1, loopOn ? 'loop' : 'single');
      }
    }

    playBtn.addEventListener('click', togglePlay);
    byId('prev').addEventListener('click', function () {
      playFrom(cur < 0 ? 0 : cur - 1, loopOn ? 'loop' : 'single');
    });
    byId('next').addEventListener('click', function () {
      playFrom(cur < 0 ? -1 : cur + 1, loopOn ? 'loop' : 'single');
    });
    loopBtn.addEventListener('click', function () { setLoop(!loopOn); });
    speedBtn.addEventListener('click', function () {
      speedIdx = (speedIdx + 1) % SPEEDS.length;
      Store.setSpeedIndex(speedIdx);
      applySpeed();
    });

    bar.addEventListener('pointerdown', function (e) {
      dragging = true;
      bar.classList.add('dragging');
      if (bar.setPointerCapture) { try { bar.setPointerCapture(e.pointerId); } catch (err) {} }
      seekRatio(ratioFromEvent(e));
    });
    bar.addEventListener('pointermove', function (e) { if (dragging) seekRatio(ratioFromEvent(e)); });
    var endDrag = function () {
      if (!dragging) return;
      dragging = false;
      bar.classList.remove('dragging');
    };
    bar.addEventListener('pointerup', endDrag);
    bar.addEventListener('pointercancel', endDrag);

    timeTotal.textContent = fmtTime(TOTAL);
    audio.addEventListener('timeupdate', tick);
    audio.addEventListener('seeked', tick);
    audio.addEventListener('loadedmetadata', applyMeta);
    audio.addEventListener('play', function () {
      icoPlay.style.display = 'none';
      icoPause.style.display = '';
    });
    audio.addEventListener('pause', function () {
      icoPlay.style.display = '';
      icoPause.style.display = 'none';
    });
    audio.addEventListener('ended', function () {
      mode = 'idle';
      setCurrent(WORDS.length - 1);
      paintTime(TOTAL);
    });

    ['pointerdown', 'touchstart', 'wheel'].forEach(function (ev) {
      wrap.addEventListener(ev, function () { userStrip = Date.now(); }, { passive: true });
    });
    wrap.addEventListener('scroll', function () { userStrip = Date.now(); }, { passive: true });

    favBtn.addEventListener('click', function () {
      if (cur < 0) return;
      var on = Store.toggleFav(WORDS[cur].id);
      favBtn.classList.toggle('active', on);
    });
    doneBtn.addEventListener('click', function () {
      if (cur < 0) return;
      var on = Store.toggleMastered(WORDS[cur].id);
      doneBtn.classList.toggle('active', on);
      refreshMastered();
    });

    byId('gBack').addEventListener('click', goHome);

    audio.src = group.audio;
    applySpeed();
    refreshMastered();
    setCurrent(startIdx);
    paintTime(0);

    function cleanup() {
      playToken++;
      mode = 'idle';
      document.body.classList.remove('group-complete');
      try { audio.pause(); } catch (e) {}
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', fitWord);
      try {
        audio.removeAttribute('src');
        audio.load();
      } catch (e) {}
    }

    return {
      el: el,
      title: group.title + ' · Spark 2300',
      cleanup: cleanup,
      mount: function () {
        fitWord();
        document.addEventListener('keydown', onKey);
        window.addEventListener('resize', fitWord);
      }
    };
  }

  /* =========================================================
     安装入口、Service Worker、启动
     ========================================================= */
  window.addEventListener('beforeinstallprompt', function (e) {
    try { e.preventDefault(); } catch (err) {}
    installEvent = e;
    syncInstall();
  });
  window.addEventListener('appinstalled', function () {
    installEvent = null;
    syncInstall();
  });
  document.addEventListener('click', function (e) {
    var target = e.target;
    var btn = (target && target.closest) ? target.closest('[data-install]') : null;
    if (!btn || !installEvent) return;
    var ev = installEvent;
    installEvent = null;
    try { ev.prompt(); } catch (err) {}
    try {
      var choice = ev.userChoice;
      if (choice && typeof choice.then === 'function') {
        choice.then(function () { syncInstall(); }, function () { syncInstall(); });
      } else {
        syncInstall();
      }
    } catch (err) { syncInstall(); }
  });

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', function () {
      try {
        if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
        var p = navigator.serviceWorker.register('./sw.js');
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (e) {}
    });
  }

  function showSplash() {
    if (document.querySelector('.splash')) return;
    var splash = document.createElement('div');
    splash.className = 'splash';
    splash.setAttribute('role', 'presentation');
    var quote = SPLASH_QUOTES[Math.floor(Math.random() * SPLASH_QUOTES.length)];
    splash.innerHTML =
      '<div class="splash-inner">' +
        '<img class="splash-logo" src="icons/icon-192.png" alt="">' +
        '<div class="splash-kicker">CORE VOCABULARY</div>' +
        '<div class="splash-title">Spark <em>2300</em></div>' +
        '<div class="splash-rule"></div>' +
        '<p class="splash-sub">高考英语核心词汇</p>' +
        '<p class="splash-quote">' + esc(quote) + '</p>' +
        '<p class="splash-foot">SPARK 2300</p>' +
      '</div>';
    document.body.appendChild(splash);
    var remove = function () {
      if (splash.parentNode) splash.parentNode.removeChild(splash);
    };
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setTimeout(remove, 2200);
      return;
    }
    setTimeout(function () { splash.classList.add('is-hiding'); }, 1600);
    setTimeout(remove, 2200);
  }

  window.addEventListener('hashchange', renderRoute);
  registerServiceWorker();
  renderRoute();
  showSplash();
})();
