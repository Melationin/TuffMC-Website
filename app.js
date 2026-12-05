/*!
 * TuffMC website — routing, i18n, home metrics, Fabric + Lithium comparison,
 * quick start copy, benchmarks.
 */
(function () {
  'use strict';

  var TREE = window.TUFFMC_PROGRESS_TREE;

  // ---------------------------------------------------------------- i18n
  var I18N = {
    zh: {
      'nav.home': '主页', 'nav.progress': '完成进度', 'nav.benchmarks': '性能测试',
      'home.h1a': '原版的规则，', 'home.h1b': '原生的速度。',
      'home.lede': 'TuffMC 以 C++20 从零重写 Minecraft Java Edition 26.1 服务端：逐项复刻原版更新顺序与怪癖，同时摆脱 JVM 的垃圾回收停顿、对象头开销与 JIT 预热。',
      'home.ctaCompare': '对照 Fabric + Lithium', 'home.ctaTree': '完成进度树', 'home.ctaBench': '性能基准',
      'spec.target': '目标版本', 'spec.lang': '实现语言', 'spec.blocks': '原版方块', 'spec.be': '骨架方块实体',
      'spec.mobs': '已建模生物', 'spec.ge': '游戏事件', 'spec.ctest': 'CTest 回归', 'spec.stage': 'Alpha · 源码对照 + C++ 回归',
      'home.mFeatures': '功能节点已完成', 'home.mBlocks': '原版 26.1 方块', 'home.mTests': '回归套件通过', 'home.mWorldgen': '并行生成 FULL 区块',
      'cmp.kicker': '对照', 'cmp.title': '为什么对标 Fabric + Lithium',
      'cmp.sub': 'Paper / Spigot 的部分提速来自放宽原版的红石与更新顺序怪癖；Fabric + Lithium 则坚持与原版行为一致，是 JVM 上忠实优化的标杆——也是 TuffMC 真正的同类。区别只有一个：它运行在 JVM 上，TuffMC 是原生 C++20。',
      'cmp.qRelaxed': '放宽部分原版行为', 'cmp.qFaithful': '保持原版行为',
      'cmp.qTuff': '原版语义 · 原生执行', 'cmp.qPaper': '以行为调整换取速度（可配置）', 'cmp.qLithium': '行为基准 · 忠实的 JVM 优化',
      'cmp.peersTitle': '四种服务端，一张表', 'cmp.leadsTitle': 'Fabric + Lithium 目前领先的地方',
      'arch.kicker': '架构', 'arch.title': '从协议到磁盘',
      'arch.sub': '模拟核心与网络层严格分离：tuff_core 不包含任何 tuff/network 头文件；tuff_server 与调试客户端均为独立可选构建。网络断连或积压不会中断核心更新链。',
      'arch.n1': '原版客户端', 'arch.n2': '协议 775 网络层', 'arch.n3': '刻循环 · 加载票', 'arch.n4': '并行在线生成', 'arch.n5': '方块光 / 天空光', 'arch.n6': 'I/O 线程写回',
      'arch.c1t': '零虚表数据模型', 'arch.c1d': 'Block / BlockEntity / Item 不依赖虚表；编译期 NbtCodec<T> 统一编解码，热路径没有运行时反射。',
      'arch.c2t': '压位区块与稠密标签', 'arch.c2d': 'ChunkSection 以最小位宽压位存储；WorldTagBundle 用稠密位集统一 Block / Item / EntityType / Biome / Structure 标签，O(1) 查询。',
      'arch.c3t': '加载票与区块生命周期', 'arch.c3d': 'TicketSourceManager 按 26.1 等级传播决定驻留与可刻；WorldChunkManager 异步加载、卸载并写回 Anvil。',
      'arch.c4t': '并行世界生成', 'arch.c4d': 'WorldGenScheduler 以多个 worker 运行 26.1 密度函数、噪声路由与地表规则，SIMD 噪声内核，FULL 区块安装进 World。',
      'arch.c5t': '每维度唯一的光照服务', 'arch.c5d': 'LightService 经无锁 SPSC 队列接收输入，直接读取实时 shared_ptr<const BaseChunk>，不保留几何镜像；异步发布协议增量。',
      'arch.c6t': '原生协议 775', 'arch.c6d': '协议数据固定来自 26.1 原版导出，不猜数值 ID；普通方块变化在区块广播阶段合并，成功方块事件立即发送。',
      'arch.chan': '八条独立建模的更新通道——不合并为泛化的邻居刷新。',
      'st.kicker': '边界', 'st.title': '我们声称什么，不声称什么',
      'st.sub': '兼容性结论分三层：26.1 源码对照、C++ 回归测试、真实 26.1 服务端差分。第三层尚未全量完成之前，TuffMC 不声称与原版等价。',
      'st.l1': '源码对照', 'st.l1d': '以只读 26.1 Java 源码为行为依据，包括原版漏洞',
      'st.l2': 'C++ 回归测试', 'st.l2d': '153 / 153 项 CTest，带实际行为断言',
      'st.l3': '真实服务端差分', 'st.l3d': '与 26.1 JVM 服务端全量在线差分与长期多人压测',
      'st.done': '已覆盖', 'st.open': '进行中',
      'st.haveT': '已闭环',
      'st.h1': '1,168 / 1,168 方块 · 29,873 个状态', 'st.h2': '49 / 49 方块实体，0 骨架',
      'st.h3': '89 种已建模生物 · 寻路与 AI · 自然刷怪', 'st.h4': '60 项 GameEvent + VibrationSystem · 幽匿系列',
      'st.h5': '加载票、异步 Anvil 持久化与 LightService', 'st.h6': '原生协议 775 服务端与 Brigadier 命令系统',
      'st.notT': '尚未声称',
      'st.n1': '与真实 26.1 JVM 服务端的全量在线差分', 'st.n2': '长期多人生存压测与生产部署',
      'st.n3': '原生插件 / 模组 API', 'st.n4': '少量 // TODO：客户端粒子音效细节、部分数据包扩展',
      'qs.kicker': '上手', 'qs.title': '快速开始',
      'qs.sub': 'TuffMC 不分发任何 Mojang 资产。三步：从你自备的官方 26.1 server.jar 提取资产、构建、运行。',
      'qs.s1': '提取原版资产', 'qs.s1d': '用 <code>scripts/extract_assets.py</code> 读取你自己的官方 26.1 <code>server.jar</code>，并校验固定哈希。',
      'qs.s2': '构建服务端', 'qs.s2d': 'CMake + Ninja 的 Release 构建，默认链接 jemalloc 并仅构建 tuff_server（不编译测试）。',
      'qs.s3': '启动 tuff_server', 'qs.s3d': '初始化配置并同意 EULA 后零参数启动，也可直接打开原版 26.1 世界目录，用 26.1 客户端直连。',
      'copy': '复制', 'copied': '已复制', 'copyFail': '复制失败，请手动选择',
      'bench.kicker': '性能基准', 'bench.title': '隔离子系统基准',
      'bench.sub': '六项实测数据，全部来自仓库内的基准程序，可在本地复现。',
      'footer.prealpha': 'Alpha · 暂不适合替代正式生存服', 'footer.repo': 'GitHub 仓库', 'footer.docs': '文档', 'footer.site': '网站源码',
      'footer.disclaimer': '非官方 Minecraft 服务端项目，与 Mojang AB 及 Microsoft 无关。Minecraft 是 Mojang Synergies AB 的商标。',
      'title.home': 'TuffMC — Minecraft Java Edition 26.1 · C++20 服务端',
      'title.progress': '完成进度 · TuffMC', 'title.benchmarks': '性能测试 · TuffMC'
    },
    en: {
      'nav.home': 'Home', 'nav.progress': 'Progress', 'nav.benchmarks': 'Benchmarks',
      'home.h1a': 'Vanilla rules.', 'home.h1b': 'Native speed.',
      'home.lede': 'TuffMC rebuilds the Minecraft Java Edition 26.1 server from scratch in C++20 — replicating vanilla update order and quirks case by case, without the JVM\'s GC pauses, object headers or JIT warm-up.',
      'home.ctaCompare': 'Compare with Fabric + Lithium', 'home.ctaTree': 'Progress tree', 'home.ctaBench': 'Benchmarks',
      'spec.target': 'Target', 'spec.lang': 'Language', 'spec.blocks': 'Vanilla blocks', 'spec.be': 'Skeleton block entities',
      'spec.mobs': 'Modeled mobs', 'spec.ge': 'Game events', 'spec.ctest': 'CTest suites', 'spec.stage': 'Alpha · source parity + C++ regression',
      'home.mFeatures': 'feature nodes complete', 'home.mBlocks': 'vanilla 26.1 blocks', 'home.mTests': 'regression suites passing', 'home.mWorldgen': 'parallel FULL-chunk generation',
      'cmp.kicker': 'Compare', 'cmp.title': 'Why Fabric + Lithium is our benchmark',
      'cmp.sub': 'Paper / Spigot gain part of their speed by relaxing vanilla redstone and update-order quirks. Fabric + Lithium refuses to: it is the gold standard for vanilla-faithful optimization on the JVM — and TuffMC\'s true peer. One difference remains: it runs on the JVM, TuffMC is native C++20.',
      'cmp.qRelaxed': 'Relaxes some vanilla behaviour', 'cmp.qFaithful': 'Preserves vanilla behaviour',
      'cmp.qTuff': 'Vanilla semantics · native execution', 'cmp.qPaper': 'Trades behaviour for speed (configurable)', 'cmp.qLithium': 'The reference · faithful JVM optimization',
      'cmp.peersTitle': 'Four servers, one table', 'cmp.leadsTitle': 'Where Fabric + Lithium leads today',
      'arch.kicker': 'Architecture', 'arch.title': 'From the wire to the disk',
      'arch.sub': 'The simulation core is strictly separated from networking: tuff_core includes no tuff/network headers; tuff_server and the debug client are independent, optional builds. Disconnects or backlog never stall the core update chain.',
      'arch.n1': 'vanilla client', 'arch.n2': 'protocol 775 layer', 'arch.n3': 'tick loop · tickets', 'arch.n4': 'parallel online gen', 'arch.n5': 'block / sky light', 'arch.n6': 'I/O-thread write-back',
      'arch.c1t': 'Zero-vtable data model', 'arch.c1d': 'Block / BlockEntity / Item avoid virtual tables; a compile-time NbtCodec<T> handles all encoding — no runtime reflection on hot paths.',
      'arch.c2t': 'Packed chunks, dense tags', 'arch.c2d': 'ChunkSection stores states at minimum bit width; WorldTagBundle unifies Block / Item / EntityType / Biome / Structure tags as dense bitsets with O(1) lookups.',
      'arch.c3t': 'Tickets & chunk lifecycle', 'arch.c3d': 'TicketSourceManager propagates 26.1 levels to decide residency and ticking; WorldChunkManager loads, unloads and writes back Anvil asynchronously.',
      'arch.c4t': 'Parallel world generation', 'arch.c4d': 'WorldGenScheduler runs 26.1 density functions, noise routing and surface rules across worker threads with SIMD noise kernels, installing FULL chunks into the World.',
      'arch.c5t': 'One light service per dimension', 'arch.c5d': 'LightService receives inputs over lock-free SPSC queues and reads live shared_ptr<const BaseChunk> handles directly — no geometry mirror — publishing protocol deltas asynchronously.',
      'arch.c6t': 'Native protocol 775', 'arch.c6d': 'Protocol data is pinned to the 26.1 vanilla export, never guessed; block changes merge at chunk-broadcast time while successful block events are sent immediately.',
      'arch.chan': 'Eight separately modeled update channels — never collapsed into a generic neighbour refresh.',
      'st.kicker': 'Boundaries', 'st.title': 'What we claim, and what we don\'t',
      'st.sub': 'Compatibility is judged on three levels: 26.1 source parity, C++ regression tests, and differential runs against a real 26.1 server. Until the third is complete, TuffMC does not claim vanilla equivalence.',
      'st.l1': 'Source parity', 'st.l1d': 'Behaviour follows the read-only 26.1 Java source, vanilla bugs included',
      'st.l2': 'C++ regression', 'st.l2d': '153 / 153 CTest suites with real behavioural assertions',
      'st.l3': 'Live differential', 'st.l3d': 'Full online diffing against the 26.1 JVM server and long-run multiplayer soak',
      'st.done': 'covered', 'st.open': 'in progress',
      'st.haveT': 'Closed out',
      'st.h1': '1,168 / 1,168 blocks · 29,873 states', 'st.h2': '49 / 49 block entities, 0 skeletons',
      'st.h3': '89 modeled mob types · pathfinding & AI · natural spawning', 'st.h4': '60 GameEvents + VibrationSystem · sculk family',
      'st.h5': 'Tickets, async Anvil persistence and LightService', 'st.h6': 'Native protocol 775 server and Brigadier commands',
      'st.notT': 'Not yet claimed',
      'st.n1': 'Full online differential against a real 26.1 JVM server', 'st.n2': 'Long-run multiplayer survival soak and production use',
      'st.n3': 'A native plugin / mod API', 'st.n4': 'A few // TODOs: client particle & sound details, some datapack extensions',
      'qs.kicker': 'Get started', 'qs.title': 'Quick start',
      'qs.sub': 'TuffMC ships no Mojang assets. Three steps: extract from your own official 26.1 server.jar, build, run.',
      'qs.s1': 'Extract vanilla assets', 'qs.s1d': '<code>scripts/extract_assets.py</code> reads your own official 26.1 <code>server.jar</code> and verifies pinned hashes.',
      'qs.s2': 'Build tuff_server', 'qs.s2d': 'Release build with CMake + Ninja, linked against jemalloc by default; builds only tuff_server without tests.',
      'qs.s3': 'Launch tuff_server', 'qs.s3d': 'Initialize config, accept the EULA, and launch with zero flags — or drop directly into a vanilla 26.1 world directory.',
      'copy': 'Copy', 'copied': 'Copied', 'copyFail': 'Copy failed — please select manually',
      'bench.kicker': 'Benchmarks', 'bench.title': 'Isolated subsystem benchmarks',
      'bench.sub': 'Six measured results, all produced by benchmark programs in the repository and reproducible locally.',
      'footer.prealpha': 'Alpha · not yet a production survival server', 'footer.repo': 'GitHub', 'footer.docs': 'Docs', 'footer.site': 'Website source',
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
  function L(o) { return o[lang] || o.zh; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // ---------------------------------------------------------------- Fabric + Lithium comparison
  // Architectural comparison only. No cross-server benchmark numbers are shown:
  // a same-hardware end-to-end run against Fabric + Lithium has not been done.
  function track(cls, n) { var s = ''; for (var i = 0; i < n; i++) s += '<i class="' + cls + '"></i>'; return s; }
  var DIAGRAMS = {
    layout: function () {
      var jvm = '';
      for (var i = 0; i < 5; i++) jvm += '<i class="h"></i><i></i><i class="p"></i>' + (i < 4 ? '<i class="gap"></i>' : '');
      return dg([
        ['JVM · Object[]', jvm],
        ['TuffMC · ChunkSection', track('a', 18)]
      ], { zh: '示意图 · 非实测：对象头（深灰）+ 引用跳转（虚线） vs 连续的最小位宽压位存储', en: 'Schematic, not measured: object headers (dark) + reference hops (dashed) vs contiguous minimum-bit-width packing' });
    },
    threads: function () {
      return dg([
        ['main · tick', track('a', 16)],
        ['WorldGen ×N', track('w', 5) + '<i class="gap"></i>' + track('w', 6) + '<i class="gap"></i>' + track('w', 4)],
        ['LightService', '<i class="gap"></i>' + track('s', 7) + '<i class="gap"></i><i class="gap"></i>' + track('s', 6)],
        ['Anvil I/O', '<i class="gap"></i><i class="gap"></i>' + track('', 3) + '<i class="gap"></i><i class="gap"></i><i class="gap"></i>' + track('', 4)]
      ], { zh: '示意图 · TuffMC 线程分工：主线程推进刻，生成 / 光照 / 存盘各自在独立线程推进', en: 'Schematic · TuffMC threading: the main thread ticks; generation, light and storage advance on their own threads' });
    },
    warmup: function () {
      return dg([
        ['JVM · JIT', '<span class="dg-track ramp" style="display:contents">' + track('a', 12) + '</span>'],
        ['TuffMC · AOT', track('a', 12)]
      ], { zh: '示意图 · 非实测：JIT 预热期（渐变）vs 提前编译的原生代码', en: 'Schematic, not measured: JIT warm-up (fading in) vs ahead-of-time compiled native code' });
    }
  };
  function dg(rows, cap) {
    return '<div class="dg" aria-hidden="true">' + rows.map(function (r) {
      var ramp = r[1].indexOf('ramp') >= 0;
      var inner = ramp ? r[1].replace(/^<span[^>]*>|<\/span>$/g, '') : r[1];
      return '<div class="dg-row"><span class="dg-label">' + esc(r[0]) + '</span><div class="dg-track' + (ramp ? ' ramp' : '') + '">' + inner + '</div></div>';
    }).join('') + '<div class="dg-cap">' + esc(L(cap)) + '</div></div>';
  }

  var CMP = [
    {
      zh: {
        t: '内存回收', s: 'GC 与尾延迟',
        lede: '红石机器与实体密集场景最怕的不是平均刻耗时，而是偶发的长刻。尾延迟取决于内存如何被回收。',
        jvm: '对象分配在 Java 堆上，由 G1 / ZGC 等收集器回收。Lithium 大幅减少了热路径分配，但回收停顿、写屏障与堆调优仍由 JVM 决定。',
        tuff: '没有垃圾回收器。值类型与 unique_ptr / shared_ptr 显式归属，分配器经 allocator.hpp 统一切换，默认 jemalloc；释放发生在确定的位置，不存在 stop-the-world 停顿。',
        v: '释放时机由代码决定，刻耗时的尾部不受收集器调度影响。'
      },
      en: {
        t: 'Memory reclamation', s: 'GC and tail latency',
        lede: 'Heavy redstone and entity-dense worlds don\'t suffer from the average tick — they suffer from the occasional long one. Tail latency depends on how memory is reclaimed.',
        jvm: 'Objects live on the Java heap and are reclaimed by collectors such as G1 or ZGC. Lithium removes a lot of hot-path allocation, but pauses, write barriers and heap tuning remain the JVM\'s call.',
        tuff: 'There is no garbage collector. Value types and unique_ptr / shared_ptr give explicit ownership; the allocator is switched in one place (allocator.hpp) and defaults to jemalloc. Memory is freed at deterministic points — no stop-the-world pauses.',
        v: 'Release points are decided by code, so the tick-time tail is never shaped by a collector\'s schedule.'
      },
      jt: ['G1 / ZGC', 'write barriers', '-Xmx'], tt: ['jemalloc', 'value types', 'unique_ptr / shared_ptr']
    },
    {
      zh: {
        t: '数据布局', s: '对象头、虚分派与缓存',
        lede: '服务端的大部分时间花在遍历方块、状态与标签上——这首先是内存带宽问题，其次才是算法问题。',
        jvm: 'Java 对象各带 12–16 字节对象头，引用即一次指针跳转；方块行为经虚方法分派，依赖 JIT 内联单态调用点。Lithium 用缓存与查表削减了大量开销，但对象模型本身不变。',
        tuff: '零虚表 Block / BlockEntity / Item；ChunkSection 以最小位宽压位存储；WorldTagBundle 用稠密位集统一五类标签，O(1) 查询，常驻约 37–40 KB；编译期 NbtCodec<T> 取代运行时反射。',
        v: '同样的数据占用更少的缓存行，热循环里更少的分支与跳转。'
      },
      en: {
        t: 'Data layout', s: 'Headers, dispatch and cache',
        lede: 'Most server time is spent walking blocks, states and tags — a memory-bandwidth problem first, an algorithmic one second.',
        jvm: 'Every Java object carries a 12–16 byte header and every reference is a pointer hop; block behaviour goes through virtual dispatch and relies on the JIT inlining monomorphic call sites. Lithium cuts much of the cost with caches and lookup tables, but the object model stays.',
        tuff: 'Zero-vtable Block / BlockEntity / Item; ChunkSection packed at minimum bit width; WorldTagBundle unifies five tag registries as dense bitsets with O(1) lookups in roughly 37–40 KB; a compile-time NbtCodec<T> replaces runtime reflection.',
        v: 'The same data spans fewer cache lines, with fewer branches and hops in hot loops.'
      },
      jt: ['object headers', 'virtual dispatch', 'JIT inlining'], tt: ['zero-vtable', 'packed ChunkSection', 'WorldTagBundle', 'NbtCodec<T>'],
      dg: 'layout'
    },
    {
      zh: {
        t: '并行管线', s: '世界生成、光照与 I/O',
        lede: '生成、光照与存盘彼此独立，却常常与主刻争抢同一条线程。',
        jvm: '原版以服务器主线程为中心；Lithium 专注于在不改变行为的前提下优化游戏逻辑热路径。更激进的并行生成与光照通常由 C2ME、ScalableLux 等额外模组提供。',
        tuff: 'WorldGenScheduler 以多个 worker 并行在线生成，噪声与地形内核使用 SIMD；每维度唯一的 LightService 经无锁 SPSC 队列接收输入，直接读取实时区块句柄而非几何镜像；WorldChunkManager 的专用 I/O 线程异步写回 Anvil。',
        v: '1,024 个 FULL 区块：纯生成 787.6 chunks/s，含异步光照 407.3 chunks/s（离线基准）。'
      },
      en: {
        t: 'Parallel pipelines', s: 'Generation, light and I/O',
        lede: 'Generation, lighting and storage are independent of each other, yet they often compete with the tick for the same thread.',
        jvm: 'Vanilla is centred on the server thread; Lithium focuses on game-logic hot paths without changing behaviour. More aggressive parallel generation and lighting usually come from extra mods such as C2ME or ScalableLux.',
        tuff: 'WorldGenScheduler generates online across worker threads with SIMD noise and terrain kernels; one LightService per dimension takes inputs over lock-free SPSC queues and reads live chunk handles instead of a geometry mirror; WorldChunkManager writes Anvil back on a dedicated I/O thread.',
        v: '1,024 FULL chunks: 787.6 chunks/s raw, 407.3 chunks/s with async light (offline benchmark).'
      },
      jt: ['server thread', 'C2ME / ScalableLux (mods)'], tt: ['WorldGenScheduler', 'SIMD', 'lock-free SPSC', 'async Anvil I/O'],
      dg: 'threads'
    },
    {
      zh: {
        t: '启动与占用', s: 'JIT 预热与堆',
        lede: '每一次重启、扩容与测试循环，都在为启动时间买单。',
        jvm: '需要启动 JVM、加载类并经历 JIT 预热，峰值性能在运行一段时间后才达到；堆上限需要预先配置。',
        tuff: '单一原生二进制，提前编译（AOT），启动即以编译后的代码运行，没有 JIT 预热阶段；内存随实际驻留的区块增长，不需要预留堆。',
        v: '冷启动即稳态——对短生命周期的测试与差分运行尤其友好。'
      },
      en: {
        t: 'Startup & footprint', s: 'JIT warm-up and heap',
        lede: 'Every restart, scale-out and test loop pays for startup time.',
        jvm: 'The JVM has to boot, load classes and go through JIT warm-up; peak performance arrives after a while. The heap ceiling must be sized up front.',
        tuff: 'A single native binary, compiled ahead of time: it runs compiled code from the first tick with no warm-up phase, and memory grows with the chunks actually resident — no heap to reserve.',
        v: 'Cold start is steady state — especially useful for short-lived test and differential runs.'
      },
      jt: ['class loading', 'JIT warm-up', 'heap sizing'], tt: ['native binary', 'AOT', 'no warm-up'],
      dg: 'warmup'
    },
    {
      zh: {
        t: '同一部法律', s: '与原版行为一致',
        lede: '速度从来不是用规则换来的：两者都把“与原版一致”放在优化之前。',
        jvm: 'Lithium 的明确目标是不改变原版行为：优化必须产生与原版相同的结果，红石与更新顺序的怪癖得以保留。',
        tuff: '以只读 26.1 Java 源码为依据：shape update、neighborChanged、方块 / 流体计划刻、BlockEvent、GameEvent 与方块实体刻分别建模，保留活塞与更新顺序怪癖，连原版漏洞也照样复刻。',
        v: '这正是 TuffMC 对标 Fabric + Lithium，而不是 Paper 的原因。'
      },
      en: {
        t: 'The same law', s: 'Vanilla-identical behaviour',
        lede: 'Speed is never bought with rules: both put "behave exactly like vanilla" before any optimization.',
        jvm: 'Lithium\'s stated goal is to leave vanilla behaviour unchanged: optimizations must produce vanilla\'s results, keeping redstone and update-order quirks intact.',
        tuff: 'Built against the read-only 26.1 Java source: shape updates, neighborChanged, scheduled block / fluid ticks, BlockEvent, GameEvent and block-entity ticks are modeled separately, piston and update-order quirks preserved — vanilla bugs included.',
        v: 'This is exactly why TuffMC measures itself against Fabric + Lithium rather than Paper.'
      },
      jt: ['vanilla parity', 'quirks preserved'], tt: ['8 update channels', 'piston quirks', '26.1 source']
    }
  ];

  var PEERS = {
    head: ['Vanilla', 'Paper / Spigot', 'Fabric + Lithium', 'TuffMC'],
    rows: [
      { zh: '运行时', en: 'Runtime', c: [['JVM'], ['JVM'], ['JVM'], ['原生 C++20', 'Native C++20']] },
      { zh: '内存管理', en: 'Memory', c: [['GC'], ['GC'], ['GC'], ['jemalloc · 显式归属', 'jemalloc · explicit ownership']] },
      { zh: '原版行为', en: 'Vanilla behaviour', c: [['基准', 'Reference'], ['部分调整（可配置）', 'Partly adjusted (configurable)'], ['保持一致', 'Preserved'], ['保持一致（源码对照 + CTest）', 'Preserved (source parity + CTest)']] },
      { zh: '扩展', en: 'Extensibility', c: [['数据包', 'Datapacks'], ['Bukkit / Paper 插件', 'Bukkit / Paper plugins'], ['Fabric 模组', 'Fabric mods'], ['尚无插件 API', 'No plugin API yet']] },
      { zh: '成熟度', en: 'Maturity', c: [['官方', 'Official'], ['生产级', 'Production'], ['生产级', 'Production'], ['Alpha']] }
    ]
  };

  var LEADS = [
    { zh: ['成熟的模组生态', 'Fabric API 与大量现成模组；TuffMC 目前没有原生插件 / 模组 API。'],
      en: ['A mature mod ecosystem', 'Fabric API and a large catalogue of existing mods; TuffMC has no native plugin / mod API yet.'] },
    { zh: ['久经考验的完整性', '多年线上生存与多人运营验证；TuffMC 处于 Alpha，尚未完成与 26.1 JVM 服务端的全量在线差分与长期压测。'],
      en: ['Battle-tested completeness', 'Years of real survival and multiplayer operation; TuffMC is Alpha and has not finished full online diffing against the 26.1 JVM server or long-run soak tests.'] },
    { zh: ['天然的行为基线', 'Lithium 修改的就是原版代码；TuffMC 的一致性来自逐项源码对照与 153 项回归测试，需要持续证明。'],
      en: ['A built-in behavioural baseline', 'Lithium patches the vanilla code itself; TuffMC\'s parity comes from case-by-case source comparison and 153 regression suites, and has to keep being proven.'] },
    { zh: ['尚无同机对比数据', '我们还没有在同一硬件上与 Fabric + Lithium 做端到端基准，因此这里只做架构对照，不给出对比数字。'],
      en: ['No same-hardware numbers yet', 'We have not yet run an end-to-end benchmark against Fabric + Lithium on identical hardware, so this section compares architecture only and shows no head-to-head figures.'] }
  ];

  var cmpIdx = 0;
  function renderCompare(animate) {
    var tabs = document.getElementById('cmp-tabs');
    var panel = document.getElementById('cmp-panel');
    if (!tabs || !panel) return;
    tabs.innerHTML = CMP.map(function (d, i) {
      var x = L(d);
      return '<button type="button" class="ex-tab" role="tab" id="cmp-tab-' + i + '" aria-controls="cmp-panel" data-i="' + i + '" aria-selected="' + (i === cmpIdx) + '" tabindex="' + (i === cmpIdx ? 0 : -1) + '">' +
        '<span class="n">0' + (i + 1) + '</span><span><b>' + esc(x.t) + '</b><small>' + esc(x.s) + '</small></span></button>';
    }).join('');
    var d = CMP[cmpIdx], x = L(d);
    var tags = function (a) { return '<ul class="ex-tags">' + a.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>'; };
    panel.setAttribute('aria-labelledby', 'cmp-tab-' + cmpIdx);
    panel.innerHTML = '<h3>' + esc(x.t) + '</h3><p class="ex-lede">' + esc(x.lede) + '</p>' +
      '<div class="ex-vs">' +
        '<div class="ex-side"><span class="mono-k">Fabric + Lithium · JVM</span><p>' + esc(x.jvm) + '</p>' + tags(d.jt) + '</div>' +
        '<div class="ex-side is-tuff"><span class="mono-k">TuffMC · C++20</span><p>' + esc(x.tuff) + '</p>' + tags(d.tt) + '</div>' +
      '</div>' +
      (d.dg ? DIAGRAMS[d.dg]() : '') +
      '<p class="ex-verdict">' + esc(x.v) + '</p>';
    if (animate) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }

    var peers = document.getElementById('peers');
    if (peers) {
      var h = '<table><thead><tr><th></th>' + PEERS.head.map(function (n, i) {
        return '<th' + (i === 3 ? ' class="is-tuff"' : '') + '>' + esc(n) + '</th>';
      }).join('') + '</tr></thead><tbody>';
      PEERS.rows.forEach(function (r) {
        h += '<tr><td>' + esc(L(r)) + '</td>' + r.c.map(function (c, i) {
          return '<td' + (i === 3 ? ' class="is-tuff"' : '') + '>' + esc(lang === 'en' && c[1] ? c[1] : c[0]) + '</td>';
        }).join('') + '</tr>';
      });
      peers.innerHTML = h + '</tbody></table>';
    }
    var leads = document.getElementById('leads');
    if (leads) leads.innerHTML = LEADS.map(function (l) { var y = L(l); return '<li><b>' + esc(y[0]) + '</b><span>' + esc(y[1]) + '</span></li>'; }).join('');
  }
  function selectCmp(i, focus) {
    cmpIdx = (i + CMP.length) % CMP.length;
    renderCompare(true);
    if (focus) { var b = document.getElementById('cmp-tab-' + cmpIdx); if (b) b.focus(); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.ex-tab');
    if (b) selectCmp(+b.getAttribute('data-i'));
  });
  document.addEventListener('keydown', function (e) {
    if (!e.target.closest || !e.target.closest('#cmp-tabs')) return;
    var k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); selectCmp(cmpIdx + 1, true); }
    else if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); selectCmp(cmpIdx - 1, true); }
    else if (k === 'Home') { e.preventDefault(); selectCmp(0, true); }
    else if (k === 'End') { e.preventDefault(); selectCmp(CMP.length - 1, true); }
  });

  // ---------------------------------------------------------------- apply i18n
  function applyI18n() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    document.querySelectorAll('.lang [data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderCompare(false);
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
    onScroll();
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

  // In-page anchors on the home view (do not change the route hash).
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-scroll]');
    if (!a) return;
    var el = document.getElementById(a.getAttribute('data-scroll'));
    if (!el) return;
    e.preventDefault();
    if (currentRoute !== 'home') { location.hash = '#home'; }
    requestAnimationFrame(function () { el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' }); });
  });

  // ---------------------------------------------------------------- home metrics
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function fmtNum(v, dec) { return dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US'); }

  // Animate a number from 0 to its final value; the final value is always what remains in the DOM.
  function countUp(el, to) {
    var str = String(to);
    var dec = str.indexOf('.') >= 0 ? str.split('.')[1].length : 0;
    var target = parseFloat(str);
    if (!el || isNaN(target)) return;
    var fin = fmtNum(target, dec);
    if (REDUCED || !window.requestAnimationFrame) { el.textContent = fin; return; }
    var t0 = 0, dur = 1100;
    var step = function (now) {
      if (!t0) t0 = now;
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 4);
      el.textContent = p >= 1 ? fin : fmtNum(target * e, dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    // Never leave an intermediate value behind if rAF is throttled (background tab, headless capture).
    setTimeout(function () { t0 = -1e9; el.textContent = fin; }, dur + 250);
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

  function initReveal() {
    var els = document.querySelectorAll('[data-reveal]');
    if (REDUCED || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('reveal-ready');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    els.forEach(function (el) { io.observe(el); });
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
    var b = e.target.closest && e.target.closest('.copy[data-copy]');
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
      wgKicker: '主世界并发生成 + 异步光照', wgRaw: '纯生成吞吐', wgLit: '含异步双光层',
      wgDesc: '32 × 32 = 1,024 个 FULL 区块：多 worker 并行在线生成，生成期投递光照输入，主线程提交给该维度唯一的 LightService，最后安装进 World。相对 worldgen-opt 之前的基线提速 4.13×。',
      wgStats: [['1.30 s', '纯生成总耗时'], ['1.27 ms', '单区块均摊'], ['2.51 s', '含光照总耗时'], ['26.4 ms', '安装进 World'], ['1,024 / 1,024', '光照校验通过'], ['0 / 6,144', '安装偏差']],
      repro: '复现命令', budgetTitle: '耗时 vs 50 ms 刻预算',
      budgetSub: '20 TPS 下每刻预算为 50 ms。横轴为对数刻度，竖线标记 p95。',
      median: '中位 / 均值', p95: 'p95', ofBudget: '预算占比', matrix: '完整基准矩阵',
      thBench: '基准', thWork: '负载', thRes: '结果', thEnv: '环境',
      grid: '32 × 32 区块', noteTitle: '如何理解这些数字',
      note: '以上均为单一子系统的隔离基准，用于衡量各模块自身的开销；它们不代表完整多人服务器负载下的整体性能，也不构成与原版服务端等价的结论。标注 WSL2 与 Windows MSVC 的数据分别在对应环境下测得。',
      peerTitle: '关于与 JVM 服务端的对比',
      peerNote: '本页没有与原版、Paper 或 Fabric + Lithium 的同机对比数字——这样的端到端测试尚未进行。架构层面的对照见主页“对照”一节。'
    },
    en: {
      wgKicker: 'Concurrent overworld generation + async light', wgRaw: 'raw generation', wgLit: 'with async sky + block light',
      wgDesc: '32 × 32 = 1,024 FULL chunks: parallel online generation across workers, light inputs posted during generation and committed on the main thread to the dimension\'s single LightService, then installed into the World. 4.13× faster than the pre-worldgen-opt baseline.',
      wgStats: [['1.30 s', 'raw generation total'], ['1.27 ms', 'per chunk'], ['2.51 s', 'total with light'], ['26.4 ms', 'world install'], ['1,024 / 1,024', 'light verified'], ['0 / 6,144', 'install mismatches']],
      repro: 'Reproduce', budgetTitle: 'Cost vs the 50 ms tick budget',
      budgetSub: 'At 20 TPS each tick has a 50 ms budget. Log-scale axis; the tick mark shows p95.',
      median: 'median / mean', p95: 'p95', ofBudget: 'of budget', matrix: 'Full benchmark matrix',
      thBench: 'Benchmark', thWork: 'Workload', thRes: 'Result', thEnv: 'Environment',
      grid: '32 × 32 chunks', noteTitle: 'Reading these numbers',
      note: 'These are isolated subsystem benchmarks that measure each module on its own. They do not represent whole-server performance under a full multiplayer load, and they are not a claim of parity with the vanilla server. Results tagged WSL2 and Windows MSVC were measured in those respective environments.',
      peerTitle: 'On comparisons with JVM servers',
      peerNote: 'This page shows no same-hardware figures against vanilla, Paper or Fabric + Lithium — that end-to-end run has not been done yet. See the Compare section on the home page for the architectural comparison.'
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
    var B = BT[lang];
    var h = '';

    h += '<article class="wg card">' +
      '<div class="wg-main">' +
        '<div class="wg-kicker"><span class="wg-pulse"></span>' + esc(B.wgKicker) + '</div>' +
        '<code class="bin">' + BENCH.worldgen.bin + '</code>' +
        '<div class="wg-nums">' +
          '<div class="wg-num"><div><b>787.6</b><span>chunks/s</span></div><em>' + esc(B.wgRaw) + '</em></div>' +
          '<div class="wg-num lit"><div><b>407.3</b><span>lit chunks/s</span></div><em>' + esc(B.wgLit) + '</em></div>' +
        '</div>' +
        '<p class="wg-desc">' + esc(B.wgDesc) + '</p>' +
      '</div>' +
      '<div class="wg-side">' +
        '<div class="wg-grid-wrap"><canvas class="wg-grid" width="256" height="256" aria-hidden="true"></canvas><span>' + esc(B.grid) + '</span></div>' +
        '<dl class="wg-stats">' + B.wgStats.map(function (s) { return '<div><dt>' + esc(s[1]) + '</dt><dd>' + esc(s[0]) + '</dd></div>'; }).join('') + '</dl>' +
      '</div>' +
      '<div class="wg-repro code">' +
        '<div class="code-bar"><span class="code-lang">' + esc(B.repro) + '</span><button type="button" class="copy" data-copy="' + esc(BENCH.worldgen.repro) + '">' + COPY_ICON + '<span>' + esc(t('copy')) + '</span></button></div>' +
        '<pre><code><span class="c-cmd">./build/worldgen_throughput_benchmark</span> <span class="c-path">assets/worldgen26_1</span> <span class="c-flag">--size</span> 32 <span class="c-flag">--repeat</span> 1 <span class="c-flag">--light</span> <span class="c-flag">--install</span></code></pre>' +
      '</div>' +
    '</article>';

    var ticks = [0.01, 0.1, 1, 10, 50];
    h += '<article class="budget card">' +
      '<header class="card-head"><div><h2>' + esc(B.budgetTitle) + '</h2><p>' + esc(B.budgetSub) + '</p></div>' +
        '<div class="budget-legend"><span><i class="lg-bar"></i>' + esc(B.median) + '</span><span><i class="lg-tick"></i>' + esc(B.p95) + '</span><span><i class="lg-budget"></i>50 ms</span></div></header>' +
      '<div class="budget-rows">';
    BENCH.rows.forEach(function (r, i) {
      h += '<div class="brow" style="--i:' + i + '">' +
        '<div class="brow-label"><b>' + esc(r[lang]) + '</b><code>' + esc(r.bin) + '</code></div>' +
        '<div class="brow-track">' +
          [0.1, 1, 10].map(function (g) { return '<i class="brow-grid" style="left:' + logPos(g).toFixed(2) + '%"></i>'; }).join('') +
          '<div class="brow-fill" style="--w:' + logPos(r.value).toFixed(2) + '%"></div>' +
          (r.p95 ? '<div class="brow-p95" style="left:' + logPos(r.p95).toFixed(2) + '%" title="p95 ' + r.p95 + ' ms"></div>' : '') +
        '</div>' +
        '<div class="brow-val"><b>' + esc(r.display || (r.value + ' ms')) + '</b><span>' + esc(lang === 'en' ? r.metricEn : r.metricZh) + ' · ' + fmtPct(r.value) + ' ' + esc(B.ofBudget) + '</span></div>' +
      '</div>';
    });
    h += '</div><div class="budget-axis"><div class="axis-spacer"></div><div class="axis-track">' +
      ticks.map(function (v) {
        return '<span style="left:' + logPos(v).toFixed(2) + '%"' + (v === BUDGET ? ' class="budget-mark"' : '') + '>' + v + ' ms</span>';
      }).join('') +
      '</div><div class="axis-spacer2"></div></div></article>';

    var rows = [{
      zh: '主世界并发生成 + 异步光照', en: 'Overworld generation + async light', bin: BENCH.worldgen.bin, env: 'Release + jemalloc',
      workZh: '32 × 32 = 1,024 个 FULL 区块', workEn: '32 × 32 = 1,024 FULL chunks',
      resZh: ['<b>787.6 chunks/s</b>', '407.3 lit chunks/s', '1.27 ms/chunk', '光照校验 1,024 / 1,024'],
      resEn: ['<b>787.6 chunks/s</b>', '407.3 lit chunks/s', '1.27 ms/chunk', 'light verified 1,024 / 1,024']
    }].concat(BENCH.rows);
    h += '<article class="matrix card"><header class="card-head"><div><h2>' + esc(B.matrix) + '</h2></div></header>' +
      '<div class="table-wrap"><table><thead><tr><th>' + esc(B.thBench) + '</th><th>' + esc(B.thWork) + '</th><th>' + esc(B.thRes) + '</th><th>' + esc(B.thEnv) + '</th></tr></thead><tbody>';
    rows.forEach(function (r) {
      var res = lang === 'en' ? r.resEn : r.resZh;
      h += '<tr><td><b>' + esc(r[lang]) + '</b><code>' + esc(r.bin) + '</code></td>' +
        '<td>' + esc(lang === 'en' ? r.workEn : r.workZh) + '</td>' +
        '<td><ul>' + res.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></td>' +
        '<td><span class="env">' + esc(r.env) + '</span></td></tr>';
    });
    h += '</tbody></table></div></article>';

    var icon = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M10 9v4.5M10 6.2v.1"/></svg>';
    h += '<aside class="note">' + icon + '<div><b>' + esc(B.noteTitle) + '</b><p>' + esc(B.note) + '</p></div></aside>';
    h += '<aside class="note is-warn">' + icon + '<div><b>' + esc(B.peerTitle) + '</b><p>' + esc(B.peerNote) + '</p></div></aside>';

    host.innerHTML = h;
    drawChunkGrid(host.querySelector('.wg-grid'));
  }

  // Decorative 32×32 chunk mosaic for the 1,024-chunk run (deterministic).
  var gridAnim = 0;
  function drawChunkGrid(cv) {
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var N = 32, S = cv.width / N;
    var seed = 1337;
    var rnd = function () { seed = (seed * 1103515345 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    var cells = [];
    for (var y = 0; y < N; y++) {
      for (var x = 0; x < N; x++) {
        var dx = x - 15.5, dy = y - 15.5;
        var dist = Math.sqrt(dx * dx + dy * dy) / 22;
        var r = rnd();
        var lum = 0.18 + (1 - dist) * 0.42 + r * 0.14;
        var fill = r > 0.82
          ? 'rgba(8,145,178,' + (0.45 + lum * 0.45).toFixed(3) + ')'
          : 'rgba(' + Math.round(148 - lum * 60) + ',' + Math.round(163 - lum * 55) + ',' + Math.round(184 - lum * 50) + ',' + (0.18 + lum * 0.45).toFixed(3) + ')';
        cells.push({ x: x, y: y, fill: fill, order: dist * 22 + r * 3.2 });
      }
    }
    cells.sort(function (a, b) { return a.order - b.order; });
    var paint = function (c, flash) {
      ctx.clearRect(c.x * S, c.y * S, S, S);
      ctx.fillStyle = flash ? 'rgba(6,182,212,0.95)' : c.fill;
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

  var navProg = document.querySelector('.nav-progress');
  function onScroll() {
    document.body.classList.toggle('scrolled', window.scrollY > 4);
    if (navProg) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      navProg.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4) + ')';
    }
  }
  window.addEventListener('hashchange', function () { show(routeFromHash()); });
  window.addEventListener('resize', moveIndicator);
  window.addEventListener('scroll', onScroll, { passive: true });

  renderMetrics();
  currentRoute = routeFromHash();
  applyI18n();
  show(currentRoute, true);
  initReveal();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
})();
