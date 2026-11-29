const I18N = {
  zh: {
    "nav.tracker": "实现进度",
    "nav.benchmarks": "性能基准",
    "nav.roadmap": "目标与路线",
    "nav.architecture": "架构设计",
    "nav.quickstart": "快速开始",
    "hero.pill": "Pre-Alpha · 积极开发中 · 对齐 Minecraft Java Edition 26.1（协议 775）",
    "hero.title": "用 C++20 打造的原版对齐高性能 Minecraft 服务端",
    "hero.desc": "从零编写、以只读 26.1 Java 源码为行为依据，坚持零虚表热路径数据布局、严格分阶段刻顺序、异步光照与多线程世界生成——在不牺牲原版红石与机制语义的前提下榨干现代硬件性能。",
    "hero.ctaStart": "快速构建与运行",
    "hero.ctaTracker": "查看功能追踪表",
    "hero.ctaRepo": "源码仓库 →",
    "hero.mTests": "CTest 回归通过",
    "hero.mWorldgen": "区块/秒（主世界生成）",
    "hero.mBlocks": "方块 / 状态注册",
    "hero.mRt": "9,000 区块随机刻中位",
    "banner.title": "透明验证边界",
    "banner.body": "TuffMC 当前仍处于 Pre-Alpha 阶段，暂不适合替代正式生存服。本页所有结论均严格区分「26.1 源码对照」「C++ CTest 回归」与「真实 26.1 JVM 服务端差分」；未运行真服逐刻差分的系统不声称原版完全等价。",
    "tracker.heading": "功能实现追踪",
    "tracker.sub": "清晰列出每个子系统已实现的能力、明确的未实现项（TODO）以及当前验证等级。",
    "tracker.fAll": "全部",
    "tracker.fDone": "核心已落地",
    "tracker.fPartial": "部分实现",
    "tracker.fTodo": "规划 / 未开始",
    "tracker.search": "搜索模块、功能或 TODO...",
    "bench.heading": "实测性能基准",
    "bench.sub": "全部为仓库内置基准程序的实机复现数据（13th Gen Intel Core i9-13980HX · Release + jemalloc）。以下为各独立子系统基准，不代表完整多人生存服综合负载。",
    "bench.tickTitle": "关键子系统每刻中位耗时 vs 50 ms（20 TPS 预算）",
    "bench.wgTitle": "主世界并发生成 + 异步光照",
    "bench.wgSub": "含完整异步方块光/天空光发布：<strong>179.2 lit chunks/s</strong>（5.71 s 完成全部 1,024 区块）",
    "bench.wgGen": "纯生成墙钟",
    "bench.wgLight": "光照校验",
    "bench.wgInstall": "安装进 World",
    "bench.wgRss": "峰值 RSS",
    "bench.tableTitle": "完整基准明细与复现口径",
    "bench.colSuite": "基准项",
    "bench.colWorkload": "工作负载",
    "bench.colMetric": "核心指标",
    "bench.colEnv": "环境与复现目标",
    "roadmap.heading": "项目目标与阶段进度",
    "roadmap.sub": "TuffMC 的长期目标是成为完整、可对照验证的 C++20 版 Minecraft 26.1 服务端。",
    "arch.heading": "核心架构原则",
    "arch.sub": "既要逐刻复刻原版 26.1 语义（包括更新顺序与边界特性），又要保持现代 C++20 的缓存友好与并发扩展能力。",
    "qs.heading": "快速开始",
    "qs.sub": "TuffMC 不在仓库中分发 Mojang 原版资产；三步即可从你自备的官方 26.1 server.jar 提取资产、编译并运行。",
    "qs.s1Title": "提取官方 26.1 资产",
    "qs.s1Desc": "需 Python 3.10+ 与 JDK 25+（自动解包官方 26.1 server.jar 并校验 SHA-1/SHA-256）。",
    "qs.s2Title": "构建并运行 102 项 CTest",
    "qs.s2Desc": "推荐 Linux / WSL2 + Ninja + jemalloc（亦支持 Windows MSVC 静态 jemalloc）。",
    "qs.s3Title": "启动协议 775 服务端",
    "qs.s3Desc": "启用加载票驱动的异步 Anvil 读写与在线世界生成，使用官方 26.1 客户端直连本地端口。",
    "footer.disclaimer": "非官方 Minecraft 服务端项目，与 Mojang AB / Microsoft 无关。Minecraft 为 Mojang Synergies AB 的商标。",
    "footer.arch": "架构文档",
    "footer.compat": "兼容性边界",
    "footer.plan": "路线图",
    "label.impl": "已实现",
    "label.gap": "未实现 / TODO",
    "status.done": "核心已落地",
    "status.partial": "部分实现",
    "status.todo": "规划中",
    "budget.note": "柱长按 50 ms（20 TPS 预算上限）归一化显示；微秒级子系统以最小可见宽度展示。"
  },
  en: {
    "nav.tracker": "Tracker",
    "nav.benchmarks": "Benchmarks",
    "nav.roadmap": "Roadmap",
    "nav.architecture": "Architecture",
    "nav.quickstart": "Quick Start",
    "hero.pill": "Pre-Alpha · Active Development · Targeting Minecraft Java Edition 26.1 (Protocol 775)",
    "hero.title": "A High-Performance Minecraft 26.1 Server in C++20",
    "hero.desc": "Built from scratch against read-only 26.1 Java source semantics. Zero-vtable hot paths, strict ServerLevel.tick stage ordering, async lighting, and parallel world generation—pushing modern hardware without compromising vanilla behavior.",
    "hero.ctaStart": "Quick Start",
    "hero.ctaTracker": "Implementation Tracker",
    "hero.ctaRepo": "GitHub Repo →",
    "hero.mTests": "CTest Suites Passing",
    "hero.mWorldgen": "chunks/s (Overworld)",
    "hero.mBlocks": "Blocks / BlockStates",
    "hero.mRt": "9,000-Chunk RandomTick",
    "banner.title": "Honest Verification Boundaries",
    "banner.body": "TuffMC is pre-alpha and not yet a production server replacement. Every claim distinguishes 26.1 Java source parity, 102 C++ CTest suites, and live 26.1 JVM differential tests; subsystems without live differential runs are never claimed vanilla-equivalent.",
    "tracker.heading": "Implementation Tracker",
    "tracker.sub": "Clear breakdown of what works today, explicit unimplemented TODOs, and verification tiers for every core subsystem.",
    "tracker.fAll": "All",
    "tracker.fDone": "Core Complete",
    "tracker.fPartial": "In Progress",
    "tracker.fTodo": "Planned / TODO",
    "tracker.search": "Search modules, features, or TODOs...",
    "bench.heading": "Measured Benchmarks",
    "bench.sub": "Reproducible runs from built-in benchmark targets (13th Gen Intel Core i9-13980HX · Release + jemalloc). Subsystem benchmarks do not represent full live-multiplayer workloads.",
    "bench.tickTitle": "Median Tick Latency vs 50 ms (20 TPS Budget)",
    "bench.wgTitle": "Parallel Overworld Gen + Async Light",
    "bench.wgSub": "Including full async BlockLight + SkyLight publication: <strong>179.2 lit chunks/s</strong> (5.71 s for 1,024 FULL chunks)",
    "bench.wgGen": "Gen Wall Time",
    "bench.wgLight": "Light Verify",
    "bench.wgInstall": "World Install",
    "bench.wgRss": "Peak RSS",
    "bench.tableTitle": "Full Benchmark Matrix & Targets",
    "bench.colSuite": "Benchmark",
    "bench.colWorkload": "Workload",
    "bench.colMetric": "Measured Result",
    "bench.colEnv": "Environment & Binary",
    "roadmap.heading": "Project Goals & Progress",
    "roadmap.sub": "TuffMC's long-term goal is a complete, verifiable C++20 implementation of Minecraft Java Edition 26.1.",
    "arch.heading": "Architecture Principles",
    "arch.sub": "Faithful 26.1 tick-by-tick semantics paired with cache-friendly C++20 data layouts and isolated background services.",
    "qs.heading": "Quick Start",
    "qs.sub": "TuffMC does not redistribute Mojang assets. Extract from your own official 26.1 server.jar, build, and run in three steps.",
    "qs.s1Title": "Extract Vanilla 26.1 Assets",
    "qs.s1Desc": "Requires Python 3.10+ and JDK 25+ (unpacks official 26.1 server.jar and verifies SHA-1/SHA-256).",
    "qs.s2Title": "Build & Run 102 CTests",
    "qs.s2Desc": "Recommended on Linux / WSL2 with Ninja + jemalloc (Windows MSVC + static jemalloc also supported).",
    "qs.s3Title": "Launch Protocol 775 Server",
    "qs.s3Desc": "Ticket-driven async Anvil persistence + online worldgen; connect locally with an unmodified 26.1 client.",
    "footer.disclaimer": "Unofficial Minecraft server project; not affiliated with Mojang AB or Microsoft. Minecraft is a trademark of Mojang Synergies AB.",
    "footer.arch": "Architecture",
    "footer.compat": "Compatibility",
    "footer.plan": "Roadmap",
    "label.impl": "Implemented",
    "label.gap": "Missing / TODO",
    "status.done": "Core Complete",
    "status.partial": "In Progress",
    "status.todo": "Planned",
    "budget.note": "Bars are scaled against the 50 ms (20 TPS) tick budget; sub-millisecond workloads show a minimum visible bar."
  }
};

const TRACKER_ITEMS = [
  {
    status: "done",
    zh: {
      title: "方块、红石、活塞与随机刻",
      impl: "1,168 方块 / 29,873 状态注册与全量静态形状/光学表；严格分离 neighborChanged / updateShape / 计划刻（65,536 上限）；活塞 12 格上限、准连接、粘液蜂蜜分离、短脉冲丢块与地毯复制；全量随机刻（含树叶衰减、眼球花、铜氧化、作物/树苗）。",
      gap: "LevelEvent / 方块音效与粒子（Batch 11）；实验性红石规则；535 个尚未完成完整审计标记的复杂方块细节。",
      verify: "源码对照 + CTest + 26.1 真服差分（地毯复制等）"
    },
    en: {
      title: "Blocks, Redstone, Pistons & Random Ticks",
      impl: "1,168 blocks / 29,873 states with full static shapes & optical metadata; strictly separated neighborChanged / updateShape / scheduled ticks (65,536 cap); pistons (12-block limit, QC, slime/honey, short-pulse drop, carpet duping); full random ticks (leaf decay, eyeblossom, copper weathering, crops/trees).",
      gap: "LevelEvent / sounds / particles (Batch 11); experimental redstone rules; remaining 535 unaudited complex block details.",
      verify: "Source Parity + CTest + 26.1 Diff (carpet dupe)"
    }
  },
  {
    status: "done",
    zh: {
      title: "BlockEvent & GameEvent + 幽匿系统",
      impl: "全量 26.1 BlockEvent（活塞、音符盒、箱子/陷阱箱、潜影盒、饰纹陶罐、钟、末影箱、刷怪笼、末地折跃门）；全部 60 项 GameEvent / 5 标签、区段 GameEventDispatcher、VibrationSystem（6 射线 DDA 羊毛遮挡、潜行减震、3×3 区块门控）、四个幽匿方块/实体、紫水晶共振、SculkSpreader 与 WardenSpawnTracker。",
      gap: "Warden 实体本体、SPAWN_WARDENS 规则、振动粒子包、进度触发器与 7 项未建模实体事件（Step/Swim/Splash/Flap/ElytraGlide/InstrumentPlay/LightningStrike）。",
      verify: "源码对照 + game_event / sculk_blocks CTest"
    },
    en: {
      title: "BlockEvent, GameEvent & Sculk System",
      impl: "All 26.1 BlockEvents (pistons, note blocks, chests, shulker boxes, decorated pots, bells, ender chests, spawners, end gateways); all 60 GameEvents & 5 tags, section GameEventDispatcher, VibrationSystem (6-ray DDA wool occlusion, sneaking/dampening, 3×3 chunk gate), 4 Sculk blocks/BEs, Amethyst resonance, SculkSpreader, WardenSpawnTracker.",
      gap: "Warden entity itself, SPAWN_WARDENS gamerule, vibration particle packets, advancement triggers, and 7 unmodeled entity GameEvents.",
      verify: "Source Parity + game_event / sculk_blocks CTest"
    }
  },
  {
    status: "done",
    zh: {
      title: "双光层异步光照引擎（LightService）",
      impl: "独立后台线程串行计算方块光与天空光传播、4-bit 压缩快照、无锁 SPSC 交接、零几何镜像直读 World 区段、Anvil 光照层读写与协议 775 初始/增量光照包。",
      gap: "多维度独立光学实例隔离；L-4 终期整图真服逐格差分验收。",
      verify: "源码对照 + light / sky_light_differential CTest"
    },
    en: {
      title: "Dual-Layer Async Lighting (LightService)",
      impl: "Dedicated background worker for BlockLight & SkyLight propagation, 4-bit nibble snapshots, lock-free SPSC handoff, zero geometry mirror (direct chunk reads), Anvil light persistence, and Protocol 775 initial/delta light packets.",
      gap: "Per-dimension isolated optical tables; full-map live 26.1 differential verification.",
      verify: "Source Parity + light / sky_light_differential CTest"
    }
  },
  {
    status: "done",
    zh: {
      title: "流体模拟（水与岩浆）",
      impl: "Fluid / FluidState / FluidTags、独立 fluid_ticks 计划刻队列、FlowingFluid 传播与坡度算法、黑曜石/圆石/玄武岩反应、含水宿主（铁轨/墙/珊瑚扇/半砖）与 Anvil/Litematic 导入。",
      gap: "流体对实体的推流力；F-9a / F-9b 全量真服边界补证与同阶段性能对跑。",
      verify: "源码对照 + CTest + 核心用例 26.1 真服差分"
    },
    en: {
      title: "Fluids (Water & Lava)",
      impl: "Fluid/FluidState/FluidTags, dedicated fluid_ticks queue, FlowingFluid spread & slope solver, obsidian/cobblestone/basalt reactions, waterlogged hosts, and Anvil/Litematic tick import.",
      gap: "Fluid push forces on entities; remaining F-9a/F-9b live 26.1 parity & matched-stage performance runs.",
      verify: "Source Parity + CTest + Core 26.1 Diff"
    }
  },
  {
    status: "partial",
    zh: {
      title: "并行世界生成（WorldGenScheduler）",
      impl: "26.1 噪声路由、密度函数、多噪声生物群系源、地表规则、雕刻器、结构与地物、多线程 DAG 调度器、FULL 安装进 World、34..44 缓存推进及异步光照衔接。",
      gap: "部分结构/地物、生成期方块实体与 SPAWN 初始生物全量真服同种逐区块差分；生成器邻居视图仅读磁盘。",
      verify: "源码对照 + 11 项 worldgen_* CTest"
    },
    en: {
      title: "Parallel World Generation (WorldGenScheduler)",
      impl: "26.1 noise router, density functions, multi-noise biome source, surface rules, carvers, structures/features, multithreaded DAG scheduler, FULL chunk install, and async light handoff.",
      gap: "Remaining structures/features, generation-time block entities, full seed-for-seed live 26.1 chunk parity; neighbor views read disk only.",
      verify: "Source Parity + 11 worldgen_* CTests"
    }
  },
  {
    status: "partial",
    zh: {
      title: "加载票、Anvil 存档与多维度",
      impl: "TicketSourceManager（Full=33 / BlockTicking=32 / EntityTicking=31）、WorldChunkManager 异步读写 Anvil .mca、ServerWorldSet 多维度、21 种 POI 与 poi/*.mca、下界传送门识别与跨维传送。",
      gap: "通用 DataFixer、跨 region 崩溃原子性、传送门目标区未加载时自动加载建门、末地传送门完整跨维流程。",
      verify: "源码对照 + tickets / storage / poi / portal CTest"
    },
    en: {
      title: "Chunk Tickets, Anvil Storage & Multi-Dimension",
      impl: "TicketSourceManager (33/32/31 levels), async WorldChunkManager Anvil .mca read/write, ServerWorldSet multi-dimension, 21 POI types & poi/*.mca, Nether portal detection & cross-dim teleport.",
      gap: "General DataFixer, cross-region crash atomicity, auto-loading unloaded portal targets, full End portal flow.",
      verify: "Source Parity + tickets / storage / poi / portal CTest"
    }
  },
  {
    status: "partial",
    zh: {
      title: "实体、寻路、生物 AI 与自然刷怪",
      impl: "简单实体（物品/经验球/TNT/下落方块/4 种矿车/船/投射物/盔甲架）、LivingEntity 属性与药水效果、寻路与 GoalSelector/Brain AI（牲畜/主世界/下界/末地/猪灵/村民）、自然刷怪与自定义刷怪器。",
      gap: "Warden / 末影龙 / 凋灵等 Boss 实体、完整服务端玩家生存物理、载具骑乘与实体软挤压、全量 EntityEvent 常量表。",
      verify: "源码对照 + 18 项 entity / ai / mob_spawning CTest"
    },
    en: {
      title: "Entities, Pathfinding, Mob AI & Spawning",
      impl: "Simple entities (items, XP orbs, TNT, falling blocks, 4 minecarts, boats, projectiles, armor stands), LivingEntity attributes & effects, pathfinding + GoalSelector/Brain AI (livestock, overworld/nether/end mobs, piglins, villagers), natural & custom spawners.",
      gap: "Warden / Ender Dragon / Wither, full server-side survival player physics, passenger riding & soft pushing, full EntityEvent coverage.",
      verify: "Source Parity + 18 entity / AI / spawning CTests"
    }
  },
  {
    status: "partial",
    zh: {
      title: "物品、战利品、配方、附魔与药水",
      impl: "全量 1,506 物品与 207 标签、紧凑 ItemStack（≤32 B）与组件、1,085 张方块战利品表、核心合成/熔炼/切石/锻造配方、附魔与酿造、统一 NbtCodec<T> 接口。",
      gap: "盾牌格挡、钓鱼竿、考古刷子、鞘翅滑翔、收纳袋、成书编辑与部分高级工作站/消耗品。",
      verify: "源码对照 + item / loot / recipe / enchantment / potion CTest"
    },
    en: {
      title: "Items, Loot Tables, Recipes, Enchants & Potions",
      impl: "All 1,506 items & 207 tags, compact ItemStack (<=32 B) with data components, 1,085 block loot tables, core crafting/smelting/stonecutting/smithing recipes, enchantments & brewing, unified NbtCodec<T>.",
      gap: "Shield blocking, fishing rod, brush archaeology, elytra flight, bundles, writable books, and remaining special items.",
      verify: "Source Parity + item / loot / recipe / enchant / potion CTest"
    }
  },
  {
    status: "partial",
    zh: {
      title: "协议 775 服务端（tuff_server）与时间",
      impl: "原生 TCP 服务端：离线登录、背压隔离 SPSC 写线程、区块与光照分批同步、方块放置/破坏、容器/工作站/交易菜单、实体追踪、World Clocks 持久化、/tick 与核心 /time。",
      gap: "正版在线认证/加密、完整 HashedStack 组件流、音效/粒子广播、睡眠跳过夜晚、在线 /gamerule 修改与完整 Brigadier 命令树。",
      verify: "源码对照 + protocol / backpressure CTest + 26.1 Codec 回读"
    },
    en: {
      title: "Protocol 775 Server (tuff_server) & Time",
      impl: "Native TCP server: offline login, backpressure-isolated SPSC writer thread, chunk & light batching, block edit, container/station/merchant menus, entity tracking, World Clocks persistence, /tick & core /time.",
      gap: "Online auth & encryption, full HashedStack wire stream, sound/particle packets, sleep night-skip, online /gamerule mutation, full Brigadier command tree.",
      verify: "Source Parity + protocol CTest + 26.1 Codec Round-Trip"
    }
  },
  {
    status: "todo",
    zh: {
      title: "LevelEvent / 音效粒子与插件扩展生态",
      impl: "已在各方块与实体触发点预留标准 // TODO(Batch 11) 挂载点，且 tuff_core 与网络层解耦完毕。",
      gap: "ClientboundLevelEventPacket / 音效 / 粒子统一广播管线、原版进度系统（CriteriaTriggers）、以及面向社区的原生插件/脚本 API。",
      verify: "规划阶段"
    },
    en: {
      title: "LevelEvent, Sounds/Particles & Plugin API",
      impl: "Standardized // TODO(Batch 11) hook points placed across blocks/entities; tuff_core cleanly isolated from networking.",
      gap: "Unified LevelEvent / sound / particle broadcast pipeline, vanilla advancements (CriteriaTriggers), and future native extension/plugin API.",
      verify: "Planned"
    }
  }
];

const TICK_BENCHMARKS = [
  {
    zh: "世吞红石负载（70,111 方块 · 2,916 区块 · 5,187 峰值活塞）",
    en: "World Eater Redstone (70,111 blocks · 2,916 chunks · 5,187 peak pistons)",
    ms: 7.413,
    display: "7.41 ms",
    subZh: "mean 8.32 ms · 缓存命中 99.72%",
    subEn: "mean 8.32 ms · 99.72% cache hit"
  },
  {
    zh: "随机刻引擎（9,000 区块 · 2.87 亿非空气方块 · speed=3）",
    en: "Random Tick Engine (9,000 chunks · 287.7M non-air blocks · speed=3)",
    ms: 3.891,
    display: "3.89 ms",
    subZh: "随机刻阶段 3.47 ms · 2.24M 刻应用",
    subEn: "randomTick phase 3.47 ms · 2.24M ticks applied"
  },
  {
    zh: "方块光传播（单次亮灭对 · 7,874 队列条目）",
    en: "BlockLight Propagation (add/remove pair · 7,874 queue entries)",
    ms: 0.0808,
    display: "0.081 ms",
    subZh: "500 周期 / 1,000 次光源变更均值",
    subEn: "mean over 500 cycles / 1,000 light edits"
  },
  {
    zh: "自然刷怪（1 玩家 · 289 区块 · 70 怪物上限稳态）",
    en: "Natural Mob Spawning (1 player · 289 chunks · 70-mob cap)",
    ms: 0.0288,
    display: "0.029 ms",
    subZh: "28.8 µs 中位 · 0 玩家时 0.016 µs",
    subEn: "28.8 µs median · 0.016 µs with 0 players"
  },
  {
    zh: "流体传播（1,000 tick · 1,192 次流体刻派发）",
    en: "Fluid Flow (1,000 ticks · 1,192 fluid dispatches)",
    ms: 0.0189,
    display: "0.019 ms",
    subZh: "p95 0.027 ms · 0 次 > 50 ms",
    subEn: "p95 0.027 ms · 0 ticks > 50 ms"
  }
];

const BENCH_TABLE = [
  {
    zh: ["世界生成 + 光照", "主世界 32×32（1,024 FULL 区块），含异步双光层与安装", "190.6 chunks/s（含光照 179.2 lit/s，5.71 s，1024/1024 校验通过）", "WSL2 · i9-13980HX · worldgen_throughput_benchmark"],
    en: ["WorldGen + Lighting", "Overworld 32×32 (1,024 FULL chunks) with async light & install", "190.6 chunks/s (179.2 lit/s, 5.71 s, 1024/1024 verified)", "WSL2 · i9-13980HX · worldgen_throughput_benchmark"]
  },
  {
    zh: ["世吞红石 3,000 刻", "无沟 V3.1 投影（70,111 方块、2,916 强加载区块、峰值 5,187 活塞）", "总计 24.95 s · 中位 7.41 ms/tick · p95 37.44 ms", "Windows MSVC Release + jemalloc · tuff_tick_benchmark"],
    en: ["World Eater 3,000t", "Litematic World Eater (70,111 blocks, 2,916 chunks, 5,187 peak pistons)", "24.95 s total · 7.41 ms median · 37.44 ms p95", "Windows MSVC Release + jemalloc · tuff_tick_benchmark"]
  },
  {
    zh: ["大规模随机刻", "9,000 区块（287.7M 非空气方块）、speed=3、1,000 tick", "随机刻中位 3.47 ms · 整刻中位 3.89 ms · p95 4.93 ms", "WSL2 · i9-13980HX · tuff_random_tick_benchmark"],
    en: ["Large-Scale RandomTick", "9,000 chunks (287.7M non-air blocks), speed=3, 1,000 ticks", "3.47 ms randomTick median · 3.89 ms full tick · 4.93 ms p95", "WSL2 · i9-13980HX · tuff_random_tick_benchmark"]
  },
  {
    zh: ["自然刷怪稳态", "1 玩家、289 可刷怪区块、70 怪物上限、500 tick", "28.8 µs 中位 · 31.7 µs 均值（目标 < 300 µs PASS）", "WSL2 · i9-13980HX · natural_spawn_benchmark"],
    en: ["Natural Spawner", "1 player, 289 spawnable chunks, 70 monster cap, 500 ticks", "28.8 µs median · 31.7 µs mean (< 300 µs target PASS)", "WSL2 · i9-13980HX · natural_spawn_benchmark"]
  },
  {
    zh: ["方块光增删循环", "500 周期 × 亮灭对（1,000 次光源变更、7,874 队列条目）", "0.0808 ms 均值 / 对（error=none）", "WSL2 · i9-13980HX · tuff_block_light_benchmark"],
    en: ["BlockLight Cycles", "500 add/remove cycles (1,000 edits, 7,874 queue entries)", "0.0808 ms mean / pair (error=none)", "WSL2 · i9-13980HX · tuff_block_light_benchmark"]
  },
  {
    zh: ["流体传播基准", "1,000 tick 持续流动（1,192 次派发、112 次写入）", "0.0189 ms 中位 · 0.0241 ms 均值 · 0 次 > 50 ms", "WSL2 · i9-13980HX · tuff_fluid_perf_benchmark"],
    en: ["Fluid Propagation", "1,000 ticks continuous flow (1,192 dispatches, 112 writes)", "0.0189 ms median · 0.0241 ms mean · 0 ticks > 50 ms", "WSL2 · i9-13980HX · tuff_fluid_perf_benchmark"]
  }
];

const ROADMAP = [
  { pct: 95, zh: { title: "阶段 1 · 核心红石、流体与刻引擎", desc: "计划刻、邻居/形状更新链、活塞、流体传播与含水宿主已完成核心验收与关键真服差分。" }, en: { title: "Phase 1 · Redstone, Fluids & Tick Engine", desc: "Scheduled ticks, neighbor/shape chains, pistons, fluid flow & waterlogging core complete with key 26.1 diffs." } },
  { pct: 90, zh: { title: "阶段 2 · 双光层异步光照引擎", desc: "BlockLight/SkyLight 后台线程、零镜像直读、Anvil 读写与协议 775 光照包均已上线，待补终期整图差分。" }, en: { title: "Phase 2 · Dual-Layer Async Lighting", desc: "BlockLight/SkyLight worker, zero-mirror reads, Anvil persistence & Protocol 775 packets landed; full-map diff pending." } },
  { pct: 85, zh: { title: "阶段 3–4 · 加载票、Anvil 持久化与时钟", desc: "33/32/31 加载票、WorldChunkManager 异步写盘与 World Clocks 已落地；通用 DataFixer 与睡眠跳转待补。" }, en: { title: "Phase 3–4 · Tickets, Anvil & World Clocks", desc: "33/32/31 tickets, async WorldChunkManager & World Clocks landed; general DataFixer & sleep skip pending." } },
  { pct: 80, zh: { title: "阶段 5–6 · 多维度、世界生成与刷怪", desc: "ServerWorldSet、POI/下界传送门、并行 WorldGenScheduler 与自然刷怪已落地；持续对齐结构与初始生物差分。" }, en: { title: "Phase 5–6 · Dimensions, WorldGen & Spawning", desc: "ServerWorldSet, POI/Nether portals, parallel WorldGenScheduler & natural spawner landed; structure/spawn parity ongoing." } },
  { pct: 85, zh: { title: "阶段 7 · 统一 Codec、方块事件与幽匿", desc: "零虚表方块族模块化、NbtCodec<T>、全量 BlockEvent、60 项 GameEvent + VibrationSystem 与幽匿系列全部落地。" }, en: { title: "Phase 7 · Unified Codec, Events & Sculk", desc: "Modular blocks, NbtCodec<T>, full BlockEvent, all 60 GameEvents + VibrationSystem & Sculk blocks/spreader landed." } },
  { pct: 35, zh: { title: "下一阶段 · 生存完整度、音效粒子与真服差分", desc: "推进 LevelEvent/音效粒子、Warden 与 Boss 实体、完整玩家生存物理、正版认证/加密以及自动化 26.1 JVM 差分流水线。" }, en: { title: "Next · Survival, Audio/Particles & Live Parity", desc: "LevelEvent/sounds/particles, Warden & Bosses, full survival player physics, online auth/encryption & automated 26.1 JVM diff." } }
];

const ARCH_CARDS = [
  {
    tag: "ZERO-VTABLE HOT PATH",
    zh: { title: "零虚表 Block / BlockEntity / Item", desc: "所有方块、方块实体与 ItemStack（≤32 B）均通过 static_assert(!is_polymorphic_v) 静态约束，热路径以指针身份与静态函数指针表 O(1) 派发，彻底避免 RTTI 与虚调用污染。" },
    en: { title: "Zero-Vtable Block / BlockEntity / Item", desc: "Blocks, BlockEntities, and compact ItemStacks (<=32 B) are statically asserted non-polymorphic, using O(1) pointer identity and static descriptor tables with zero RTTI overhead." }
  },
  {
    tag: "STRICT 26.1 ORDERING",
    zh: { title: "严格分离的 8 阶段刻流水线", desc: "忠实复刻 ServerLevel.tick：时钟 → 方块计划刻 → 流体计划刻 → 区块/随机刻 → 方块事件 → 实体 → 方块实体 → 实体管理。绝不把不同语义的通知合成泛化刷新。" },
    en: { title: "Strict 8-Stage ServerLevel.tick Pipeline", desc: "Faithfully mirrors vanilla ordering: clocks → block ticks → fluid ticks → chunks/random ticks → block events → entities → block entities → cleanup. Update types are never conflated." }
  },
  {
    tag: "HARD LAYER FIREWALL",
    zh: { title: "tuff_core 与协议层彻底解耦", desc: "tuff_core 严禁包含任何 tuff/network/* 头文件，仅通过可选 WorldObservers 暴露事件；网络断连、协议错误或慢连接背压只关闭对应连接，永不中断核心模拟链。" },
    en: { title: "Strict tuff_core vs Protocol Firewall", desc: "tuff_core is forbidden from including tuff/network/* headers and communicates solely through optional WorldObservers. Slow clients or network errors never stall the simulation tick." }
  },
  {
    tag: "ASYNC & JEMALLOC",
    zh: { title: "后台并发服务 + 紧凑内存布局", desc: "WorldGenScheduler、LightService、WorldChunkManager 与 NetworkWriter 全部在独立线程协同工作；默认经 allocator.hpp 接入 jemalloc，区段按位宽压缩且空区段零分配。" },
    en: { title: "Async Services + Compact jemalloc Memory", desc: "WorldGenScheduler, LightService, WorldChunkManager, and NetworkWriter run off the main tick thread; jemalloc is enabled by default with bit-packed sections and zero-alloc empty sections." }
  }
];

let currentLang = localStorage.getItem("tuffmc-lang") || "zh";
let currentFilter = "all";
let searchQuery = "";

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.zh[key] || key;
}

function applyStaticI18n() {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.getElementById("langToggle").textContent = currentLang === "zh" ? "EN" : "中文";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = t(el.dataset.i18n);
    if (val.includes("<strong>")) el.innerHTML = val;
    else el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
}

function renderTracker() {
  const counts = { done: 0, partial: 0, todo: 0 };
  TRACKER_ITEMS.forEach((it) => { counts[it.status]++; });

  document.getElementById("trackerSummary").innerHTML = `
    <span class="summary-chip done">${t("status.done")}: ${counts.done}</span>
    <span class="summary-chip partial">${t("status.partial")}: ${counts.partial}</span>
    <span class="summary-chip todo">${t("status.todo")}: ${counts.todo}</span>
  `;

  const q = searchQuery.trim().toLowerCase();
  const filtered = TRACKER_ITEMS.filter((item) => {
    if (currentFilter !== "all" && item.status !== currentFilter) return false;
    if (!q) return true;
    const d = item[currentLang];
    return (d.title + " " + d.impl + " " + d.gap + " " + d.verify).toLowerCase().includes(q);
  });

  const grid = document.getElementById("trackerGrid");
  grid.innerHTML = filtered.map((item) => {
    const d = item[currentLang];
    return `
      <article class="tracker-card">
        <div class="tracker-top">
          <h3>${d.title}</h3>
          <span class="badge ${item.status}">${t("status." + item.status)}</span>
        </div>
        <div class="tracker-lists">
          <div class="tracker-row impl">
            <strong>${t("label.impl")}</strong>
            <p>${d.impl}</p>
          </div>
          <div class="tracker-row gap">
            <strong>${t("label.gap")}</strong>
            <p>${d.gap}</p>
          </div>
        </div>
        <div class="tracker-meta">
          <span>${d.verify}</span>
        </div>
      </article>
    `;
  }).join("");
}

function renderBenchmarks() {
  const maxBudget = 50.0;
  document.getElementById("tickBenchBars").innerHTML =
    TICK_BENCHMARKS.map((b) => {
      const pct = Math.min(100, Math.max(1.5, (b.ms / maxBudget) * 100));
      const label = currentLang === "zh" ? b.zh : b.en;
      const sub = currentLang === "zh" ? b.subZh : b.subEn;
      return `
        <div class="bar-item">
          <div class="bar-item-top">
            <div>
              <div>${label}</div>
              <div class="sub">${sub}</div>
            </div>
            <span class="val">${b.display}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pct.toFixed(2)}%"></div>
          </div>
        </div>
      `;
    }).join("") +
    `<div class="budget-note">${t("budget.note")}</div>`;

  document.getElementById("benchTableBody").innerHTML = BENCH_TABLE.map((row) => {
    const cols = row[currentLang];
    return `<tr>
      <td><strong>${cols[0]}</strong></td>
      <td>${cols[1]}</td>
      <td><code>${cols[2]}</code></td>
      <td>${cols[3]}</td>
    </tr>`;
  }).join("");
}

function renderRoadmap() {
  document.getElementById("roadmapGrid").innerHTML = ROADMAP.map((r) => {
    const d = r[currentLang];
    return `
      <article class="road-card">
        <div class="road-head">
          <h3>${d.title}</h3>
          <span class="road-pct">${r.pct}%</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${r.pct}%"></div></div>
        <p>${d.desc}</p>
      </article>
    `;
  }).join("");
}

function renderArch() {
  document.getElementById("archGrid").innerHTML = ARCH_CARDS.map((a) => {
    const d = a[currentLang];
    return `
      <article class="card arch-card">
        <span class="arch-tag">${a.tag}</span>
        <h3>${d.title}</h3>
        <p>${d.desc}</p>
      </article>
    `;
  }).join("");
}

function renderAll() {
  applyStaticI18n();
  renderTracker();
  renderBenchmarks();
  renderRoadmap();
  renderArch();
}

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "zh" ? "en" : "zh";
  localStorage.setItem("tuffmc-lang", currentLang);
  renderAll();
});

document.querySelectorAll(".filter-pills .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-pills .pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTracker();
  });
});

document.getElementById("trackerSearch").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderTracker();
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      const prev = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => { btn.textContent = prev; }, 1200);
    } catch {
      btn.textContent = "Err";
    }
  });
});

renderAll();
