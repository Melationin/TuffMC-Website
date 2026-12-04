/*!
 * TuffMC website — routing, i18n, home metrics, quick start copy, benchmarks.
 */
(function () {
  'use strict';

  var TREE = window.TUFFMC_PROGRESS_TREE;
  var GH = 'https://github.com/Melationin/TuffMC';

  // ---------------------------------------------------------------- i18n
  var I18N = {
    zh: {
      'nav.home': '主页', 'nav.progress': '完成进度', 'nav.benchmarks': '性能测试',
      'home.lede': '从零开始，用 C++20 重新实现 Minecraft Java Edition 26.1 的高性能服务端。',
      'home.ctaTree': '探索完成进度树', 'home.ctaBench': '性能基准',
      'home.tag1': '逐项复刻原版更新顺序', 'home.tag2': '加载票驱动的区块生命周期', 'home.tag3': '并行世界生成 + 异步光照',
      'hv.wg': '并发世界生成', 'hv.rs': '红石刻中位数', 'hv.ct': 'CTest 回归通过', 'hv.pr': '原生协议版本',
      'arch.kicker': '架构', 'arch.title': '从协议到磁盘',
      'arch.sub': '模拟核心与网络层严格分离：tuff_core 不包含任何网络头文件，tuff_server 与调试客户端都是独立可选构建。',
      'arch.n1': '原版客户端', 'arch.n2': '协议 775 网络层', 'arch.n3': '刻循环 · 加载票', 'arch.n4': '并行在线生成', 'arch.n5': '方块光 / 天空光', 'arch.n6': 'I/O 线程写回',
      'arch.c1t': '零虚表数据模型', 'arch.c1d': 'Block / BlockEntity / Item 不依赖虚表，统一由 NbtCodec<T> 编解码；分配器经统一入口切换，默认 jemalloc。',
      'arch.c2t': '加载票与区块生命周期', 'arch.c2d': 'TicketSourceManager 按 26.1 等级传播决定驻留与可刻；WorldChunkManager 异步加载、卸载并写回 Anvil。',
      'arch.c3t': '逐项复刻的更新顺序', 'arch.c3d': 'shape update、neighborChanged、方块 / 流体计划刻、方块事件、游戏事件与方块实体刻分别处理，以 26.1 源码为依据，不合并为泛化的邻居刷新。',
      'arch.c4t': '并行世界生成', 'arch.c4d': 'WorldGenScheduler 以多个 worker 在线运行 26.1 密度函数、噪声路由与地表规则，FULL 区块安装进 World。',
      'arch.c5t': '每维度唯一的光照服务', 'arch.c5d': 'LightService 负责方块光与天空光传播、异步发布与协议增量；生成 worker 投递光照输入，主线程统一提交。',
      'arch.c6t': '原生协议 775', 'arch.c6d': '协议数据固定来自 26.1 原版导出；方块变化在区块广播阶段合并，网络断连或积压不会中断核心更新链。',
      'qs.kicker': '上手',
      'home.mFeatures': '功能节点已完成', 'home.mTests': 'CTest 回归通过', 'home.mWorldgen': '主世界并发生成', 'home.mLicense': '开源许可',
      'qs.title': '快速开始',
      'qs.sub': 'TuffMC 不分发任何 Mojang 资产。三步：从你自备的官方 26.1 server.jar 提取资产、构建、运行。',
      'qs.s1': '提取原版资产',
      'qs.s1d': '用 <code>scripts/extract_assets.py</code> 读取你自己的官方 26.1 <code>server.jar</code>，并校验固定哈希。',
      'qs.s2': '构建并运行 CTest', 'qs.s2d': 'CMake + Ninja 的 Release 构建，默认链接 jemalloc；完整回归共 148 项。',
      'qs.s3': '启动 tuff_server', 'qs.s3d': '原生协议 775 服务端：加载票驱动的 Anvil 存档与在线世界生成，用 26.1 客户端直接连接。',
      'copy': '复制', 'copied': '已复制', 'copyFail': '复制失败，请手动选择',
      'bench.kicker': '性能基准', 'bench.title': '隔离子系统基准',
      'bench.sub': '六项实测数据，全部来自仓库内的基准程序，可在本地复现。',
      'footer.prealpha': 'Pre-Alpha · 暂不适合替代正式生存服', 'footer.repo': 'GitHub 仓库', 'footer.docs': '文档', 'footer.site': '网站源码',
      'footer.disclaimer': '非官方 Minecraft 服务端项目，与 Mojang AB 及 Microsoft 无关。Minecraft 是 Mojang Synergies AB 的商标。',
      'title.home': 'TuffMC — Minecraft Java Edition 26.1 · C++20 服务端',
      'title.progress': '完成进度 · TuffMC', 'title.benchmarks': '性能测试 · TuffMC'
    },
    en: {
      'nav.home': 'Home', 'nav.progress': 'Progress', 'nav.benchmarks': 'Benchmarks',
      'home.lede': 'A high-performance Minecraft Java Edition 26.1 server, rebuilt from scratch in C++20.',
      'home.ctaTree': 'Explore the progress tree', 'home.ctaBench': 'Benchmarks',
      'home.tag1': 'Vanilla update order, case by case', 'home.tag2': 'Ticket-driven chunk lifecycle', 'home.tag3': 'Parallel worldgen + async light',
      'hv.wg': 'parallel worldgen', 'hv.rs': 'redstone tick median', 'hv.ct': 'CTest suites passing', 'hv.pr': 'native protocol',
      'arch.kicker': 'Architecture', 'arch.title': 'From the wire to the disk',
      'arch.sub': 'The simulation core is strictly separated from networking: tuff_core includes no network headers, and tuff_server and the debug client are independent, optional builds.',
      'arch.n1': 'vanilla client', 'arch.n2': 'protocol 775 layer', 'arch.n3': 'tick loop · tickets', 'arch.n4': 'parallel online gen', 'arch.n5': 'block / sky light', 'arch.n6': 'I/O-thread write-back',
      'arch.c1t': 'Zero-vtable data model', 'arch.c1d': 'Block / BlockEntity / Item avoid virtual tables and share a single NbtCodec<T>; the allocator is switched through one entry point and defaults to jemalloc.',
      'arch.c2t': 'Tickets & chunk lifecycle', 'arch.c2d': 'TicketSourceManager propagates 26.1 levels to decide residency and ticking; WorldChunkManager loads, unloads and writes back Anvil asynchronously.',
      'arch.c3t': 'Update order, replicated case by case', 'arch.c3d': 'Shape updates, neighborChanged, scheduled block / fluid ticks, block events, game events and block-entity ticks are handled separately, following the 26.1 source instead of a generic neighbour refresh.',
      'arch.c4t': 'Parallel world generation', 'arch.c4d': 'WorldGenScheduler runs 26.1 density functions, noise routing and surface rules online across worker threads, installing FULL chunks into the World.',
      'arch.c5t': 'One light service per dimension', 'arch.c5d': 'LightService owns block- and sky-light propagation, async publishing and protocol deltas; generation workers post light inputs that the main thread commits.',
      'arch.c6t': 'Native protocol 775', 'arch.c6d': 'Protocol data is pinned to the 26.1 vanilla export; block changes are merged at chunk-broadcast time, and disconnects or backlog never stall the core update chain.',
      'qs.kicker': 'Get started',
      'home.mFeatures': 'feature nodes complete', 'home.mTests': 'CTest suites passing', 'home.mWorldgen': 'Overworld generation', 'home.mLicense': 'Open-source license',
      'qs.title': 'Quick start',
      'qs.sub': 'TuffMC ships no Mojang assets. Three steps: extract from your own official 26.1 server.jar, build, run.',
      'qs.s1': 'Extract vanilla assets',
      'qs.s1d': '<code>scripts/extract_assets.py</code> reads your own official 26.1 <code>server.jar</code> and verifies pinned hashes.',
      'qs.s2': 'Build & run CTest', 'qs.s2d': 'Release build with CMake + Ninja, linked against jemalloc by default; 148 regression suites.',
      'qs.s3': 'Launch tuff_server', 'qs.s3d': 'Native protocol 775 server with ticket-driven Anvil storage and live world generation. Connect with a 26.1 client.',
      'copy': 'Copy', 'copied': 'Copied', 'copyFail': 'Copy failed — please select manually',
      'bench.kicker': 'Benchmarks', 'bench.title': 'Isolated subsystem benchmarks',
      'bench.sub': 'Six measured results, all produced by benchmark programs in the repository and reproducible locally.',
      'footer.prealpha': 'Pre-alpha · not yet a production survival server', 'footer.repo': 'GitHub', 'footer.docs': 'Docs', 'footer.site': 'Website source',
      'footer.disclaimer': 'Unofficial Minecraft server project, not affiliated with Mojang AB or Microsoft. Minecraft is a trademark of Mojang Synergies AB.',
      'title.home': 'TuffMC — Minecraft Java Edition 26.1 · C++20 server',
      'title.progress': 'Progress · TuffMC', 'title.benchmarks': 'Benchmarks · TuffMC'
    }
  };

  var lang = 'zh';
  try {
    var saved = localStorage.getItem('tuffmc.lang');
    if (saved === 'en' || saved === 'zh') lang = saved;
  } catch (e) { /* storage unavailable */ }

  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.zh[k] || k; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function applyI18n() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    document.querySelectorAll('.lang [data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderBench();
    document.title = t('title.' + currentRoute);
    if (graph) graph.setLang(lang);
    requestAnimationFrame(moveIndicator);
  }

  // ---------------------------------------------------------------- routing
  var ROUTES = ['home', 'progress', 'benchmarks'];
  var currentRoute = 'home';
  var graph = null;

  function routeFromHash() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    return ROUTES.indexOf(h) >= 0 ? h : 'home';
  }

  function show(route, force) {
    var prev = currentRoute;
    currentRoute = route;
    document.body.setAttribute('data-route', route);
    document.querySelectorAll('[data-view]').forEach(function (v) {
      var on = v.getAttribute('data-view') === route;
      v.hidden = !on;
      v.classList.toggle('active', on);
      if (on && (prev !== route || force)) {
        v.classList.remove('enter');
        void v.offsetWidth;
        v.classList.add('enter');
        clearTimeout(v._enterTimer);
        v._enterTimer = setTimeout(function () { v.classList.remove('enter'); }, 1400);
      }
    });
    document.querySelectorAll('[data-route-link]').forEach(function (a) {
      var on = a.getAttribute('data-route-link') === route;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = t('title.' + route);
    moveIndicator();
    if (route === 'progress') ensureGraph();
    if (route === 'benchmarks' && (prev !== route || force)) drawChunkGrid(document.querySelector('#bench .wg-grid'));
    if (prev !== route) window.scrollTo(0, 0);
  }

  function moveIndicator() {
    var active = document.querySelector('.tabs a.active');
    var ind = document.querySelector('.tabs-indicator');
    if (!active || !ind) return;
    ind.style.width = active.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + active.offsetLeft + 'px)';
    ind.style.opacity = '1';
  }

  function ensureGraph() {
    var host = document.getElementById('tree');
    if (!TREE || !window.TuffTreeGraph) {
      host.innerHTML = '<p class="noscript">Progress data failed to load.</p>';
      return;
    }
    if (!graph) graph = new window.TuffTreeGraph(host, TREE, { lang: lang });
    requestAnimationFrame(function () { graph.show(); });
  }

  // ---------------------------------------------------------------- home metrics
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Animate a number from 0 to its final value; the final value is always what remains in the DOM.
  function countUp(el, to) {
    var str = String(to);
    var dec = str.indexOf('.') >= 0 ? str.split('.')[1].length : 0;
    var target = parseFloat(str);
    if (!el || isNaN(target)) return;
    if (REDUCED || !window.requestAnimationFrame) { el.textContent = str; return; }
    var t0 = 0, dur = 1100;
    var step = function (now) {
      if (!t0) t0 = now;
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 4);
      el.textContent = p >= 1 ? str : (target * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    // Never leave an intermediate value behind if rAF is throttled (background tab, headless capture).
    setTimeout(function () { t0 = -1e9; el.textContent = str; }, dur + 250);
  }

  function renderMetrics() {
    if (!TREE) return;
    var c = TREE.root.counts;
    document.getElementById('m-done').textContent = c.done;
    document.getElementById('m-total').textContent = '/ ' + c.total;
    var pct = document.getElementById('m-pct');
    if (pct && c.total) pct.textContent = (c.done / c.total * 100).toFixed(1) + '%';
    document.getElementById('m-bar').innerHTML = ['done', 'untested', 'incomplete'].map(function (s) {
      return c[s] ? '<i class="st-' + s + '" style="flex:' + c[s] + '"></i>' : '';
    }).join('');
    countUp(document.getElementById('m-done'), c.done);
    document.querySelectorAll('.metrics [data-count]').forEach(function (el) { countUp(el, el.getAttribute('data-count')); });
  }

  // ---------------------------------------------------------------- reveal, spotlight, parallax
  function initReveal() {
    var els = document.querySelectorAll('[data-reveal]');
    if (REDUCED || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('reveal-ready');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  // Cursor-following light on elevated surfaces.
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    var el = e.target.closest && e.target.closest('.metric, .card, .arch-card, .qs-step, .hv-chip');
    if (!el) return;
    var r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  function initParallax() {
    var hv = document.querySelector('.hero-visual');
    var stage = hv && hv.querySelector('.hv-stage');
    if (!stage || REDUCED) return;
    var raf = 0, tx = 0, ty = 0;
    hv.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var r = hv.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(function () {
        raf = 0;
        stage.style.setProperty('--ry', (tx * 4).toFixed(2) + 'deg');
        stage.style.setProperty('--rx', (-ty * 4).toFixed(2) + 'deg');
      });
    });
    hv.addEventListener('pointerleave', function () {
      stage.style.setProperty('--ry', '0deg');
      stage.style.setProperty('--rx', '0deg');
    });
  }

  // ---------------------------------------------------------------- copy
  var toastTimer = 0;
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1600);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(new Error('copy')); } catch (e) { reject(e); }
      ta.remove();
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.copy[data-copy]');
    if (!b) return;
    copyText(b.getAttribute('data-copy')).then(function () {
      b.classList.add('done');
      var label = b.querySelector('span');
      if (label) label.textContent = t('copied');
      var use = b.querySelector('use');
      if (use) use.setAttribute('href', '#i-check');
      setTimeout(function () {
        b.classList.remove('done');
        if (label) label.textContent = t('copy');
        if (use) use.setAttribute('href', '#i-copy');
      }, 1500);
    }, function () { toast(t('copyFail')); });
  });

  // ---------------------------------------------------------------- benchmarks
  var COPY_ICON = '<svg aria-hidden="true"><use href="#i-copy"/></svg>';
  var BUDGET = 50;
  var BENCH = {
    worldgen: {
      bin: 'worldgen_throughput_benchmark',
      repro: './build/worldgen_throughput_benchmark assets/worldgen26_1 --size 32 --repeat 1 --light --install'
    },
    rows: [
      {
        key: 'redstone', bin: 'tuff_tick_benchmark', env: 'Windows MSVC',
        zh: '世吞红石 3,000 刻', en: 'World-eater redstone · 3,000 ticks',
        metricZh: '每刻中位数', metricEn: 'median / tick',
        value: 7.41, p95: 37.44,
        workZh: '70,111 方块 · 2,916 区块 · 峰值 5,187 活塞', workEn: '70,111 blocks · 2,916 chunks · peak 5,187 pistons',
        resZh: ['中位 <b>7.41 ms</b>', '均值 8.32 ms', 'p95 37.44 ms', '64 项区块缓存命中率 99.72%', '总耗时 24.95 s'],
        resEn: ['median <b>7.41 ms</b>', 'mean 8.32 ms', 'p95 37.44 ms', '99.72% hit rate on 64-entry chunk cache', '24.95 s total']
      },
      {
        key: 'random', bin: 'tuff_random_tick_benchmark', env: 'WSL2',
        zh: '大规模随机刻', en: 'Large-scale random ticks',
        metricZh: '整刻中位数', metricEn: 'full tick median',
        value: 3.89, p95: 4.93,
        workZh: '9,000 区块 · 2.877 亿个非空气方块 · speed=3 · 1,000 刻', workEn: '9,000 chunks · 287.7M non-air blocks · speed=3 · 1,000 ticks',
        resZh: ['randomTick 中位 <b>3.47 ms</b>', '整刻中位 3.89 ms', 'p95 4.93 ms', '共应用 224 万次随机刻'],
        resEn: ['randomTick median <b>3.47 ms</b>', 'full tick median 3.89 ms', 'p95 4.93 ms', '2.24M random ticks applied']
      },
      {
        key: 'light', bin: 'tuff_block_light_benchmark', env: 'WSL2',
        zh: '方块光传播', en: 'Block light propagation',
        metricZh: '每对增删均值', metricEn: 'mean / add+remove pair',
        value: 0.0808,
        workZh: '500 轮 · 1,000 次光源变化 · 7,874 个队列条目', workEn: '500 cycles · 1,000 light changes · 7,874 queue entries',
        resZh: ['每对增删均值 <b>0.0808 ms</b>', 'error=none'],
        resEn: ['mean per add/remove pair <b>0.0808 ms</b>', 'error=none']
      },
      {
        key: 'spawn', bin: 'natural_spawn_benchmark', env: 'WSL2',
        zh: '自然刷怪稳态', en: 'Natural spawning, steady state',
        metricZh: '每刻中位数', metricEn: 'median / tick',
        value: 0.0288, display: '28.8 µs',
        workZh: '1 名玩家 · 289 区块 · 怪物上限 70 · 500 刻', workEn: '1 player · 289 chunks · monster cap 70 · 500 ticks',
        resZh: ['中位 <b>28.8 µs</b>', '均值 31.7 µs', '目标 &lt; 300 µs：通过', '无玩家时 0.016 µs'],
        resEn: ['median <b>28.8 µs</b>', 'mean 31.7 µs', 'target &lt; 300 µs: PASS', '0.016 µs with no players']
      },
      {
        key: 'fluid', bin: 'tuff_fluid_perf_benchmark', env: 'WSL2',
        zh: '流体传播', en: 'Fluid propagation',
        metricZh: '每刻中位数', metricEn: 'median / tick',
        value: 0.0189, p95: 0.0268,
        workZh: '1,000 刻 · 1,192 次流体调度', workEn: '1,000 ticks · 1,192 fluid dispatches',
        resZh: ['中位 <b>0.0189 ms</b>', '均值 0.0241 ms', 'p95 0.0268 ms', '超过 50 ms 的刻：0'],
        resEn: ['median <b>0.0189 ms</b>', 'mean 0.0241 ms', 'p95 0.0268 ms', 'ticks over 50 ms: 0']
      }
    ]
  };

  var BT = {
    zh: {
      wgKicker: '主世界并发生成 + 异步光照', wgRaw: '原始生成吞吐', wgLit: '含异步光照吞吐',
      wgDesc: '32 × 32 = 1,024 个 FULL 区块：并行在线生成、生成期光照输入、主线程提交给唯一的 LightService，最后安装进 World。',
      wgStats: [['5,371.5 ms', '生成总耗时'], ['5.25 ms', '单区块均摊'], ['5,713.5 ms', '含光照总耗时'], ['1,024 / 1,024', '光照校验通过'], ['24.9 ms', '世界安装'], ['~840 MiB', '峰值 RSS']],
      repro: '复现命令', budgetTitle: '单刻耗时 vs 50 ms 预算',
      budgetSub: '20 TPS 下每刻预算为 50 ms。横轴为对数刻度，竖线标记 p95。',
      median: '中位 / 均值', p95: 'p95', ofBudget: '预算占比', matrix: '完整基准矩阵',
      thBench: '基准', thWork: '负载', thRes: '结果', thEnv: '环境',
      grid: '1,024 区块', noteTitle: '如何理解这些数字',
      note: '以上均为单一子系统的隔离基准，用于衡量各模块自身的开销；它们不代表完整多人服务器负载下的整体性能，也不构成与原版服务端等价的结论。标注 WSL2 与 Windows MSVC 的数据分别在对应环境下测得。'
    },
    en: {
      wgKicker: 'Concurrent overworld generation + async light', wgRaw: 'raw generation throughput', wgLit: 'throughput with async light',
      wgDesc: '32 × 32 = 1,024 FULL chunks: parallel online generation, light inputs posted by workers, committed on the main thread to the single LightService, then installed into the World.',
      wgStats: [['5,371.5 ms', 'generation total'], ['5.25 ms', 'per chunk'], ['5,713.5 ms', 'total with light'], ['1,024 / 1,024', 'light verified'], ['24.9 ms', 'world install'], ['~840 MiB', 'peak RSS']],
      repro: 'Reproduce', budgetTitle: 'Tick cost vs the 50 ms budget',
      budgetSub: 'At 20 TPS each tick has a 50 ms budget. Log-scale axis; the tick mark shows p95.',
      median: 'median / mean', p95: 'p95', ofBudget: 'of budget', matrix: 'Full benchmark matrix',
      thBench: 'Benchmark', thWork: 'Workload', thRes: 'Result', thEnv: 'Environment',
      grid: '1,024 chunks', noteTitle: 'Reading these numbers',
      note: 'These are isolated subsystem benchmarks that measure each module on its own. They do not represent whole-server performance under a full multiplayer load, and they are not a claim of parity with the vanilla server. Results tagged WSL2 and Windows MSVC were measured in those respective environments.'
    }
  };

  var LOG_MIN = 0.01;
  function logPos(v) {
    var a = Math.log10(LOG_MIN), b = Math.log10(BUDGET);
    return Math.max(0, Math.min(1, (Math.log10(v) - a) / (b - a))) * 100;
  }
  function fmtPct(v) {
    var p = v / BUDGET * 100;
    return (p >= 1 ? p.toFixed(1) : p >= 0.1 ? p.toFixed(2) : p.toFixed(3)) + '%';
  }

  function renderBench() {
    var host = document.getElementById('bench');
    if (!host) return;
    var L = BT[lang];
    var h = '';

    // Highlight: worldgen + async light
    h += '<article class="wg card">' +
      '<div class="wg-main">' +
        '<div class="wg-kicker"><span class="wg-pulse"></span>' + esc(L.wgKicker) + '</div>' +
        '<code class="bin">' + BENCH.worldgen.bin + '</code>' +
        '<div class="wg-nums">' +
          '<div class="wg-num"><div><b>787.6</b><span>chunks/s</span></div><em>' + esc(L.wgRaw) + '</em></div>' +
          '<div class="wg-num lit"><div><b>407.3</b><span>lit chunks/s</span></div><em>' + esc(L.wgLit) + '</em></div>' +
        '</div>' +
        '<p class="wg-desc">' + esc(L.wgDesc) + '</p>' +
      '</div>' +
      '<div class="wg-side">' +
        '<div class="wg-grid-wrap"><canvas class="wg-grid" width="256" height="256" aria-hidden="true"></canvas><span>' + esc(L.grid) + '</span></div>' +
        '<dl class="wg-stats">' + L.wgStats.map(function (s) { return '<div><dt>' + esc(s[1]) + '</dt><dd>' + esc(s[0]) + '</dd></div>'; }).join('') + '</dl>' +
      '</div>' +
      '<div class="wg-repro code">' +
        '<div class="code-bar"><span class="code-lang">' + esc(L.repro) + '</span><button type="button" class="copy" data-copy="' + esc(BENCH.worldgen.repro) + '">' + COPY_ICON + '<span>' + esc(t('copy')) + '</span></button></div>' +
        '<pre><code><span class="c-cmd">./build/worldgen_throughput_benchmark</span> <span class="c-path">assets/worldgen26_1</span> <span class="c-flag">--size</span> 32 <span class="c-flag">--repeat</span> 1 <span class="c-flag">--light</span> <span class="c-flag">--install</span></code></pre>' +
      '</div>' +
    '</article>';

    // Budget chart
    var ticks = [0.01, 0.1, 1, 10, 50];
    h += '<article class="budget card">' +
      '<header class="card-head"><div><h2>' + esc(L.budgetTitle) + '</h2><p>' + esc(L.budgetSub) + '</p></div>' +
        '<div class="budget-legend"><span><i class="lg-bar"></i>' + esc(L.median) + '</span><span><i class="lg-tick"></i>' + esc(L.p95) + '</span><span><i class="lg-budget"></i>50 ms</span></div></header>' +
      '<div class="budget-rows">';
    BENCH.rows.forEach(function (r, i) {
      var w = logPos(r.value);
      h += '<div class="brow" style="--i:' + i + '">' +
        '<div class="brow-label"><b>' + esc(r[lang]) + '</b><code>' + esc(r.bin) + '</code></div>' +
        '<div class="brow-track">' +
          [0.1, 1, 10].map(function (g) { return '<i class="brow-grid" style="left:' + logPos(g).toFixed(2) + '%"></i>'; }).join('') +
          '<div class="brow-fill" style="--w:' + w.toFixed(2) + '%"></div>' +
          (r.p95 ? '<div class="brow-p95" style="left:' + logPos(r.p95).toFixed(2) + '%" title="p95 ' + r.p95 + ' ms"></div>' : '') +
        '</div>' +
        '<div class="brow-val"><b>' + esc(r.display || (r.value + ' ms')) + '</b><span>' + esc(lang === 'en' ? r.metricEn : r.metricZh) + ' · ' + fmtPct(r.value) + ' ' + esc(L.ofBudget) + '</span></div>' +
      '</div>';
    });
    h += '</div><div class="budget-axis"><div class="axis-spacer"></div><div class="axis-track">' +
      ticks.map(function (v) {
        return '<span style="left:' + logPos(v).toFixed(2) + '%"' + (v === BUDGET ? ' class="budget-mark"' : '') + '>' + (v >= 1 ? v : v.toString()) + ' ms</span>';
      }).join('') +
      '</div><div class="axis-spacer2"></div></div></article>';

    // Matrix
    var rows = [{
      zh: '主世界并发生成 + 异步光照', en: 'Overworld generation + async light', bin: BENCH.worldgen.bin, env: 'Release + jemalloc',
      workZh: '32 × 32 = 1,024 个 FULL 区块', workEn: '32 × 32 = 1,024 FULL chunks',
      resZh: ['<b>787.6 chunks/s</b>', '407.3 lit chunks/s', '1.27 ms/chunk', '峰值 RSS ~595 MiB'],
      resEn: ['<b>787.6 chunks/s</b>', '407.3 lit chunks/s', '1.27 ms/chunk', '~595 MiB peak RSS']
    }].concat(BENCH.rows);
    h += '<article class="matrix card"><header class="card-head"><div><h2>' + esc(L.matrix) + '</h2></div></header>' +
      '<div class="table-wrap"><table><thead><tr><th>' + esc(L.thBench) + '</th><th>' + esc(L.thWork) + '</th><th>' + esc(L.thRes) + '</th><th>' + esc(L.thEnv) + '</th></tr></thead><tbody>';
    rows.forEach(function (r) {
      var res = lang === 'en' ? r.resEn : r.resZh;
      h += '<tr><td><b>' + esc(r[lang]) + '</b><code>' + esc(r.bin) + '</code></td>' +
        '<td>' + esc(lang === 'en' ? r.workEn : r.workZh) + '</td>' +
        '<td><ul>' + res.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></td>' +
        '<td><span class="env">' + esc(r.env) + '</span></td></tr>';
    });
    h += '</tbody></table></div></article>';

    h += '<aside class="note"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M10 9v4.5M10 6.2v.1"/></svg>' +
      '<div><b>' + esc(L.noteTitle) + '</b><p>' + esc(L.note) + '</p></div></aside>';

    host.innerHTML = h;
    drawChunkGrid(host.querySelector('.wg-grid'));
  }

  // Decorative 32×32 chunk mosaic for the 1,024-chunk run (deterministic).
  // Cells "generate" outward from the centre, then settle into their lit colour.
  var gridAnim = 0;
  function drawChunkGrid(cv) {
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var N = 32, S = cv.width / N;
    var seed = 1337;
    var rnd = function () { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    var cells = [];
    for (var y = 0; y < N; y++) {
      for (var x = 0; x < N; x++) {
        var dx = x - 15.5, dy = y - 15.5;
        var dist = Math.sqrt(dx * dx + dy * dy) / 22;
        var r = rnd();
        var lum = 0.18 + (1 - dist) * 0.42 + r * 0.14;
        var kind = r > 0.8 ? 'cyan' : 'tuff';
        var fill = kind === 'cyan'
          ? 'rgba(8,145,178,' + (0.45 + lum * 0.45).toFixed(3) + ')'
          : 'rgba(' + Math.round(148 - lum * 60) + ',' + Math.round(163 - lum * 55) + ',' + Math.round(184 - lum * 50) + ',' + (0.22 + lum * 0.5).toFixed(3) + ')';
        cells.push({ x: x, y: y, fill: fill, order: dist * 22 + r * 3.2 });
      }
    }
    cells.sort(function (a, b) { return a.order - b.order; });
    var paint = function (c, flash) {
      ctx.clearRect(c.x * S, c.y * S, S, S);
      ctx.fillStyle = flash ? 'rgba(34,211,238,0.95)' : c.fill;
      ctx.fillRect(c.x * S + 0.75, c.y * S + 0.75, S - 1.5, S - 1.5);
    };
    ctx.clearRect(0, 0, cv.width, cv.height);
    var token = ++gridAnim;
    if (REDUCED || !window.requestAnimationFrame) { cells.forEach(function (c) { paint(c, false); }); return; }
    var t0 = 0, dur = 1500, done = 0, lit = [];
    var step = function (now) {
      if (token !== gridAnim || !cv.isConnected) return;
      if (!t0) t0 = now;
      var p = Math.min(1, (now - t0) / dur);
      var upto = Math.floor(cells.length * (1 - Math.pow(1 - p, 2)));
      lit.forEach(function (c) { paint(c, false); });
      lit = [];
      for (; done < upto; done++) { paint(cells[done], true); lit.push(cells[done]); }
      if (p < 1) requestAnimationFrame(step);
      else lit.forEach(function (c) { paint(c, false); });
    };
    requestAnimationFrame(step);
  }

  // ---------------------------------------------------------------- boot
  document.querySelectorAll('.lang [data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-lang');
      if (l === lang) return;
      lang = l;
      try { localStorage.setItem('tuffmc.lang', lang); } catch (e) { /* ignore */ }
      applyI18n();
    });
  });

  window.addEventListener('hashchange', function () { show(routeFromHash()); });
  window.addEventListener('resize', moveIndicator);
  var navProg = document.querySelector('.nav-progress');
  var onScroll = function () {
    document.body.classList.toggle('scrolled', window.scrollY > 4);
    if (navProg) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      navProg.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4) + ')';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  renderMetrics();
  currentRoute = routeFromHash();
  applyI18n();
  show(currentRoute, true);
  initReveal();
  initParallax();
  onScroll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
  void GH;
})();
