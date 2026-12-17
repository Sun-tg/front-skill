(function () {
  'use strict';

  var DATA = Array.isArray(window.STYLE_DATA) ? window.STYLE_DATA.slice() : [];
  if (!DATA.length) return;

  var FRAME_W = 1140;
  var FRAME_H = 713;
  var PHONE_W = 390;
  var PHONE_H = 844;
  var MAX_COMPARE = 4;

  var grid = document.getElementById('grid');
  var q = document.getElementById('q');
  var sortSel = document.getElementById('sort');
  var statusSel = document.getElementById('status');
  var countEl = document.getElementById('count');
  var tabsEl = document.getElementById('tabs');
  var emptyEl = document.getElementById('empty');
  var themeBtn = document.getElementById('themeBtn');
  var drawer = document.getElementById('drawer');
  var drawerBody = document.getElementById('drawerBody');
  var scrim = document.getElementById('scrim');
  var compareBar = document.getElementById('compareBar');
  var compareInfo = document.getElementById('compareInfo');
  var compareOpen = document.getElementById('compareOpen');
  var compareClear = document.getElementById('compareClear');
  var compareEl = document.getElementById('compare');
  var compareGrid = document.getElementById('compareGrid');
  var compareCount = document.getElementById('compareCount');
  var compareClose = document.getElementById('compareClose');
  var toTop = document.getElementById('toTop');

  var TYPE_LABELS = {
    'General': '通用',
    'Mobile': '移动端',
    'BI/Analytics': '数据分析',
    'Landing Page': '落地页',
    'Platform/System': '平台系统',
    'Platform/Material': '平台材质'
  };
  var TYPE_ORDER = ['General', 'Mobile', 'BI/Analytics', 'Landing Page', 'Platform/System', 'Platform/Material'];
  var COMPLEXITY_RANK = { 'Low': 0, 'Medium': 1, 'High': 2 };

  var activeType = 'all';
  var activeStatus = 'all';
  var sortKey = 'no';
  var compareSet = new Set();
  var cardMap = new Map();
  var lastFocus = null;
  var toast = null;
  var undoState = null;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function isMobileStyle(item) {
    return item.type === 'Mobile' || /-mobile($|\.)/.test(item.id);
  }

  function pageUrl(item) {
    return 'styles/' + item.dir + '/index.html';
  }

  function formatNo(no) {
    return no < 10 ? '0' + no : String(no);
  }

  /* ---------- cards ---------- */

  function makeCard(item) {
    var node = document.createElement('article');
    var mobile = isMobileStyle(item);
    var badges = [
      '<span class="badge type">' + esc(item.type) + '</span>',
      '<span class="badge">' + esc(item.complexity) + '</span>',
      '<span class="badge">dark: ' + esc(item.dark) + '</span>'
    ];
    if (item.status === 'deprecated') {
      badges.push('<span class="badge dep">deprecated</span>');
    } else if (item.status === 'supplemental') {
      badges.push('<span class="badge">supplemental</span>');
    }
    node.className = 'item';
    node.dataset.no = String(item.no);
    node.dataset.type = item.type;
    node.innerHTML =
      '<a class="shot" href="' + esc(pageUrl(item)) + '" target="_blank" rel="noopener" aria-label="打开 ' + esc(item.nameEn) + ' 完整页面">' +
        '<div class="frame" data-mobile="' + (mobile ? '1' : '0') + '" data-src="' + esc(pageUrl(item)) + '?plain">' +
          '<iframe title="' + esc(item.nameEn) + ' 预览" tabindex="-1" loading="lazy"></iframe>' +
        '</div>' +
      '</a>' +
      '<div class="meta">' +
        '<span class="no">' + formatNo(item.no) + '</span>' +
        '<div class="meta-main">' +
          '<h2>' + esc(item.nameEn) + '</h2>' +
          (item.nameZh ? '<p class="zh">' + esc(item.nameZh) + '</p>' : '') +
          '<p class="note">' + esc(item.oneLiner) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="badges">' + badges.join('') + '</div>' +
      '<div class="actions">' +
        '<button class="btn js-detail" type="button" data-no="' + item.no + '">详情</button>' +
        '<button class="btn js-compare" type="button" data-no="' + item.no + '" aria-pressed="false">对比</button>' +
      '</div>';
    return node;
  }

  function render() {
    var frag = document.createDocumentFragment();
    DATA.slice().sort(function (a, b) { return a.no - b.no; }).forEach(function (item) {
      var node = makeCard(item);
      cardMap.set(item.no, node);
      frag.appendChild(node);
    });
    grid.appendChild(frag);
  }

  /* ---------- thumbnail fitting ---------- */

  function fitFrame(frame) {
    var iframe = frame.querySelector('iframe');
    if (!iframe) return;
    var width = frame.clientWidth;
    if (!width) return;
    if (frame.dataset.mobile === '1') {
      var phoneScale = (width * 0.62) / PHONE_W;
      iframe.style.transform = 'scale(' + phoneScale + ')';
      iframe.style.left = Math.max(0, (width - PHONE_W * phoneScale) / 2) + 'px';
    } else {
      iframe.style.transform = 'scale(' + (width / FRAME_W) + ')';
      iframe.style.left = '0px';
    }
  }

  function observeFrames() {
    var fitAll = function () {
      cardMap.forEach(function (node) {
        if (!node.hidden) fitFrame(node.querySelector('.frame'));
      });
    };
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function (entries) {
        entries.forEach(function (entry) { fitFrame(entry.target); });
      });
      cardMap.forEach(function (node) {
        var frame = node.querySelector('.frame');
        if (frame) ro.observe(frame);
      });
    }
    window.addEventListener('resize', fitAll, { passive: true });
  }

  function lazyFrames() {
    var frames = Array.prototype.slice.call(document.querySelectorAll('.frame'));
    var load = function (frame) {
      var iframe = frame.querySelector('iframe');
      if (!iframe || iframe.dataset.loaded === '1') return;
      iframe.dataset.loaded = '1';
      iframe.src = frame.dataset.src;
      iframe.addEventListener('load', function () { fitFrame(frame); }, { once: true });
      fitFrame(frame);
    };
    if (!('IntersectionObserver' in window)) {
      frames.forEach(load);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        load(entry.target);
        io.unobserve(entry.target);
      });
    }, { rootMargin: '900px 0px' });
    frames.forEach(function (frame) { io.observe(frame); });
  }

  /* ---------- filtering & sorting ---------- */

  function matches(item, term) {
    if (activeType !== 'all' && item.type !== activeType) return false;
    if (activeStatus !== 'all' && item.status !== activeStatus) return false;
    if (!term) return true;
    var haystack = [
      item.nameEn, item.nameZh, item.oneLiner, item.keywords, item.aliases,
      item.type, item.id, formatNo(item.no), String(item.no)
    ].join(' ').toLowerCase();
    return haystack.indexOf(term) > -1;
  }

  function sortItems(list) {
    var copy = list.slice();
    if (sortKey === 'name') {
      copy.sort(function (a, b) { return a.nameEn.localeCompare(b.nameEn, 'en'); });
    } else if (sortKey === 'no-desc') {
      copy.sort(function (a, b) { return b.no - a.no; });
    } else if (sortKey === 'complexity') {
      copy.sort(function (a, b) {
        var diff = (COMPLEXITY_RANK[a.complexity] || 0) - (COMPLEXITY_RANK[b.complexity] || 0);
        return diff !== 0 ? diff : a.no - b.no;
      });
    } else {
      copy.sort(function (a, b) { return a.no - b.no; });
    }
    return copy;
  }

  function applyFilters() {
    var term = q.value.trim().toLowerCase();
    var visible = DATA.filter(function (item) { return matches(item, term); });
    var ordered = sortItems(visible);
    var visibleSet = new Set();

    ordered.forEach(function (item, index) {
      var node = cardMap.get(item.no);
      if (!node) return;
      node.style.order = String(index);
      node.hidden = false;
      visibleSet.add(item.no);
    });
    DATA.forEach(function (item) {
      var node = cardMap.get(item.no);
      if (node && !visibleSet.has(item.no)) node.hidden = true;
    });

    countEl.textContent = ordered.length === DATA.length
      ? DATA.length + ' 种风格'
      : ordered.length + ' / ' + DATA.length + ' 种';
    emptyEl.hidden = ordered.length > 0;

    ordered.forEach(function (item) {
      var node = cardMap.get(item.no);
      if (node) fitFrame(node.querySelector('.frame'));
    });
  }

  function buildTabs() {
    var counts = {};
    DATA.forEach(function (item) { counts[item.type] = (counts[item.type] || 0) + 1; });
    var types = TYPE_ORDER.filter(function (t) { return counts[t]; });
    Object.keys(counts).forEach(function (t) {
      if (types.indexOf(t) === -1) types.push(t);
    });

    var html = '<button class="tab" type="button" role="tab" data-type="all" aria-selected="true">全部 ' + DATA.length + '</button>';
    types.forEach(function (type) {
      html += '<button class="tab" type="button" role="tab" data-type="' + esc(type) + '" aria-selected="false" title="' + esc(type) + '">' +
        esc(TYPE_LABELS[type] || type) + ' ' + counts[type] + '</button>';
    });
    tabsEl.innerHTML = html;
    tabsEl.setAttribute('role', 'tablist');
    tabsEl.setAttribute('aria-label', '按类型筛选');
    Array.prototype.forEach.call(tabsEl.querySelectorAll('.tab'), function (node, i) {
      node.tabIndex = i === 0 ? 0 : -1;
    });
  }

  function selectTab(tab, focus) {
    activeType = tab.dataset.type;
    Array.prototype.forEach.call(tabsEl.querySelectorAll('.tab'), function (node) {
      var on = node === tab;
      node.setAttribute('aria-selected', on ? 'true' : 'false');
      node.tabIndex = on ? 0 : -1;
    });
    if (focus) tab.focus();
    applyFilters();
  }

  /* ---------- focus & inert ---------- */

  function setInert(on) {
    Array.prototype.forEach.call(document.body.children, function (node) {
      if (node === drawer || node === scrim || node === compareEl || node === toast) return;
      if (node.tagName === 'SCRIPT') return;
      if (on) node.setAttribute('inert', '');
      else node.removeAttribute('inert');
    });
  }

  function focusables(container) {
    return Array.prototype.filter.call(
      container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      function (el) { return el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement; }
    );
  }

  function trapTab(container, event) {
    var list = focusables(container);
    if (!list.length) { event.preventDefault(); return; }
    var first = list[0], last = list[list.length - 1];
    var active = document.activeElement;
    if (!container.contains(active)) { event.preventDefault(); first.focus(); return; }
    if (event.shiftKey && active === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && active === last) { event.preventDefault(); first.focus(); }
  }

  /* ---------- toast ---------- */

  function hideToast() {
    if (!toast) return;
    toast.hidden = true;
    toast.textContent = '';
    undoState = null;
  }

  function restoreUndo() {
    if (!undoState) return;
    compareSet = new Set(undoState);
    hideToast();
    syncCompareUI();
    var btn = document.querySelector('.js-compare[aria-pressed="true"]');
    if (btn) btn.focus();
  }

  function showUndo(message, snapshot) {
    if (!toast) return;
    toast.textContent = '';
    undoState = snapshot;
    var text = document.createElement('span');
    text.textContent = message;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toast-btn';
    btn.textContent = '撤销';
    btn.addEventListener('click', restoreUndo);
    toast.appendChild(text);
    toast.appendChild(btn);
    toast.hidden = false;
  }

  /* ---------- drawer ---------- */

  function badgeRow(item) {
    var out = [
      '<span class="badge type">' + esc(item.type) + '</span>',
      '<span class="badge">' + esc(item.status) + '</span>',
      '<span class="badge">' + esc(item.complexity) + '</span>',
      '<span class="badge">mode: ' + esc(item.preferredMode) + '</span>',
      '<span class="badge">rtl: ' + esc(item.rtl) + '</span>'
    ];
    return out.join('');
  }

  function rows(pairs) {
    return pairs.filter(function (pair) {
      return pair[1] !== '' && pair[1] != null;
    }).map(function (pair) {
      return '<div class="d-row"><dt>' + esc(pair[0]) + '</dt><dd>' + esc(pair[1]) + '</dd></div>';
    }).join('');
  }

  function swatchChips(list) {
    if (!list || !list.length) return '<p class="note">源数据未给出可直接取用的色值，以主色与辅色的文字描述为准。</p>';
    return '<div class="chips">' + list.map(function (hex) {
      return '<span class="chip-color"><i style="background:' + esc(hex) + '"></i>' + esc(hex) + '</span>';
    }).join('') + '</div>';
  }

  function parentRow(item) {
    if (!item.parent) return '';
    var p = DATA.filter(function (d) { return d.id === item.parent; })[0];
    if (!p) return '<div class="d-row"><dt>父风格</dt><dd>' + esc(item.parent) + '</dd></div>';
    return '<div class="d-row"><dt>父风格</dt><dd><button class="d-link js-parent" type="button" data-no="' + p.no + '">' +
      esc(formatNo(p.no) + ' · ' + p.nameEn) + '</button></dd></div>';
  }

  function chipList(list) {
    if (!list || !list.length) return '';
    return '<div class="chips">' + list.map(function (text) {
      return '<span class="chip-text">' + esc(text) + '</span>';
    }).join('') + '</div>';
  }

  function splitList(value) {
    return String(value || '').split(/\s*[|,;，、]\s*/).filter(Boolean);
  }

  function openDrawer(item, trigger) {
    lastFocus = trigger || null;
    var tokenBlock = item.tokens
      ? '<pre class="code">' + esc(item.tokens) + '</pre>'
      : '<p class="note">该风格未提供独立的设计令牌块。</p>';
    var checklist = item.checklist && item.checklist.length
      ? '<ul class="d-list">' + item.checklist.map(function (line) { return '<li>' + esc(line) + '</li>'; }).join('') + '</ul>'
      : '<p class="note">无。</p>';

    drawerBody.innerHTML =
      '<button class="d-close" type="button" id="drawerClose" aria-label="关闭详情">✕</button>' +
      '<div class="d-no">' + formatNo(item.no) + ' · ' + esc(item.type) + '</div>' +
      '<h2 class="d-title" id="drawerTitle">' + esc(item.nameEn) + '</h2>' +
      (item.nameZh ? '<p class="d-zh">' + esc(item.nameZh) + '</p>' : '') +
      '<p class="d-one">' + esc(item.oneLiner) + '</p>' +
      '<div class="d-badges">' + badgeRow(item) + '</div>' +

      '<section class="d-sec"><h3>定位</h3><dl class="d-rows">' +
        rows([
          ['起源', item.origin],
          ['复杂度', item.complexity],
          ['首选模式', item.preferredMode],
          ['RTL', item.rtl],
          ['浅色模式', item.light],
          ['深色模式', item.dark],
          ['移动端', item.mobile],
          ['转化导向', item.conversion],
          ['性能', item.performance],
          ['无障碍', item.accessibility],
          ['框架', item.frameworks],
          ['标识', item.id],
          ['替代项', item.replacementId],
          ['替代域', item.replacementDomain]
        ]) +
      parentRow(item) +
      '</dl></section>' +

      '<section class="d-sec"><h3>配色</h3><dl class="d-rows">' +
        rows([['主色', item.primary], ['辅色', item.secondary]]) +
      '</dl>' + swatchChips(item.swatches) + '</section>' +

      (item.aliases ? '<section class="d-sec"><h3>别名</h3>' + chipList(splitList(item.aliases)) + '</section>' : '') +
      (item.keywords ? '<section class="d-sec"><h3>关键词</h3>' + chipList(splitList(item.keywords)) + '</section>' : '') +

      '<section class="d-sec"><h3>效果与动效</h3><p class="d-one">' + esc(item.effects) + '</p></section>' +

      '<section class="d-sec"><h3>适用</h3><p class="d-one">' + esc(item.bestFor) + '</p></section>' +
      '<section class="d-sec"><h3>不适用</h3><p class="d-one">' + esc(item.notFor) + '</p></section>' +

      '<section class="d-sec"><h3>设计令牌</h3>' + tokenBlock + '</section>' +
      '<section class="d-sec"><h3>实现清单</h3>' + checklist + '</section>' +
      '<section class="d-sec"><h3>CSS 关键字</h3><pre class="code">' + esc(item.cssKeywords) + '</pre></section>' +
      '<section class="d-sec"><h3>提示词素材</h3><blockquote class="d-quote">' + esc(item.aiPrompt) + '</blockquote></section>' +

      '<div class="d-source">Source: skill_assets/' + esc(item.dir) + '</div>' +
      '<div class="d-actions"><a class="btn primary" href="' + esc(pageUrl(item)) + '" target="_blank" rel="noopener">打开完整页面</a>' +
      '<button class="btn" type="button" id="drawerCompare" aria-pressed="' + (compareSet.has(item.no) ? 'true' : 'false') + '">' +
      (compareSet.has(item.no) ? '已加入对比' : '加入对比') + '</button></div>';

    drawer.hidden = false;
    scrim.hidden = false;
    document.body.classList.add('lock');
    setInert(true);
    drawer.scrollTop = 0;

    var closeBtn = document.getElementById('drawerClose');
    if (closeBtn) closeBtn.focus();

    var cmpBtn = document.getElementById('drawerCompare');
    if (cmpBtn) {
      cmpBtn.addEventListener('click', function () {
        toggleCompare(item.no);
        var on = compareSet.has(item.no);
        cmpBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        cmpBtn.textContent = on ? '已加入对比' : '加入对比';
      });
    }
  }

  function closeDrawer() {
    if (drawer.hidden) return;
    drawer.hidden = true;
    scrim.hidden = true;
    document.body.classList.remove('lock');
    setInert(false);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    lastFocus = null;
  }

  /* ---------- compare ---------- */

  function toggleCompare(no) {
    hideToast();
    if (compareSet.has(no)) {
      compareSet.delete(no);
    } else {
      if (compareSet.size >= MAX_COMPARE) {
        compareInfo.textContent = '最多同时对比 ' + MAX_COMPARE + ' 种';
        compareBar.hidden = false;
        return;
      }
      compareSet.add(no);
    }
    syncCompareUI();
  }

  function syncCompareUI() {
    compareSet.forEach(function (no) {
      var node = cardMap.get(no);
      if (node) node.classList.add('selected');
      var btn = document.querySelector('.js-compare[data-no="' + no + '"]');
      if (btn) { btn.setAttribute('aria-pressed', 'true'); btn.textContent = '已选'; }
    });
    cardMap.forEach(function (node, no) {
      if (compareSet.has(no)) return;
      node.classList.remove('selected');
      var btn = node.querySelector('.js-compare');
      if (btn) { btn.setAttribute('aria-pressed', 'false'); btn.textContent = '对比'; }
    });

    compareBar.hidden = compareSet.size === 0;
    compareOpen.disabled = compareSet.size < 2;
    var names = Array.from(compareSet).map(function (no) {
      var item = DATA.filter(function (d) { return d.no === no; })[0];
      return item ? formatNo(item.no) + ' ' + item.nameEn : '';
    }).filter(Boolean);
    compareInfo.textContent = '已选 ' + compareSet.size + ' / ' + MAX_COMPARE + (names.length ? '：' + names.join('、') : '');
  }

  function compareCols(count) {
    var width = window.innerWidth;
    if (width < 640) return 1;
    if (width < 1024) return Math.min(count, 2);
    return count;
  }

  function fitPanel(panel) {
    var view = panel.querySelector('.panel-view');
    var canvas = panel.querySelector('.canvas');
    var iframe = panel.querySelector('iframe');
    if (!view || !canvas || !iframe) return;
    var width = view.clientWidth;
    if (!width) return;
    var phone = panel.dataset.mobile === '1';
    var baseW = phone ? PHONE_W : FRAME_W;
    var baseH = phone ? PHONE_H : FRAME_H;
    var scale = width / baseW;
    iframe.style.width = baseW + 'px';
    iframe.style.height = baseH + 'px';
    iframe.style.transform = 'scale(' + scale + ')';
    canvas.style.width = (baseW * scale) + 'px';
    canvas.style.height = (baseH * scale) + 'px';
  }

  function openCompare() {
    var items = Array.from(compareSet).map(function (no) {
      return DATA.filter(function (d) { return d.no === no; })[0];
    }).filter(Boolean).sort(function (a, b) { return a.no - b.no; });
    if (items.length < 2) return;

    compareGrid.innerHTML = items.map(function (item) {
      return '<article class="panel" data-mobile="' + (isMobileStyle(item) ? '1' : '0') + '">' +
        '<div class="panel-head"><strong>' + formatNo(item.no) + ' · ' + esc(item.nameEn) + '</strong>' +
        '<a href="' + esc(pageUrl(item)) + '" target="_blank" rel="noopener">打开</a></div>' +
        '<div class="panel-view"><div class="canvas">' +
        '<iframe src="' + esc(pageUrl(item)) + '?plain" title="' + esc(item.nameEn) + '" loading="lazy"></iframe>' +
        '</div></div></article>';
    }).join('');

    compareGrid.style.setProperty('--cols', compareCols(items.length));
    compareCount.textContent = items.length + ' 种并排';
    compareEl.hidden = false;
    setInert(true);
    compareClose.focus();
    requestAnimationFrame(function () {
      Array.prototype.forEach.call(compareGrid.querySelectorAll('.panel'), fitPanel);
    });
  }

  function closeCompare() {
    if (compareEl.hidden) return;
    compareEl.hidden = true;
    compareGrid.innerHTML = '';
    setInert(false);
    if (!compareBar.hidden) compareOpen.focus();
  }

  /* ---------- theme ---------- */

  var THEME_KEY = 'style-gallery-theme';
  var THEMES = ['auto', 'light', 'dark'];
  var THEME_TITLES = { auto: '跟随系统', light: '浅色', dark: '深色' };

  function setTheme(mode) {
    document.documentElement.dataset.theme = mode;
    themeBtn.dataset.mode = mode;
    themeBtn.title = THEME_TITLES[mode];
    themeBtn.setAttribute('aria-label', '配色模式：' + THEME_TITLES[mode]);
    try { localStorage.setItem(THEME_KEY, mode); } catch (e) {}
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    setTheme(THEMES.indexOf(saved) > -1 ? saved : 'auto');
  }

  /* ---------- events ---------- */

  function bind() {
    q.addEventListener('input', applyFilters);
    sortSel.addEventListener('change', function () {
      sortKey = sortSel.value;
      applyFilters();
    });
    if (statusSel) {
      statusSel.addEventListener('change', function () {
        activeStatus = statusSel.value;
        applyFilters();
      });
    }

    tabsEl.addEventListener('click', function (event) {
      var tab = event.target.closest('.tab');
      if (tab) selectTab(tab, false);
    });

    tabsEl.addEventListener('keydown', function (event) {
      var tab = event.target.closest('.tab');
      if (!tab) return;
      var list = Array.prototype.slice.call(tabsEl.querySelectorAll('.tab'));
      var i = list.indexOf(tab);
      var next = null;
      if (event.key === 'ArrowRight') next = list[(i + 1) % list.length];
      else if (event.key === 'ArrowLeft') next = list[(i - 1 + list.length) % list.length];
      else if (event.key === 'Home') next = list[0];
      else if (event.key === 'End') next = list[list.length - 1];
      if (!next) return;
      event.preventDefault();
      selectTab(next, true);
    });

    grid.addEventListener('click', function (event) {
      var detail = event.target.closest('.js-detail');
      if (detail) {
        var item = DATA.filter(function (d) { return d.no === Number(detail.dataset.no); })[0];
        if (item) openDrawer(item, detail);
        return;
      }
      var cmp = event.target.closest('.js-compare');
      if (cmp) toggleCompare(Number(cmp.dataset.no));
    });

    scrim.addEventListener('click', closeDrawer);

    drawer.addEventListener('click', function (event) {
      if (event.target.id === 'drawerClose') { closeDrawer(); return; }
      var parentLink = event.target.closest('.js-parent');
      if (parentLink) {
        var pItem = DATA.filter(function (d) { return d.no === Number(parentLink.dataset.no); })[0];
        if (pItem) openDrawer(pItem, lastFocus);
      }
    });

    compareClear.addEventListener('click', function () {
      if (!compareSet.size) return;
      var snapshot = Array.from(compareSet);
      var total = snapshot.length;
      compareSet.clear();
      syncCompareUI();
      showUndo('已清空 ' + total + ' 项对比选择', snapshot);
      var first = document.querySelector('.item:not([hidden]) .js-compare');
      if (first) first.focus();
    });
    compareOpen.addEventListener('click', openCompare);
    compareClose.addEventListener('click', closeCompare);

    themeBtn.addEventListener('click', function () {
      var current = document.documentElement.dataset.theme || 'auto';
      setTheme(THEMES[(THEMES.indexOf(current) + 1) % THEMES.length]);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Tab') {
        if (!drawer.hidden) { trapTab(drawer, event); return; }
        if (!compareEl.hidden) { trapTab(compareEl, event); return; }
        return;
      }
      if (event.key !== 'Escape') return;
      if (!compareEl.hidden) { closeCompare(); return; }
      closeDrawer();
    });

    window.addEventListener('scroll', function () {
      toTop.hidden = window.scrollY < 700;
    }, { passive: true });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (compareEl.hidden) return;
        var cols = compareCols(compareGrid.children.length);
        compareGrid.style.setProperty('--cols', cols);
        Array.prototype.forEach.call(compareGrid.querySelectorAll('.panel'), fitPanel);
      }, 160);
    }, { passive: true });
  }

  /* ---------- boot ---------- */

  toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  toast.hidden = true;
  document.body.appendChild(toast);

  initTheme();
  render();
  buildTabs();
  observeFrames();
  lazyFrames();
  applyFilters();
  bind();
})();
