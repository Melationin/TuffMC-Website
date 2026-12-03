/*!
 * TuffMC — interactive diverging radial feature tree.
 * Zero dependencies: plain SVG + DOM. Works on file:// and GitHub Pages.
 */
(function (global) {
  'use strict';

  var SVGNS = 'http://www.w3.org/2000/svg';
  var GH_BLOB = 'https://github.com/Melationin/TuffMC/blob/main/';
  var SANS = 'Inter, "SF Pro Text", ui-sans-serif, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
  var MONO = '"JetBrains Mono", "SF Mono", ui-monospace, "Cascadia Code", Menlo, Consolas, monospace';
  var TAU = Math.PI * 2;
  var STATUSES = ['done', 'untested', 'incomplete'];

  // Per-depth visual metrics. `h` is the vertical row height a horizontal label needs.
  var DEPTH = {
    1: { r: 10, font: '600 15px ' + SANS, h: 34, maxW: 160 },
    2: { r: 7, font: '600 13px ' + SANS, h: 28, maxW: 285 },
    3: { r: 4.6, font: '400 12.5px ' + SANS, h: 23, maxW: 300 }
  };
  var RATIO_FONT = '500 10.5px ' + MONO;
  var PILL_FONT = '600 10px ' + MONO;
  var ROOT_R = 44;
  var ROOT_RING = 52;
  var X1_OFFSET = 124;     // horizontal offset from root center to depth-1 domains
  var COL_GAP = 64;        // horizontal gap between parent label end and child column
  var ROW_PAD = 4;         // vertical padding between sibling leaf rows
  var GROUP_GAP = 16;      // vertical gap between sibling category subtrees
  var BRANCH_GAP = 42;     // vertical gap between two domains on the same side
  var RIGHT_BRANCHES = { blocks: true, entities: true }; // 13 cats / 57 leaves right vs 13 cats / 53 leaves left
  var ANIM_MS = 520;

  var STR = {
    zh: {
      search: '搜索功能节点…', deps: '依赖虚线', all: '全部', done: '已完成', untested: '未测试', incomplete: '未完成',
      expandAll: '展开全部', categories: '仅看分类', reset: '重置视图', zoomIn: '放大', zoomOut: '缩小', fit: '适应窗口',
      legend: '图例', ringHint: '外环：子功能完成比例', depHint: '跨域依赖（悬停高亮）',
      blocking: '阻塞子节点', evidence: '验证依据', code: '代码位置', depsTitle: '跨域依赖', out: '出向', inc: '入向',
      hintParent: '单击展开 / 收起 · 双击查看详情', hintLeaf: '单击查看详情', hintRoot: '单击查看总览',
      summary: '概述', progress: '完成度', children: '子节点', blockingTree: '阻塞明细', allDone: '该节点下的全部功能均已完成。',
      outgoing: '出向依赖', incoming: '入向依赖', noDeps: '暂无跨域依赖', close: '关闭', features: '功能节点',
      noMatch: '无匹配', blocker: '阻塞', ofTotal: '已完成', more: '另有 {n} 项', expand: '展开', collapse: '收起',
      openGh: '在 GitHub 查看', leaf: '功能', category: '分类', branch: '领域', rootKind: '总览'
    },
    en: {
      search: 'Search features…', deps: 'Dependencies', all: 'All', done: 'Complete', untested: 'Untested', incomplete: 'Incomplete',
      expandAll: 'Expand all', categories: 'Categories', reset: 'Reset view', zoomIn: 'Zoom in', zoomOut: 'Zoom out', fit: 'Fit to view',
      legend: 'Legend', ringHint: 'Outer ring: share of child features complete', depHint: 'Cross-domain dependency (hover to focus)',
      blocking: 'Blocking children', evidence: 'Verification', code: 'Code', depsTitle: 'Dependencies', out: 'out', inc: 'in',
      hintParent: 'Click to expand / collapse · double-click for details', hintLeaf: 'Click for details', hintRoot: 'Click for overview',
      summary: 'Summary', progress: 'Completion', children: 'Children', blockingTree: 'Blocking breakdown', allDone: 'Every feature under this node is complete.',
      outgoing: 'Outgoing', incoming: 'Incoming', noDeps: 'No cross-domain dependencies', close: 'Close', features: 'features',
      noMatch: 'No match', blocker: 'Blocking', ofTotal: 'complete', more: '+{n} more', expand: 'Expand', collapse: 'Collapse',
      openGh: 'View on GitHub', leaf: 'Feature', category: 'Category', branch: 'Domain', rootKind: 'Overview'
    }
  };

  // ---------- small helpers ----------
  function svg(tag, attrs) {
    var e = document.createElementNS(SVGNS, tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function html(tag, cls, inner) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (inner != null) e.innerHTML = inner;
    return e;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function polar(r, a) { return { x: r * Math.cos(a), y: r * Math.sin(a) }; }
  function f1(v) { return Math.round(v * 10) / 10; }

  var measureCtx = null;
  function measure(text, font) {
    if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
    measureCtx.font = font;
    return measureCtx.measureText(text).width;
  }
  function truncate(text, font, maxW) {
    if (measure(text, font) <= maxW) return text;
    var lo = 1, hi = text.length;
    while (lo < hi) {
      var mid = (lo + hi + 1) >> 1;
      if (measure(text.slice(0, mid).trim() + '…', font) <= maxW) lo = mid; else hi = mid - 1;
    }
    return text.slice(0, lo).trim() + '…';
  }

  // ---------- TreeGraph ----------
  function TreeGraph(container, data, opts) {
    opts = opts || {};
    this.container = container;
    this.data = data;
    this.lang = opts.lang === 'en' ? 'en' : 'zh';
    this.nodes = new Map();
    this.root = this._index(data.root, null, 0);
    var self = this;
    this.deps = (data.dependencies || []).filter(function (e) {
      return self.nodes.has(e.from) && self.nodes.has(e.to);
    });

    this.expanded = new Set();
    this._defaultExpansion();
    this.filter = 'all';
    this.showDeps = true;
    this.hoverId = null;
    this.selectedId = null;
    this.drawerOpen = false;
    this.hits = [];
    this.hitIdx = -1;
    this.hitSet = new Set();
    this.hitAnc = new Set();

    this.view = { x: 0, y: 0, k: 1 };
    this.viewFrom = null;
    this.viewTo = null;
    this.recs = new Map();     // node id -> render record
    this.depRecs = new Map();  // projected pair key -> render record
    this.target = null;
    this.animT0 = 0;
    this.viewT0 = 0;
    this.raf = 0;
    this.pointers = new Map();
    this.drag = null;
    this.pending = null;
    this.fitted = false;

    this._build();
    this._bind();
    this.relayout(false);
  }

  TreeGraph.prototype.t = function (k) { return (STR[this.lang] || STR.zh)[k] || k; };
  TreeGraph.prototype.name = function (n) { return this.lang === 'en' ? n.d.nameEn : n.d.nameZh; };
  TreeGraph.prototype.summary = function (n) { return this.lang === 'en' ? n.d.summaryEn : n.d.summaryZh; };
  TreeGraph.prototype.statusLabel = function (s) {
    var st = this.data.statuses && this.data.statuses[s];
    return st ? (this.lang === 'en' ? st.en : st.zh) : this.t(s);
  };
  TreeGraph.prototype.statusDesc = function (s) {
    var st = this.data.statuses && this.data.statuses[s];
    return st ? (this.lang === 'en' ? st.descEn : st.descZh) : '';
  };

  TreeGraph.prototype._index = function (d, parent, depth) {
    var n = {
      id: d.id, d: d, parent: parent, depth: depth, children: [],
      branch: depth === 0 ? 'root' : depth === 1 ? d.id : parent.branch
    };
    this.nodes.set(n.id, n);
    var kids = d.children || [];
    for (var i = 0; i < kids.length; i++) n.children.push(this._index(kids[i], n, depth + 1));
    return n;
  };

  TreeGraph.prototype._defaultExpansion = function () {
    this.expanded.clear();
    this.expanded.add(this.root.id);
    var self = this;
    this.root.children.forEach(function (b) { self.expanded.add(b.id); });
  };

  TreeGraph.prototype._kids = function (n) {
    return n.children.length && this.expanded.has(n.id) ? n.children : [];
  };

  TreeGraph.prototype._isAnc = function (ancId, id) {
    var n = this.nodes.get(id);
    n = n && n.parent;
    while (n) { if (n.id === ancId) return true; n = n.parent; }
    return false;
  };

  TreeGraph.prototype._path = function (n) {
    var out = [];
    var p = n;
    while (p) { out.unshift(p); p = p.parent; }
    return out;
  };

  // ---------- DOM scaffold ----------
  TreeGraph.prototype._build = function () {
    var c = this.container;
    c.innerHTML = '';
    c.classList.add('tg');

    // toolbar
    var tb = html('div', 'tg-toolbar');
    tb.innerHTML =
      '<label class="tg-search">' +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4 4"/></svg>' +
        '<input type="search" spellcheck="false" autocomplete="off" />' +
        '<span class="tg-search-count"></span>' +
        '<kbd class="tg-kbd">/</kbd>' +
      '</label>' +
      '<div class="tg-seg" role="radiogroup">' +
        ['all', 'incomplete', 'untested', 'done'].map(function (f) {
          return '<button type="button" role="radio" data-filter="' + f + '"><i class="dot st-' + f + '"></i><span data-k="' + f + '"></span><b class="cnt"></b></button>';
        }).join('') +
      '</div>' +
      '<button type="button" class="tg-switch" aria-pressed="true" data-act="deps">' +
        '<span class="tg-switch-track"><span class="tg-switch-knob"></span></span>' +
        '<svg class="tg-dash-icon" viewBox="0 0 22 8" aria-hidden="true"><path d="M1 4h20"/></svg>' +
        '<span data-k="deps"></span>' +
      '</button>' +
      '<div class="tg-actions">' +
        '<button type="button" data-act="expand" data-k="expandAll"></button>' +
        '<button type="button" data-act="categories" data-k="categories"></button>' +
        '<button type="button" data-act="reset" data-k="reset"></button>' +
      '</div>';
    c.appendChild(tb);
    this.elToolbar = tb;
    this.elSearch = tb.querySelector('input');
    this.elSearchCount = tb.querySelector('.tg-search-count');

    // svg canvas
    var s = svg('svg', { class: 'tg-svg', role: 'img' });
    var defs = svg('defs');
    defs.innerHTML =
      '<radialGradient id="tgRootCore" cx="50%" cy="30%" r="75%">' +
        '<stop offset="0%" stop-color="#ffffff"/><stop offset="70%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#eef6f8"/>' +
      '</radialGradient>' +
      '<radialGradient id="tgRootGlow" cx="50%" cy="50%" r="50%">' +
        '<stop offset="40%" stop-color="#06b6d4" stop-opacity="0.12"/><stop offset="100%" stop-color="#06b6d4" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<marker id="tgArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse" markerUnits="userSpaceOnUse">' +
        '<path d="M1,1.5 L9,5 L1,8.5 z" class="tg-arrow-rest"/></marker>' +
      '<marker id="tgArrowOut" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8.5" markerHeight="8.5" orient="auto-start-reverse" markerUnits="userSpaceOnUse">' +
        '<path d="M1,1.5 L9,5 L1,8.5 z" class="tg-arrow-out"/></marker>' +
      '<marker id="tgArrowIn" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8.5" markerHeight="8.5" orient="auto-start-reverse" markerUnits="userSpaceOnUse">' +
        '<path d="M1,1.5 L9,5 L1,8.5 z" class="tg-arrow-in"/></marker>';
    s.appendChild(defs);
    var vp = svg('g', { class: 'tg-viewport' });
    this.gRings = svg('g', { class: 'tg-rings' });
    this.gLinks = svg('g', { class: 'tg-links' });
    this.gDeps = svg('g', { class: 'tg-deps' });
    this.gNodes = svg('g', { class: 'tg-nodes' });
    this.gDepLabels = svg('g', { class: 'tg-deplabels' });
    vp.appendChild(this.gRings);
    vp.appendChild(this.gLinks);
    vp.appendChild(this.gDeps);
    vp.appendChild(this.gNodes);
    vp.appendChild(this.gDepLabels);
    s.appendChild(vp);
    c.appendChild(s);
    this.elSvg = s;
    this.gViewport = vp;

    // zoom controls
    var zc = html('div', 'tg-zoom');
    zc.innerHTML =
      '<button type="button" data-act="zoom-in"><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg></button>' +
      '<button type="button" data-act="zoom-out"><svg viewBox="0 0 16 16"><path d="M3 8h10"/></svg></button>' +
      '<span class="tg-zoom-k">100%</span>' +
      '<button type="button" data-act="fit"><svg viewBox="0 0 16 16"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg></button>';
    c.appendChild(zc);
    this.elZoomK = zc.querySelector('.tg-zoom-k');

    // legend
    this.elLegend = html('div', 'tg-legend');
    c.appendChild(this.elLegend);

    // tooltip
    this.elTip = html('div', 'tg-tip');
    this.elTip.setAttribute('role', 'tooltip');
    c.appendChild(this.elTip);

    // drawer
    this.elDrawer = html('aside', 'tg-drawer');
    this.elDrawer.setAttribute('aria-hidden', 'true');
    c.appendChild(this.elDrawer);

    this._renderChrome();
  };

  TreeGraph.prototype._renderChrome = function () {
    var self = this;
    this.elToolbar.querySelectorAll('[data-k]').forEach(function (e) { e.textContent = self.t(e.getAttribute('data-k')); });
    this.elSearch.placeholder = this.t('search');
    var counts = this.root.d.counts;
    this.elToolbar.querySelectorAll('[data-filter]').forEach(function (b) {
      var f = b.getAttribute('data-filter');
      if (f !== 'all') b.querySelector('[data-k]').textContent = self.statusLabel(f);
      b.querySelector('.cnt').textContent = f === 'all' ? counts.total : counts[f];
      var on = f === self.filter;
      b.classList.toggle('on', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    var sw = this.elToolbar.querySelector('.tg-switch');
    sw.setAttribute('aria-pressed', this.showDeps ? 'true' : 'false');
    sw.classList.toggle('on', this.showDeps);
    var zc = this.container.querySelector('.tg-zoom');
    zc.querySelector('[data-act="zoom-in"]').title = this.t('zoomIn');
    zc.querySelector('[data-act="zoom-out"]').title = this.t('zoomOut');
    zc.querySelector('[data-act="fit"]').title = this.t('fit');

    var pct = function (v) { return (v / counts.total * 100).toFixed(1) + '%'; };
    this.elLegend.innerHTML =
      '<button type="button" class="tg-legend-head" data-act="legend">' +
        '<span class="tg-legend-title">' + esc(this.t('legend')) + '</span>' +
        '<span class="tg-legend-bar">' + STATUSES.map(function (s) {
          return '<i class="st-' + s + '" style="width:' + pct(counts[s]) + '"></i>';
        }).join('') + '</span>' +
        '<span class="tg-legend-num"><b>' + counts.done + '</b>/' + counts.total + '</span>' +
      '</button>' +
      '<div class="tg-legend-body">' +
        STATUSES.map(function (s) {
          return '<div class="tg-legend-row"><i class="dot st-' + s + '"></i><div><b>' + esc(self.statusLabel(s)) +
            ' <span class="num">' + counts[s] + '</span></b><span>' + esc(self.statusDesc(s)) + '</span></div></div>';
        }).join('') +
        '<div class="tg-legend-row"><svg class="tg-legend-ring" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" class="bg"/>' +
          '<circle cx="10" cy="10" r="7" class="fg" stroke-dasharray="32 44" transform="rotate(-90 10 10)"/></svg><div><span>' + esc(this.t('ringHint')) + '</span></div></div>' +
        '<div class="tg-legend-row"><svg class="tg-legend-dash" viewBox="0 0 24 10"><path d="M1 5h22"/></svg><div><span>' + esc(this.t('depHint')) + '</span></div></div>' +
      '</div>';
  };

  // ---------- events ----------
  TreeGraph.prototype._bind = function () {
    var self = this;
    var s = this.elSvg;

    this.container.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act],[data-filter],[data-focus]');
      if (!b || !self.container.contains(b)) return;
      if (b.hasAttribute('data-focus')) { e.preventDefault(); self.focus(b.getAttribute('data-focus'), true); return; }
      if (b.hasAttribute('data-filter')) { self.setFilter(b.getAttribute('data-filter')); return; }
      var act = b.getAttribute('data-act');
      if (act === 'deps') self.setShowDeps(!self.showDeps);
      else if (act === 'expand') self.expandAll();
      else if (act === 'categories') self.categoriesOnly();
      else if (act === 'reset') self.reset();
      else if (act === 'zoom-in') self.zoomBy(1.3);
      else if (act === 'zoom-out') self.zoomBy(1 / 1.3);
      else if (act === 'fit') self.fit(true);
      else if (act === 'close') self.closeDrawer();
      else if (act === 'legend') self.elLegend.classList.toggle('open');
      else if (act === 'toggle' && b.getAttribute('data-id')) { self.toggle(b.getAttribute('data-id')); self._renderDrawer(); }
    });

    var searchTimer = 0;
    this.elSearch.addEventListener('input', function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () { self.search(self.elSearch.value); }, 140);
    });
    this.elSearch.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); clearTimeout(searchTimer); if (self._lastQ !== self.elSearch.value.trim()) self.search(self.elSearch.value); else self.nextHit(e.shiftKey ? -1 : 1); }
      else if (e.key === 'Escape') { self.elSearch.value = ''; self.search(''); self.elSearch.blur(); }
    });
    document.addEventListener('keydown', function (e) {
      if (!self.container.offsetParent) return;
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); self.elSearch.focus(); self.elSearch.select(); }
      else if (e.key === 'Escape' && tag !== 'INPUT' && self.drawerOpen) self.closeDrawer();
    });

    s.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      try { s.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      self.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      self.viewTo = null;
      if (self.pointers.size === 1) {
        var nodeEl = e.target.closest && e.target.closest('.tn');
        self.drag = {
          x0: e.clientX, y0: e.clientY, vx: self.view.x, vy: self.view.y, moved: false,
          id: nodeEl ? nodeEl.getAttribute('data-id') : null,
          pill: !!(e.target.closest && e.target.closest('.tn-pill')),
          info: !!(e.target.closest && e.target.closest('.tn-info'))
        };
      } else if (self.pointers.size === 2) {
        var pts = Array.from(self.pointers.values());
        self.drag = null;
        self.pinch = { d0: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1, k0: self.view.k, x0: self.view.x, y0: self.view.y,
          mx: (pts[0].x + pts[1].x) / 2, my: (pts[0].y + pts[1].y) / 2 };
      }
    });
    s.addEventListener('pointermove', function (e) {
      if (self.pointers.has(e.pointerId)) self.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (self.pinch && self.pointers.size >= 2) {
        var pts = Array.from(self.pointers.values());
        var d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
        var rect = s.getBoundingClientRect();
        var p = self.pinch;
        var k = clamp(p.k0 * d / p.d0, 0.15, 4);
        var mx = p.mx - rect.left, my = p.my - rect.top;
        self.view.k = k;
        self.view.x = mx - (mx - p.x0) * (k / p.k0);
        self.view.y = my - (my - p.y0) * (k / p.k0);
        self._applyView();
        return;
      }
      var dr = self.drag;
      if (dr) {
        var dx = e.clientX - dr.x0, dy = e.clientY - dr.y0;
        if (!dr.moved && Math.hypot(dx, dy) > 4) { dr.moved = true; s.classList.add('panning'); self._setHover(null); }
        if (dr.moved) { self.view.x = dr.vx + dx; self.view.y = dr.vy + dy; self._applyView(); }
        return;
      }
      var el = e.target.closest && e.target.closest('.tn');
      var id = el ? el.getAttribute('data-id') : null;
      if (id && self.recs.get(id) && self.recs.get(id).exiting) id = null;
      if (id !== self.hoverId) self._setHover(id);
      if (id) self._placeTip(e.clientX, e.clientY);
    });
    var end = function (e, cancelled) {
      self.pointers.delete(e.pointerId);
      if (self.pointers.size < 2) self.pinch = null;
      var dr = self.drag;
      self.drag = null;
      s.classList.remove('panning');
      if (!cancelled && dr && !dr.moved && dr.id) self._click(dr.id, dr.pill, dr.info);
    };
    s.addEventListener('pointerup', function (e) { end(e, false); });
    s.addEventListener('pointercancel', function (e) { end(e, true); });
    s.addEventListener('pointerleave', function () { if (!self.drag) self._setHover(null); });
    s.addEventListener('wheel', function (e) {
      e.preventDefault();
      var rect = s.getBoundingClientRect();
      var dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
      if (e.ctrlKey) dy *= 2.2; // trackpad pinch
      self.zoomAt(Math.exp(-dy * 0.0016), e.clientX - rect.left, e.clientY - rect.top);
    }, { passive: false });

    if (global.ResizeObserver) {
      new ResizeObserver(function () {
        if (!self.fitted && self.elSvg.clientWidth > 0) self.fit(false);
      }).observe(this.container);
    }
  };

  TreeGraph.prototype._click = function (id, pill, info) {
    var n = this.nodes.get(id);
    if (!n) return;
    var self = this;
    if (n.depth === 0) { this.select(id, true); return; }
    if (!n.children.length || info) { this.select(id, true); return; }
    if (pill) { this.toggle(id); if (this.drawerOpen) this.select(id, true); return; }
    if (this.pending && this.pending.id === id) {
      clearTimeout(this.pending.t);
      this.pending = null;
      this.select(id, true);
      return;
    }
    if (this.pending) clearTimeout(this.pending.t);
    this.pending = {
      id: id,
      t: setTimeout(function () {
        self.pending = null;
        self.toggle(id);
        if (self.drawerOpen) self.select(id, true);
      }, 230)
    };
  };

  // ---------- layout ----------
  TreeGraph.prototype._measure = function (n) {
    if (n.depth === 0) return { ext: ROOT_RING, label: '' };
    var st = DEPTH[Math.min(n.depth, 3)];
    var label = truncate(this.name(n), st.font, st.maxW);
    var tw = measure(label, st.font);
    var L = { label: label, tw: tw, textX: st.r + 8, cr: st.r, h: st.h };
    var ext = L.textX + tw;
    if (n.children.length) {
      L.ratioText = n.d.counts.done + '/' + n.d.counts.total;
      L.ratioX = ext + 8;
      ext = L.ratioX + measure(L.ratioText, RATIO_FONT);
      L.pillText = this.expanded.has(n.id) ? '\u2212' : '+' + n.children.length;
      L.pw = Math.max(18, measure(L.pillText, PILL_FONT) + 11);
      L.pillX = ext + 7;
      ext = L.pillX + L.pw;
    }
    L.ext = ext;
    return L;
  };

  TreeGraph.prototype._layout = function () {
    var self = this;
    var vis = [this.root];
    this.root.lab = this._measure(this.root);

    var rightBranches = [], leftBranches = [];
    var rootKids = this._kids(this.root);
    rootKids.forEach(function (b) {
      if (RIGHT_BRANCHES[b.id]) rightBranches.push(b);
      else leftBranches.push(b);
    });

    var target = new Map();
    target.set(this.root.id, { x: 0, y: 0, side: 0, ext: ROOT_RING, op: 1 });
    var maxD = 0;
    var colX = { right: [0], left: [0] };

    function layoutSide(branches, side) {
      var sideNodes = [];
      var yMap = new Map();
      var cursorY = 0;

      function placeSubtree(n, isFirstInParent) {
        vis.push(n);
        sideNodes.push(n);
        n.lab = self._measure(n);
        if (n.depth > maxD) maxD = n.depth;

        var kids = self._kids(n);
        if (!kids.length) {
          var rowH = n.lab.h + ROW_PAD;
          var cy = cursorY + rowH / 2;
          cursorY += rowH;
          yMap.set(n.id, cy);
          return cy;
        }
        var firstY = null, lastY = null;
        for (var i = 0; i < kids.length; i++) {
          if (i > 0) {
            if (n.depth === 1) cursorY += GROUP_GAP;
          }
          var ky = placeSubtree(kids[i], i === 0);
          if (firstY === null) firstY = ky;
          lastY = ky;
        }
        var midY = (firstY + lastY) / 2;
        yMap.set(n.id, midY);
        return midY;
      }

      for (var bi = 0; bi < branches.length; bi++) {
        if (bi > 0) cursorY += BRANCH_GAP;
        placeSubtree(branches[bi], bi === 0);
      }

      // Vertically center this half around y = 0
      var yShift = cursorY / 2;

      // Compute horizontal column positions from actual max label widths at each depth
      var maxExt = [0, 0, 0, 0];
      sideNodes.forEach(function (n) {
        var extra = n.children.length ? 22 : 0; // room for hover info badge
        maxExt[n.depth] = Math.max(maxExt[n.depth], n.lab.ext + extra);
      });
      var X = [0, X1_OFFSET];
      for (var d = 2; d <= 3; d++) {
        X[d] = X[d - 1] + maxExt[d - 1] + COL_GAP;
      }
      colX[side > 0 ? 'right' : 'left'] = X;

      sideNodes.forEach(function (n) {
        target.set(n.id, {
          x: side * X[n.depth],
          y: yMap.get(n.id) - yShift,
          side: side,
          ext: n.lab.ext,
          op: 1
        });
      });
    }

    layoutSide(rightBranches, 1);
    layoutSide(leftBranches, -1);

    return { vis: vis, visSet: new Set(vis.map(function (n) { return n.id; })), target: target, colX: colX, maxD: maxD };
  };

  TreeGraph.prototype.relayout = function (animate) {
    var self = this;
    var L = this._layout();
    this.target = L;

    // subtle root halo guide ring (keeps canvas crisp without polar clutter)
    this.gRings.innerHTML = '';
    this.gRings.appendChild(svg('circle', { r: f1(ROOT_RING + 28), class: 'tg-ring d1' }));

    // enter / update
    L.vis.forEach(function (n) {
      var rec = self.recs.get(n.id);
      var to = L.target.get(n.id);
      if (!rec) {
        rec = self._createRec(n);
        self.recs.set(n.id, rec);
        var from = self._spawnPoint(n, to);
        rec.cur = animate ? { x: from.x, y: from.y, side: to.side, ext: to.ext, op: 0 } : { x: to.x, y: to.y, side: to.side, ext: to.ext, op: 1 };
      }
      if (rec.exiting) {
        rec.exiting = false;
        rec.g.classList.remove('exiting');
      }
      rec.to = to;
      self._updateRecContent(rec);
    });
    // exit
    this.recs.forEach(function (rec, id) {
      if (L.visSet.has(id)) return;
      var anc = rec.n.parent;
      while (anc && !L.visSet.has(anc.id)) anc = anc.parent;
      var at = anc ? L.target.get(anc.id) : { x: 0, y: rec.cur.y, side: rec.cur.side, ext: 0 };
      var side = rec.cur.side || at.side || 1;
      rec.exiting = true;
      rec.g.classList.add('exiting');
      rec.to = {
        x: anc && anc.depth > 0 ? at.x + side * (at.ext + 16) : side * ROOT_RING,
        y: anc ? at.y : rec.cur.y,
        side: side,
        ext: rec.cur.ext,
        op: 0
      };
    });

    this._rebuildDeps();
    this._applyClasses();

    this.recs.forEach(function (rec) {
      rec.from = { x: rec.cur.x, y: rec.cur.y, side: rec.cur.side, ext: rec.cur.ext, op: rec.cur.op };
    });
    if (animate) {
      this.animT0 = performance.now();
      this.animating = true;
      this._kick();
    } else {
      this.recs.forEach(function (rec) {
        rec.cur = { x: rec.to.x, y: rec.to.y, side: rec.to.side, ext: rec.to.ext, op: rec.to.op };
      });
      this._finishExit();
      this._apply();
    }
  };

  TreeGraph.prototype._spawnPoint = function (n, to) {
    var p = n.parent;
    while (p && !this.recs.has(p.id)) p = p.parent;
    var side = (to && to.side) || (RIGHT_BRANCHES[n.branch] ? 1 : -1);
    if (!p) return { x: 0, y: 0 };
    var pr = this.recs.get(p.id).cur;
    if (p.depth === 0) return { x: side * ROOT_RING, y: 0 };
    return { x: pr.x + side * (pr.ext + 16), y: pr.y };
  };

  TreeGraph.prototype._finishExit = function () {
    var self = this;
    this.recs.forEach(function (rec, id) {
      if (!rec.exiting) return;
      rec.g.remove();
      if (rec.link) rec.link.remove();
      self.recs.delete(id);
    });
  };

  TreeGraph.prototype._kick = function () {
    if (this.raf) return;
    var self = this;
    var step = function (now) {
      self.raf = 0;
      var more = false;
      if (self.animating) {
        var t = clamp((now - self.animT0) / ANIM_MS, 0, 1);
        var e = ease(t);
        self.recs.forEach(function (rec) {
          var f = rec.from, to = rec.to;
          rec.cur = {
            x: lerp(f.x, to.x, e),
            y: lerp(f.y, to.y, e),
            side: to.side,
            ext: lerp(f.ext, to.ext, e),
            op: lerp(f.op, to.op, e)
          };
        });
        if (t >= 1) { self.animating = false; self._finishExit(); } else more = true;
        self._apply();
      }
      if (self.viewTo) {
        var tv = clamp((now - self.viewT0) / 520, 0, 1);
        var ev = ease(tv);
        self.view.x = lerp(self.viewFrom.x, self.viewTo.x, ev);
        self.view.y = lerp(self.viewFrom.y, self.viewTo.y, ev);
        self.view.k = lerp(self.viewFrom.k, self.viewTo.k, ev);
        self._applyView();
        if (tv >= 1) self.viewTo = null; else more = true;
      }
      if (more) self._kick();
    };
    this.raf = requestAnimationFrame(step);
  };

  // ---------- render records ----------
  TreeGraph.prototype._segments = function (counts, r) {
    var C = TAU * r, off = 0, out = [];
    STATUSES.forEach(function (s) {
      var v = counts[s] || 0;
      if (!v) return;
      var len = v / counts.total * C;
      out.push({ s: s, da: f1(len) + ' ' + f1(C - len + 0.01), off: f1(-off) });
      off += len;
    });
    return out;
  };

  TreeGraph.prototype._createRec = function (n) {
    var g = svg('g', { class: 'tn d' + Math.min(n.depth, 3) + ' st-' + n.d.status + ' b-' + n.branch, 'data-id': n.id });
    var body = svg('g', { class: 'tn-body' });
    g.appendChild(body);
    var rec = { n: n, g: g, body: body, side: 0, dirty: true };
    var self = this;
    if (n.depth === 0) {
      g.classList.add('root');
      body.appendChild(svg('circle', { r: ROOT_RING + 34, class: 'root-glow', fill: 'url(#tgRootGlow)' }));
      body.appendChild(svg('circle', { r: ROOT_RING + 9, class: 'root-pulse' }));
      body.appendChild(svg('circle', { r: ROOT_RING, class: 'root-ring-bg' }));
      this._segments(n.d.counts, ROOT_RING).forEach(function (sg) {
        body.appendChild(svg('circle', { r: ROOT_RING, class: 'root-seg s-' + sg.s, 'stroke-dasharray': sg.da, 'stroke-dashoffset': sg.off, transform: 'rotate(-90)' }));
      });
      body.appendChild(svg('circle', { r: ROOT_R, class: 'root-core', fill: 'url(#tgRootCore)' }));
      var t1 = svg('text', { class: 'root-title', y: -3, 'text-anchor': 'middle' });
      t1.textContent = 'TuffMC';
      var t2 = svg('text', { class: 'root-sub', y: 14, 'text-anchor': 'middle' });
      t2.textContent = n.d.counts.done + ' / ' + n.d.counts.total;
      body.appendChild(t1);
      body.appendChild(t2);
      rec.hitCircle = true;
    } else {
      var cr = DEPTH[Math.min(n.depth, 3)].r;
      rec.hit = svg('rect', { class: 'tn-hit', rx: 7 });
      body.appendChild(rec.hit);
      body.appendChild(svg('circle', { class: 'tn-halo', r: cr + 6 }));
      if (n.children.length) {
        body.appendChild(svg('circle', { class: 'tn-ring-bg', r: cr }));
        this._segments(n.d.counts, cr).forEach(function (sg) {
          body.appendChild(svg('circle', { class: 'tn-seg s-' + sg.s, r: cr, 'stroke-dasharray': sg.da, 'stroke-dashoffset': sg.off, transform: 'rotate(-90)' }));
        });
        body.appendChild(svg('circle', { class: 'tn-core', r: f1(cr * 0.42) }));
      } else {
        body.appendChild(svg('circle', { class: 'tn-dot', r: cr }));
      }
      rec.text = svg('text', { class: 'tn-label', dy: '.35em' });
      body.appendChild(rec.text);
      if (n.children.length) {
        rec.ratio = svg('text', { class: 'tn-ratio', dy: '.35em' });
        body.appendChild(rec.ratio);
        rec.pill = svg('g', { class: 'tn-pill' });
        rec.pillRect = svg('rect', { y: -8, height: 16, rx: 8 });
        rec.pillText = svg('text', { class: 'tn-pill-t', dy: '.35em', 'text-anchor': 'middle' });
        rec.pill.appendChild(rec.pillRect);
        rec.pill.appendChild(rec.pillText);
        body.appendChild(rec.pill);
        rec.info = svg('g', { class: 'tn-info' });
        rec.infoCircle = svg('circle', { r: 7.5 });
        rec.infoText = svg('text', { class: 'tn-info-t', dy: '.36em', 'text-anchor': 'middle' });
        rec.infoText.textContent = 'i';
        rec.info.appendChild(rec.infoCircle);
        rec.info.appendChild(rec.infoText);
        body.appendChild(rec.info);
      }
      rec.link = svg('path', { class: 'tl b-' + n.branch + ' st-' + n.d.status });
      this.gLinks.appendChild(rec.link);
    }
    this.gNodes.appendChild(g);
    void self;
    return rec;
  };

  TreeGraph.prototype._updateRecContent = function (rec) {
    var n = rec.n;
    if (n.depth === 0) return;
    var L = n.lab;
    rec.lab = L;
    rec.text.textContent = L.label;
    if (rec.ratio) {
      rec.ratio.textContent = L.ratioText;
      rec.pillText.textContent = L.pillText;
      rec.pillRect.setAttribute('width', f1(L.pw));
      rec.g.classList.toggle('expanded', this.expanded.has(n.id));
    }
    rec.dirty = true;
  };

  TreeGraph.prototype._placeLabel = function (rec) {
    var L = rec.lab, s = rec.side;
    var setX = function (el, x) {
      el.setAttribute('x', f1(s > 0 ? x : -x));
      el.setAttribute('text-anchor', s > 0 ? 'start' : 'end');
    };
    setX(rec.text, L.textX);
    if (rec.ratio) {
      setX(rec.ratio, L.ratioX);
      var px = s > 0 ? L.pillX : -(L.pillX + L.pw);
      rec.pillRect.setAttribute('x', f1(px));
      rec.pillText.setAttribute('x', f1(px + L.pw / 2));
      var ix = s > 0 ? L.pillX + L.pw + 12 : -(L.pillX + L.pw + 12);
      rec.infoCircle.setAttribute('cx', f1(ix));
      rec.infoText.setAttribute('x', f1(ix));
    }
    var extraHit = rec.ratio ? 20 : 0;
    var hx = s > 0 ? -L.cr - 5 : -(L.ext + extraHit + 5);
    rec.hit.setAttribute('x', f1(hx));
    rec.hit.setAttribute('width', f1(L.ext + extraHit + L.cr + 10));
    rec.hit.setAttribute('y', f1(-Math.max(9, L.h / 2 - 2)));
    rec.hit.setAttribute('height', f1(Math.max(18, L.h - 4)));
    rec.dirty = false;
  };

  TreeGraph.prototype._pos = function (rec) {
    if (rec.n.depth === 0) return { x: 0, y: 0 };
    return { x: rec.cur.x, y: rec.cur.y };
  };

  TreeGraph.prototype._apply = function () {
    var self = this;
    this.recs.forEach(function (rec) {
      var c = rec.cur;
      if (rec.n.depth === 0) {
        rec.g.style.opacity = c.op.toFixed(3);
        return;
      }
      var side = c.side < 0 ? -1 : 1;
      if (side !== rec.side) { rec.side = side; rec.dirty = true; }
      if (rec.dirty) self._placeLabel(rec);
      // Horizontal text only — never rotate!
      rec.body.setAttribute('transform', 'translate(' + f1(c.x) + ',' + f1(c.y) + ')');
      rec.g.style.opacity = c.op.toFixed(3);

      // tree link: smooth horizontal cubic Bézier from parent's outer stem to child's node dot
      var pr = self.recs.get(rec.n.parent.id);
      if (!pr) return;
      var pc = pr.cur;
      var cr = rec.lab.cr;
      var sx, sy, ex, ey, mx, d;
      if (rec.n.parent.depth === 0) {
        var anchorY = clamp(c.y * 0.14, -26, 26);
        var anchorX = side * Math.sqrt(Math.max(1, (ROOT_RING + 6) * (ROOT_RING + 6) - anchorY * anchorY));
        sx = anchorX;
        sy = anchorY;
        ex = c.x - side * (cr + 4);
        ey = c.y;
        mx = (sx + ex) / 2;
        d = 'M' + f1(sx) + ',' + f1(sy) + 'C' + f1(mx) + ',' + f1(sy) + ' ' + f1(mx) + ',' + f1(ey) + ' ' + f1(ex) + ',' + f1(ey);
      } else {
        var extraStem = rec.n.parent.children.length ? 22 : 8;
        sx = pc.x + side * (pc.ext + extraStem);
        sy = pc.y;
        ex = c.x - side * (cr + 4);
        ey = c.y;
        mx = (sx + ex) / 2;
        d = 'M' + f1(sx) + ',' + f1(sy) + 'C' + f1(mx) + ',' + f1(sy) + ' ' + f1(mx) + ',' + f1(ey) + ' ' + f1(ex) + ',' + f1(ey);
      }
      rec.link.setAttribute('d', d);
      rec.link.style.opacity = c.op.toFixed(3);
    });
    this._applyDeps();
  };

  TreeGraph.prototype._applyView = function () {
    var v = this.view;
    this.gViewport.setAttribute('transform', 'translate(' + v.x.toFixed(1) + ',' + v.y.toFixed(1) + ') scale(' + v.k.toFixed(4) + ')');
    this.elZoomK.textContent = Math.round(v.k * 100) + '%';
    this.elSvg.classList.toggle('far', v.k < 0.42);
  };

  // ---------- dependencies ----------
  TreeGraph.prototype._rebuildDeps = function () {
    var self = this;
    var visSet = this.target.visSet;
    var vAnc = function (id) {
      var n = self.nodes.get(id);
      while (n && !visSet.has(n.id)) n = n.parent;
      return n;
    };
    var pairs = new Map();
    this.deps.forEach(function (e) {
      var a = vAnc(e.from), b = vAnc(e.to);
      if (!a || !b || a === b) return;
      if (self._isAnc(a.id, b.id) || self._isAnc(b.id, a.id)) return;
      var key = a.id + '>' + b.id;
      var p = pairs.get(key);
      if (!p) { p = { key: key, a: a.id, b: b.id, items: [] }; pairs.set(key, p); }
      p.items.push(e);
    });
    // remove stale
    this.depRecs.forEach(function (rec, key) {
      if (!pairs.has(key)) { rec.path.remove(); rec.label.remove(); self.depRecs.delete(key); }
    });
    pairs.forEach(function (p, key) {
      var rec = self.depRecs.get(key);
      if (!rec) {
        rec = { path: svg('path', { class: 'dep', 'marker-end': 'url(#tgArrow)' }), label: svg('text', { class: 'dep-label', 'text-anchor': 'middle', dy: '.35em' }) };
        self.gDeps.appendChild(rec.path);
        self.gDepLabels.appendChild(rec.label);
        self.depRecs.set(key, rec);
      }
      rec.a = p.a; rec.b = p.b; rec.items = p.items;
      var labels = p.items.map(function (e) { return self.lang === 'en' ? e.labelEn : e.labelZh; });
      var txt = labels.slice(0, 2).join(' · ');
      if (labels.length > 2) txt += ' +' + (labels.length - 2);
      rec.label.textContent = txt;
      rec.path.classList.toggle('multi', p.items.length > 1);
    });
  };

  TreeGraph.prototype._applyDeps = function () {
    if (!this.showDeps) return;
    var self = this;
    this.depRecs.forEach(function (rec) {
      var ra = self.recs.get(rec.a), rb = self.recs.get(rec.b);
      if (!ra || !rb) return;
      var A = self._pos(ra), B = self._pos(rb);
      var sa = ra.cur.side || 0, sb = rb.cur.side || 0;
      var C;
      if (sa !== 0 && sa === sb) {
        // Same-side arc: bow cleanly inward toward the center gutter so curves don't cross labels
        var dy = Math.abs(B.y - A.y);
        var pull = clamp(dy * 0.34 + 64, 72, 260);
        var innerX = sa > 0 ? Math.min(A.x, B.x) - pull : Math.max(A.x, B.x) + pull;
        C = { x: innerX, y: (A.y + B.y) / 2 };
      } else {
        // Cross-side arc: arch smoothly across the center, nudging past the root ring if near y=0
        var midY = (A.y + B.y) / 2;
        var bowY = Math.abs(midY) < 75 ? (midY < 0 ? -95 : 95) : midY * 0.88;
        C = { x: (A.x + B.x) * 0.18, y: bowY };
      }
      var nr = function (r) { return r.n.depth === 0 ? ROOT_RING : r.lab.cr; };
      var u = function (P, Q) { var dx = Q.x - P.x, dy = Q.y - P.y, l = Math.hypot(dx, dy) || 1; return { x: dx / l, y: dy / l }; };
      var ua = u(A, C), ub = u(C, B);
      var A2 = { x: A.x + ua.x * (nr(ra) + 4), y: A.y + ua.y * (nr(ra) + 4) };
      var B2 = { x: B.x - ub.x * (nr(rb) + 5), y: B.y - ub.y * (nr(rb) + 5) };
      rec.path.setAttribute('d', 'M' + f1(A2.x) + ',' + f1(A2.y) + 'Q' + f1(C.x) + ',' + f1(C.y) + ' ' + f1(B2.x) + ',' + f1(B2.y));
      var M = { x: 0.25 * A2.x + 0.5 * C.x + 0.25 * B2.x, y: 0.25 * A2.y + 0.5 * C.y + 0.25 * B2.y };
      rec.label.setAttribute('x', f1(M.x));
      rec.label.setAttribute('y', f1(M.y));
      var op = Math.min(ra.cur.op, rb.cur.op);
      rec.path.style.opacity = op < 0.999 ? op.toFixed(3) : '';
    });
  };

  // ---------- classes: filter, focus, search ----------
  TreeGraph.prototype._applyClasses = function () {
    var self = this, f = this.filter;
    this.recs.forEach(function (rec) {
      var n = rec.n, cls = '';
      if (f !== 'all' && n.depth > 0) {
        if (n.d.status === f) cls = 'fmatch';
        else if (n.children.length && n.d.counts[f] > 0) cls = 'fcontain';
        else cls = 'fdim';
      }
      rec.g.classList.toggle('fmatch', cls === 'fmatch');
      rec.g.classList.toggle('fcontain', cls === 'fcontain');
      rec.g.classList.toggle('fdim', cls === 'fdim');
      if (rec.link) rec.link.classList.toggle('fdim', cls === 'fdim');
      var hit = self.hitSet.has(n.id);
      rec.g.classList.toggle('hit', hit);
      rec.g.classList.toggle('hit-current', hit && self.hits[self.hitIdx] === n.id);
      rec.g.classList.toggle('sdim', self.hitSet.size > 0 && !hit && !self.hitAnc.has(n.id));
    });
    this.elSvg.classList.toggle('filtering', f !== 'all');
    this._applyFocus();
  };

  TreeGraph.prototype._applyFocus = function () {
    var self = this;
    var F = this.hoverId || this.selectedId;
    // Map hidden selection to its nearest visible ancestor for highlighting.
    if (F && this.target && !this.target.visSet.has(F)) {
      var n = this.nodes.get(F);
      while (n && !this.target.visSet.has(n.id)) n = n.parent;
      F = n ? n.id : null;
    }
    var anc = new Set();
    if (F) { var p = this.nodes.get(F); while (p) { anc.add(p.id); p = p.parent; } }
    var peers = new Set();
    var any = false;
    this.depRecs.forEach(function (rec) {
      var on = !!F && (rec.a === F || rec.b === F);
      if (on) { any = true; peers.add(rec.a === F ? rec.b : rec.a); }
      rec.path.classList.toggle('on', on);
      rec.path.classList.toggle('out', on && rec.a === F);
      rec.path.classList.toggle('in', on && rec.b === F);
      rec.path.setAttribute('marker-end', on ? (rec.a === F ? 'url(#tgArrowOut)' : 'url(#tgArrowIn)') : 'url(#tgArrow)');
      rec.label.classList.toggle('on', on);
      rec.label.classList.toggle('out', on && rec.a === F);
      rec.label.classList.toggle('in', on && rec.b === F);
      if (on) { rec.path.parentNode.appendChild(rec.path); rec.label.parentNode.appendChild(rec.label); }
    });
    this.recs.forEach(function (rec, id) {
      rec.g.classList.toggle('focus', id === F);
      rec.g.classList.toggle('selected', id === self.selectedId);
      rec.g.classList.toggle('peer', peers.has(id));
      if (rec.link) rec.link.classList.toggle('hl', !!F && anc.has(id));
    });
    this.elSvg.classList.toggle('dep-focus', any);
    this.elSvg.classList.toggle('has-focus', !!F);
  };

  TreeGraph.prototype._setHover = function (id) {
    this.hoverId = id;
    this._applyFocus();
    if (id) this._renderTip(this.nodes.get(id));
    else this.elTip.classList.remove('show');
  };

  // ---------- tooltip ----------
  TreeGraph.prototype._statusBadge = function (s) {
    return '<span class="tg-badge st-' + s + '"><i></i>' + esc(this.statusLabel(s)) + '</span>';
  };
  TreeGraph.prototype._crumbs = function (n, linked) {
    var self = this;
    return this._path(n).slice(0, -1).map(function (p) {
      return linked ? '<a href="#progress" data-focus="' + esc(p.id) + '">' + esc(self.name(p)) + '</a>' : esc(self.name(p));
    }).join('<span class="sep">/</span>');
  };
  TreeGraph.prototype._depsOf = function (n) {
    var self = this;
    var inSub = function (id) { return id === n.id || self._isAnc(n.id, id); };
    var out = [], inc = [];
    this.deps.forEach(function (e) {
      var fi = inSub(e.from), ti = inSub(e.to);
      if (fi && !ti) out.push(e);
      else if (ti && !fi) inc.push(e);
    });
    return { out: out, inc: inc };
  };
  TreeGraph.prototype._kindLabel = function (n) {
    return n.depth === 0 ? this.t('rootKind') : n.depth === 1 ? this.t('branch') : n.children.length ? this.t('category') : this.t('leaf');
  };

  TreeGraph.prototype._renderTip = function (n) {
    if (!n) return;
    var self = this, d = n.d, c = d.counts;
    var h = '';
    h += '<div class="tt-top"><span class="tt-kind">' + esc(this._kindLabel(n)) + '</span>' +
      (n.depth > 1 ? '<span class="tt-path">' + this._crumbs(n, false) + '</span>' : '') + '</div>';
    h += '<div class="tt-title">' + esc(this.name(n)) + '</div>';
    h += '<div class="tt-badges">' + this._statusBadge(d.status);
    if (n.children.length) {
      h += '<span class="tt-ratio"><b>' + c.done + '</b> / ' + c.total + ' ' + esc(this.t('ofTotal')) + '</span>';
    }
    h += '</div>';
    if (n.children.length) {
      h += '<div class="tt-bar">' + STATUSES.map(function (s) {
        return c[s] ? '<i class="st-' + s + '" style="flex:' + c[s] + '"></i>' : '';
      }).join('') + '</div>';
    }
    h += '<p class="tt-sum">' + esc(this.summary(n)) + '</p>';
    if (n.children.length && d.status !== 'done') {
      var blk = n.children.filter(function (k) { return k.d.status !== 'done'; });
      h += '<div class="tt-sec">' + esc(this.t('blocking')) + '</div><ul class="tt-list">';
      blk.slice(0, 6).forEach(function (k) {
        h += '<li><i class="dot st-' + k.d.status + '"></i><span>' + esc(self.name(k)) + '</span>' +
          (k.children.length ? '<em>' + k.d.counts.done + '/' + k.d.counts.total + '</em>' : '<em>' + esc(self.statusLabel(k.d.status)) + '</em>') + '</li>';
      });
      if (blk.length > 6) h += '<li class="more">' + esc(this.t('more').replace('{n}', blk.length - 6)) + '</li>';
      h += '</ul>';
    }
    if (!n.children.length) {
      var ev = this.lang === 'en' ? d.evidenceEn : d.evidenceZh;
      if (ev) h += '<div class="tt-sec">' + esc(this.t('evidence')) + '</div><p class="tt-ev">' + esc(ev) + '</p>';
      if (d.codeRefs && d.codeRefs.length) {
        h += '<div class="tt-code">' + d.codeRefs.slice(0, 3).map(function (r) { return '<code>' + esc(r) + '</code>'; }).join('') +
          (d.codeRefs.length > 3 ? '<span class="more">+' + (d.codeRefs.length - 3) + '</span>' : '') + '</div>';
      }
    }
    var dp = this._depsOf(n);
    if (dp.out.length || dp.inc.length) {
      h += '<div class="tt-sec">' + esc(this.t('depsTitle')) + '<span class="tt-depcnt"><b class="o">↗ ' + dp.out.length + '</b> ' + esc(this.t('out')) +
        ' · <b class="i">↙ ' + dp.inc.length + '</b> ' + esc(this.t('inc')) + '</span></div><ul class="tt-deps">';
      var show = function (arr, dir) {
        arr.slice(0, 2).forEach(function (e) {
          var other = self.nodes.get(dir === 'o' ? e.to : e.from);
          h += '<li class="' + dir + '"><span class="arr">' + (dir === 'o' ? '→' : '←') + '</span><span>' + esc(self.name(other)) + '</span><em>' +
            esc(self.lang === 'en' ? e.labelEn : e.labelZh) + '</em></li>';
        });
      };
      show(dp.out, 'o');
      show(dp.inc, 'i');
      var extra = Math.max(0, dp.out.length - 2) + Math.max(0, dp.inc.length - 2);
      if (extra) h += '<li class="more">' + esc(this.t('more').replace('{n}', extra)) + '</li>';
      h += '</ul>';
    }
    h += '<div class="tt-hint">' + esc(n.depth === 0 ? this.t('hintRoot') : n.children.length ? this.t('hintParent') : this.t('hintLeaf')) + '</div>';
    this.elTip.innerHTML = h;
    this.elTip.className = 'tg-tip show st-' + d.status;
  };

  TreeGraph.prototype._placeTip = function (cx, cy) {
    var tip = this.elTip;
    var rect = this.container.getBoundingClientRect();
    var W = rect.width, H = rect.height;
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var x = cx - rect.left + 18, y = cy - rect.top + 18;
    var rightLimit = W - 10 - (this.drawerOpen && W > 760 ? this.elDrawer.offsetWidth + 12 : 0);
    if (x + w > rightLimit) x = cx - rect.left - w - 18;
    if (y + h > H - 10) y = H - 10 - h;
    x = clamp(x, 10, Math.max(10, W - w - 10));
    y = clamp(y, 10, Math.max(10, H - h - 10));
    tip.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
  };

  // ---------- drawer ----------
  TreeGraph.prototype.select = function (id, open) {
    this.selectedId = id;
    if (open) this.drawerOpen = true;
    this._renderDrawer();
    this._applyFocus();
  };

  TreeGraph.prototype.closeDrawer = function () {
    this.drawerOpen = false;
    this.selectedId = null;
    this.elDrawer.classList.remove('open');
    this.elDrawer.setAttribute('aria-hidden', 'true');
    this.container.classList.remove('drawer-open');
    this._applyFocus();
  };

  TreeGraph.prototype._renderDrawer = function () {
    if (!this.drawerOpen || !this.selectedId) return;
    var n = this.nodes.get(this.selectedId);
    if (!n) return;
    var self = this, d = n.d, c = d.counts;
    var h = '<div class="dr-head"><div class="dr-crumbs">' + (n.depth ? this._crumbs(n, true) : '&nbsp;') + '</div>' +
      '<button type="button" class="dr-close" data-act="close" aria-label="' + esc(this.t('close')) + '"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div>';
    h += '<div class="dr-body">';
    h += '<div class="dr-kind">' + esc(this._kindLabel(n)) + '</div>';
    h += '<h3 class="dr-title">' + esc(this.name(n)) + '</h3>';
    var alt = this.lang === 'en' ? d.nameZh : d.nameEn;
    if (alt && alt !== this.name(n)) h += '<div class="dr-alt">' + esc(alt) + '</div>';
    h += '<div class="dr-status">' + this._statusBadge(d.status) + '<span>' + esc(this.statusDesc(d.status)) + '</span></div>';
    h += '<p class="dr-sum">' + esc(this.summary(n)) + '</p>';

    if (n.children.length) {
      h += '<section class="dr-sec"><h4>' + esc(this.t('progress')) + '<span class="dr-big"><b>' + c.done + '</b> / ' + c.total + '</span></h4>' +
        '<div class="dr-bar">' + STATUSES.map(function (s) { return c[s] ? '<i class="st-' + s + '" style="flex:' + c[s] + '"></i>' : ''; }).join('') + '</div>' +
        '<div class="dr-counts">' + STATUSES.map(function (s) {
          return '<span><i class="dot st-' + s + '"></i>' + esc(self.statusLabel(s)) + ' <b>' + c[s] + '</b></span>';
        }).join('') + '</div></section>';

      var exp = this.expanded.has(n.id);
      h += '<section class="dr-sec"><h4>' + esc(this.t('children')) + '<span class="dr-muted">' + n.children.length + '</span>' +
        (n.depth > 0 ? '<button type="button" class="dr-mini" data-act="toggle" data-id="' + esc(n.id) + '">' + esc(exp ? this.t('collapse') : this.t('expand')) + '</button>' : '') +
        '</h4><ul class="dr-list">';
      n.children.forEach(function (k) {
        var blocking = k.d.status !== 'done';
        h += '<li><a href="#progress" data-focus="' + esc(k.id) + '" class="' + (blocking ? 'blk' : '') + '"><i class="dot st-' + k.d.status + '"></i><span>' + esc(self.name(k)) + '</span>' +
          (k.children.length ? '<em>' + k.d.counts.done + '/' + k.d.counts.total + '</em>' : '<em>' + esc(self.statusLabel(k.d.status)) + '</em>') + '</a></li>';
      });
      h += '</ul></section>';

      if (n.depth <= 1) {
        h += '<section class="dr-sec"><h4>' + esc(this.t('blockingTree')) + '</h4>';
        var groups = [];
        (function walk(p) {
          if (!p.children.length) return;
          if (p.children[0].children.length) { p.children.forEach(walk); return; }
          var bl = p.children.filter(function (k) { return k.d.status !== 'done'; });
          if (bl.length) groups.push({ p: p, leaves: bl });
        })(n);
        if (!groups.length) h += '<p class="dr-muted-p">' + esc(this.t('allDone')) + '</p>';
        groups.forEach(function (g) {
          h += '<details class="dr-group"' + (groups.length <= 4 ? ' open' : '') + '><summary><i class="dot st-' + g.p.d.status + '"></i><span>' +
            (n.depth === 0 ? esc(self.name(g.p.parent)) + ' / ' : '') + esc(self.name(g.p)) + '</span><em>' + g.leaves.length + '</em></summary><ul class="dr-list">';
          g.leaves.forEach(function (k) {
            h += '<li><a href="#progress" data-focus="' + esc(k.id) + '" class="blk"><i class="dot st-' + k.d.status + '"></i><span>' + esc(self.name(k)) + '</span><em>' + esc(self.statusLabel(k.d.status)) + '</em></a></li>';
          });
          h += '</ul></details>';
        });
        h += '</section>';
      }
    } else {
      var ev = this.lang === 'en' ? d.evidenceEn : d.evidenceZh;
      if (ev) h += '<section class="dr-sec"><h4>' + esc(this.t('evidence')) + '</h4><p class="dr-ev">' + esc(ev) + '</p></section>';
      if (d.codeRefs && d.codeRefs.length) {
        h += '<section class="dr-sec"><h4>' + esc(this.t('code')) + '<span class="dr-muted">' + d.codeRefs.length + '</span></h4><ul class="dr-code">';
        d.codeRefs.forEach(function (r) {
          h += '<li><a href="' + esc(GH_BLOB + r) + '" target="_blank" rel="noopener" title="' + esc(self.t('openGh')) + '"><code>' + esc(r) + '</code>' +
            '<svg viewBox="0 0 16 16"><path d="M6 3h7v7M13 3L5 11"/></svg></a></li>';
        });
        h += '</ul></section>';
      }
    }

    var dp = this._depsOf(n);
    h += '<section class="dr-sec"><h4>' + esc(this.t('depsTitle')) + '</h4>';
    if (!dp.out.length && !dp.inc.length) h += '<p class="dr-muted-p">' + esc(this.t('noDeps')) + '</p>';
    var depList = function (arr, dir) {
      if (!arr.length) return;
      h += '<div class="dr-dep-h ' + dir + '">' + (dir === 'o' ? '↗ ' + esc(self.t('outgoing')) : '↙ ' + esc(self.t('incoming'))) + '<span>' + arr.length + '</span></div><ul class="dr-deps">';
      arr.forEach(function (e) {
        var other = self.nodes.get(dir === 'o' ? e.to : e.from);
        var me = self.nodes.get(dir === 'o' ? e.from : e.to);
        h += '<li><a href="#progress" data-focus="' + esc(other.id) + '"><span class="lbl">' + esc(self.lang === 'en' ? e.labelEn : e.labelZh) + '</span>' +
          '<span class="tgt"><i class="dot st-' + other.d.status + '"></i>' + esc(self.name(other)) + '</span>' +
          (n.children.length ? '<span class="src">' + (dir === 'o' ? '' : '→ ') + esc(self.name(me)) + '</span>' : '') + '</a></li>';
      });
      h += '</ul>';
    };
    depList(dp.out, 'o');
    depList(dp.inc, 'i');
    h += '</section></div>';

    this.elDrawer.innerHTML = h;
    this.elDrawer.classList.add('open');
    this.elDrawer.setAttribute('aria-hidden', 'false');
    this.container.classList.add('drawer-open');
  };

  // ---------- public API ----------
  TreeGraph.prototype.toggle = function (id) {
    var n = this.nodes.get(id);
    if (!n || !n.children.length || n.depth === 0) return;
    if (this.expanded.has(id)) this.expanded.delete(id); else this.expanded.add(id);
    this.relayout(true);
  };

  TreeGraph.prototype.expandAll = function () {
    var self = this;
    this.nodes.forEach(function (n) { if (n.children.length) self.expanded.add(n.id); });
    this.relayout(true);
    this.fit(true);
  };

  TreeGraph.prototype.categoriesOnly = function () {
    this._defaultExpansion();
    this.relayout(true);
    this.fit(true);
  };

  TreeGraph.prototype.reset = function () {
    this.filter = 'all';
    this.elSearch.value = '';
    this._clearSearch();
    this.closeDrawer();
    this._defaultExpansion();
    this._renderChrome();
    this.relayout(true);
    this.fit(true);
  };

  TreeGraph.prototype.setFilter = function (f) {
    this.filter = f;
    var self = this;
    if (f !== 'all') {
      this._defaultExpansion();
      this.root.children.forEach(function (b) {
        b.children.forEach(function (cat) { if (cat.children.length && cat.d.counts[f] > 0) self.expanded.add(cat.id); });
      });
      this._renderChrome();
      this.relayout(true);
      this.fit(true);
    } else {
      this._renderChrome();
      this._applyClasses();
    }
  };

  TreeGraph.prototype.setShowDeps = function (on) {
    this.showDeps = on;
    this.elSvg.classList.toggle('deps-off', !on);
    this._renderChrome();
    if (on) this._applyDeps();
  };

  TreeGraph.prototype._clearSearch = function () {
    this.hits = [];
    this.hitIdx = -1;
    this.hitSet = new Set();
    this.hitAnc = new Set();
    this._lastQ = '';
    this.elSearchCount.textContent = '';
    this.elSearch.parentNode.classList.remove('has-q', 'no-hit');
  };

  TreeGraph.prototype.search = function (q) {
    q = (q || '').trim();
    this._lastQ = q;
    if (!q) { this._clearSearch(); this._applyClasses(); return; }
    var ql = q.toLowerCase();
    var self = this;
    var hits = [];
    (function walk(n) {
      if (n.depth > 0) {
        var hay = (n.d.nameZh + ' ' + n.d.nameEn + ' ' + n.id).toLowerCase();
        if (hay.indexOf(ql) >= 0) hits.push(n.id);
      }
      n.children.forEach(walk);
    })(this.root);
    this.hits = hits;
    this.hitSet = new Set(hits);
    this.hitAnc = new Set();
    hits.forEach(function (id) {
      var p = self.nodes.get(id).parent;
      while (p) { self.hitAnc.add(p.id); self.expanded.add(p.id); p = p.parent; }
    });
    this.elSearch.parentNode.classList.add('has-q');
    this.elSearch.parentNode.classList.toggle('no-hit', !hits.length);
    if (!hits.length) {
      this.hitIdx = -1;
      this.elSearchCount.textContent = this.t('noMatch');
      this._applyClasses();
      return;
    }
    this.hitIdx = 0;
    this.relayout(true);
    this._updateHitCount();
    this._panTo(hits[0], false);
  };

  TreeGraph.prototype._updateHitCount = function () {
    this.elSearchCount.textContent = (this.hitIdx + 1) + ' / ' + this.hits.length;
  };

  TreeGraph.prototype.nextHit = function (dir) {
    if (!this.hits.length) return;
    this.hitIdx = (this.hitIdx + dir + this.hits.length) % this.hits.length;
    this._updateHitCount();
    this._applyClasses();
    this._panTo(this.hits[this.hitIdx], false);
  };

  // Expand the path to a node, select it and pan it into view.
  TreeGraph.prototype.focus = function (id, select) {
    var n = this.nodes.get(id);
    if (!n) return;
    var p = n.parent, changed = false;
    while (p) { if (!this.expanded.has(p.id)) { this.expanded.add(p.id); changed = true; } p = p.parent; }
    if (changed) this.relayout(true);
    if (select) this.select(id, true);
    this._panTo(id, true);
  };

  TreeGraph.prototype._panTo = function (id, zoomIn) {
    var t = this.target.target.get(id);
    if (!t) return;
    var n = this.nodes.get(id);
    var W = this.elSvg.clientWidth, H = this.elSvg.clientHeight;
    var k = zoomIn ? Math.max(this.view.k, 0.95) : Math.max(this.view.k, 0.75);
    k = clamp(k, 0.15, 4);
    // aim at the middle of the horizontal node + label
    var mid = n.depth === 0 ? { x: 0, y: 0 } : { x: t.x + t.side * t.ext * 0.45, y: t.y };
    var availW = W - (this.drawerOpen && W > 760 ? this.elDrawer.offsetWidth || 400 : 0);
    this._animateView({ x: availW / 2 - mid.x * k, y: H / 2 + 20 - mid.y * k, k: k });
  };

  TreeGraph.prototype._animateView = function (to) {
    this.viewFrom = { x: this.view.x, y: this.view.y, k: this.view.k };
    this.viewTo = to;
    this.viewT0 = performance.now();
    this._kick();
  };

  TreeGraph.prototype.fit = function (animate) {
    var W = this.elSvg.clientWidth, H = this.elSvg.clientHeight;
    if (!W || !H || !this.target) return;
    this.fitted = true;
    var minX = -ROOT_RING, maxX = ROOT_RING, minY = -ROOT_RING, maxY = ROOT_RING;
    var self = this;
    this.target.vis.forEach(function (n) {
      if (n.depth === 0) return;
      var t = self.target.target.get(n.id);
      var extra = n.children.length ? 22 : 6;
      var x0 = t.x - t.side * (n.lab.cr + 6);
      var x1 = t.x + t.side * (t.ext + extra);
      var halfH = n.lab.h / 2 + 4;
      minX = Math.min(minX, x0, x1);
      maxX = Math.max(maxX, x0, x1);
      minY = Math.min(minY, t.y - halfH);
      maxY = Math.max(maxY, t.y + halfH);
    });
    var topPad = this.elToolbar.offsetHeight + 44;
    var botPad = W < 760 ? 74 : 40;
    var sidePad = 36;
    var availH = H - topPad - botPad, availW = W - sidePad * 2;
    var bw = maxX - minX, bh = maxY - minY;
    var k = clamp(Math.min(availW / bw, availH / bh), 0.15, 1.35);
    var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    var to = { x: W / 2 - cx * k, y: topPad + availH / 2 - cy * k, k: k };
    if (animate) this._animateView(to);
    else { this.view = to; this._applyView(); }
  };

  TreeGraph.prototype.zoomAt = function (factor, px, py) {
    this.viewTo = null;
    var v = this.view;
    var k = clamp(v.k * factor, 0.15, 4);
    v.x = px - (px - v.x) * (k / v.k);
    v.y = py - (py - v.y) * (k / v.k);
    v.k = k;
    this._applyView();
  };

  TreeGraph.prototype.zoomBy = function (factor) {
    var W = this.elSvg.clientWidth, H = this.elSvg.clientHeight;
    var v = this.view;
    var k = clamp(v.k * factor, 0.15, 4);
    this._animateView({ x: W / 2 - (W / 2 - v.x) * (k / v.k), y: H / 2 - (H / 2 - v.y) * (k / v.k), k: k });
  };

  TreeGraph.prototype.setLang = function (lang) {
    this.lang = lang === 'en' ? 'en' : 'zh';
    this._renderChrome();
    this.relayout(!!this.fitted);
    if (this.hits.length) this._updateHitCount();
    else if (this._lastQ) this.elSearchCount.textContent = this.t('noMatch');
    if (this.drawerOpen) this._renderDrawer();
    this.elTip.classList.remove('show');
  };

  // Called when the containing view becomes visible.
  TreeGraph.prototype.show = function () {
    if (!this.fitted) {
      this.relayout(false);
      this.fit(false);
    }
  };

  global.TuffTreeGraph = TreeGraph;
})(window);
