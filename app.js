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
    "banner.body": "TuffMC 当前仍处于 Pre-Alpha 阶段，暂不适合替代正式生存服。本页所有条目均经源码逐项核查，并严格区分「26.1 源码对照」「C++ CTest 回归」与「真实 26.1 JVM 服务端差分」；未运行真服逐刻差分的系统不声称原版完全等价。",
    "tracker.heading": "功能实现追踪",
    "tracker.sub": "基于最新 C++ 源码核查，所有模块仅使用三种明确状态：完成、完成但未经过充分测试、未完成。",
    "tracker.fAll": "全部",
    "tracker.fDone": "完成",
    "tracker.fUntested": "完成但未经过充分测试",
    "tracker.fIncomplete": "未完成",
    "tracker.search": "搜索模块、功能或未完成项...",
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
    "roadmap.heading": "项目目标与当前进度",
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
    "label.gap": "仍待补齐",
    "status.done": "完成",
    "status.untested": "完成但未经过充分测试",
    "status.incomplete": "未完成",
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
    "banner.body": "TuffMC is pre-alpha and not yet a production server replacement. Every entry below is audited against the C++ codebase and strictly distinguishes 26.1 Java source parity, 102 CTest suites, and live 26.1 JVM differential runs.",
    "tracker.heading": "Implementation Tracker",
    "tracker.sub": "Audited directly against the C++ codebase using three explicit statuses: Complete, Complete (Needs Testing), and Incomplete.",
    "tracker.fAll": "All",
    "tracker.fDone": "Complete",
    "tracker.fUntested": "Complete (Needs Testing)",
    "tracker.fIncomplete": "Incomplete",
    "tracker.search": "Search modules, features, or gaps...",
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
    "label.gap": "Remaining Gaps",
    "status.done": "Complete",
    "status.untested": "Complete (Needs Testing)",
    "status.incomplete": "Incomplete",
    "budget.note": "Bars are scaled against the 50 ms (20 TPS) tick budget; sub-millisecond workloads show a minimum visible bar."
  }
};

const TRACKER_ITEMS = [
  {
    status: "done",
    zh: {
      title: "红石、活塞、随机刻与核心刻流水线",
      impl: "严格分阶段的 8 步刻流水线；全量 1,168 方块 / 29,873 状态静态形状与光学元数据；严格分离 neighborChanged / updateShape / 计划刻（65,536 上限）；活塞 12 格上限、准连接、粘液蜂蜜分离、短脉冲丢块与地毯复制；全量随机刻（含树叶衰减、眼球花、铜氧化、作物与树苗）。",
      gap: "实验性红石规则尚未接入；全量方块中有 633 个完成逐项审计支持，其余 535 个长尾方块细节待补齐。",
      verify: "源码对照 + CTest + 核心红石 26.1 真服差分"
    },
    en: {
      title: "Redstone, Pistons, Random Ticks & Core Tick Pipeline",
      impl: "Strict 8-stage ServerLevel.tick pipeline; all 1,168 blocks / 29,873 states with static shapes & optical metadata; separated neighborChanged / updateShape / scheduled ticks (65,536 cap); pistons (12-block limit, QC, slime/honey, short-pulse drop, carpet duping); full random ticks (leaf decay, eyeblossom, copper weathering, crops/trees).",
      gap: "Experimental redstone rules not implemented; 633/1,168 blocks audited as supported, with 535 long-tail block details remaining.",
      verify: "Source Parity + CTest + Core 26.1 Diff"
    }
  },
  {
    status: "done",
    zh: {
      title: "BlockEvent、GameEvent 与幽匿振动系统",
      impl: "全量 26.1 BlockEvent（活塞、音符盒、箱子/陷阱箱、潜影盒、饰纹陶罐、钟、末影箱、刷怪笼、末地折跃门）；全部 60 项 GameEvent / 5 标签、区段 GameEventDispatcher、VibrationSystem（6 射线 DDA 羊毛遮挡、潜行减震、3×3 区块门控）、四个幽匿方块与方块实体、紫水晶共振、SculkSpreader 与 WardenSpawnTracker。",
      gap: "Warden 实体本体、振动粒子发包、进度触发器与 7 项尚未建模的实体移动/乐器类 GameEvent。",
      verify: "源码对照 + game_event / sculk_blocks CTest"
    },
    en: {
      title: "BlockEvent, GameEvent & Sculk Vibration System",
      impl: "All 26.1 BlockEvents (pistons, note blocks, chests, shulker boxes, decorated pots, bells, ender chests, spawners, end gateways); all 60 GameEvents & 5 tags, section GameEventDispatcher, VibrationSystem (6-ray DDA wool occlusion, sneaking/dampening, 3×3 chunk gate), 4 Sculk blocks/BEs, Amethyst resonance, SculkSpreader, WardenSpawnTracker.",
      gap: "Warden entity itself, vibration particle packets, advancement triggers, and 7 unmodeled movement/instrument GameEvents.",
      verify: "Source Parity + game_event / sculk_blocks CTest"
    }
  },
  {
    status: "done",
    zh: {
      title: "双光层异步光照引擎（LightService）",
      impl: "按维度独立的后台光照线程，串行计算方块光与天空光传播、4-bit 压缩快照、无锁 SPSC 交接、零几何镜像直读 World 区段、Anvil 光照层持久化与协议 775 初包/增量光照包。",
      gap: "整图规模的真实 26.1 JVM 服务端逐格差分验收尚未覆盖全部边缘地形。",
      verify: "源码对照 + light / sky_light_differential CTest"
    },
    en: {
      title: "Dual-Layer Async Lighting (LightService)",
      impl: "Per-dimension dedicated background lighting thread for BlockLight & SkyLight propagation, 4-bit nibble snapshots, lock-free SPSC handoff, zero geometry mirror (direct chunk reads), Anvil light persistence, and Protocol 775 initial/delta light packets.",
      gap: "Full-world live 26.1 JVM cell-by-cell differential verification across all terrain edge cases.",
      verify: "Source Parity + light / sky_light_differential CTest"
    }
  },
  {
    status: "done",
    zh: {
      title: "加载票传播与 Anvil 持久化",
      impl: "TicketSourceManager（Full=33 / BlockTicking=32 / EntityTicking=31）、玩家视距/强加载/传送门/末影珍珠票；WorldChunkManager 异步读写 Anvil region/*.mca 与 entities/*.mca，以及 level.dat（原子写回 + level.dat_old）、world_clocks.dat、game_rules.dat 与持久票 chunks.dat。",
      gap: "poi/*.mca 编解码已具备但尚未接入异步挂载写回；缺少通用旧版本存档迁移（DataFixer）与跨 region 崩溃事务原子性。",
      verify: "源码对照 + tickets / storage / world_clock CTest"
    },
    en: {
      title: "Chunk Tickets & Anvil Persistence",
      impl: "TicketSourceManager (33/32/31 levels), player/force-load/portal/ender-pearl tickets; async WorldChunkManager Anvil region/*.mca & entities/*.mca read/write, plus atomic level.dat (+ level.dat_old), world_clocks.dat, game_rules.dat, and persistent chunks.dat.",
      gap: "poi/*.mca codec exists but async mount/reconcile/save is not yet wired; no general DataFixer or cross-region crash atomicity.",
      verify: "Source Parity + tickets / storage / world_clock CTest"
    }
  },
  {
    status: "done",
    zh: {
      title: "简单实体、载具骑乘、生物 AI 与自然刷怪",
      impl: "物品、经验球、TNT、下落方块、4 种矿车、船、投射物、盔甲架；载具骑乘（startRiding/stopRiding、划船与矿车控制）及实体软挤压与拥挤伤害（maxEntityCramming）；65/88 种生物支持（含潜影贝、猪灵交易、村民日程）、寻路、GoalSelector/Brain AI、自然与自定义刷怪器。",
      gap: "剩余 23 种生物（含 Warden、末影龙、凋灵、远古守卫者、唤魔者、旋风人、嘎枝、悦灵、蜜蜂等）暂未实装。",
      verify: "源码对照 + 18 项 entity / AI / spawning CTest"
    },
    en: {
      title: "Entities, Vehicle Riding, Mob AI & Natural Spawning",
      impl: "Items, XP orbs, TNT, falling blocks, 4 minecarts, boats, projectiles, armor stands; riding (startRiding/stopRiding, boat & minecart control) and soft pushing / maxEntityCramming; 65/88 mobs supported (incl. Shulker, Piglin bartering, Villager schedules), pathfinding, GoalSelector/Brain AI, natural & custom spawners.",
      gap: "23 remaining mobs (Warden, Ender Dragon, Wither, Elder Guardian, Evoker, Breeze, Creaking, Allay, Bee, etc.).",
      verify: "Source Parity + 18 entity / AI / spawning CTests"
    }
  },
  {
    status: "done",
    zh: {
      title: "物品、战利品表、配方、附魔与药水",
      impl: "全量 1,506 物品与 207 标签、紧凑 ItemStack（≤32 B）与数据组件；1,085 张方块战利品表；核心合成/熔炼/切石/锻造配方；附魔、酿造、药水箭、滞留药水与效果云（AreaEffectCloud）、牛奶/蜂蜜/紫颂果/附魔金苹果、刷子考古与统一 NbtCodec<T>。",
      gap: "盾牌格挡、钓鱼竿、鞘翅烟花加速、收纳袋、成书编辑、望远镜、山羊角、迷之炖菜/不祥之瓶效果及三叉戟激流/引雷/忠诚回飞。",
      verify: "源码对照 + item / loot / recipe / enchant / potion CTest"
    },
    en: {
      title: "Items, Loot Tables, Recipes, Enchants & Potions",
      impl: "All 1,506 items & 207 tags, compact ItemStack (<=32 B) with data components; 1,085 block loot tables; core crafting/smelting/stonecutting/smithing recipes; enchantments, brewing, tipped arrows, lingering potions + AreaEffectCloud, milk/honey/chorus fruit/golden apples, archaeology brush, and unified NbtCodec<T>.",
      gap: "Shield blocking, fishing rod, elytra firework boost, bundles, writable/written books, spyglass, goat horn, suspicious stew/ominous bottle effects, and trident riptide/channeling/loyalty return.",
      verify: "Source Parity + item / loot / recipe / enchant / potion CTest"
    }
  },
  {
    status: "untested",
    zh: {
      title: "流体传播、反应与实体推流",
      impl: "水/岩浆独立 fluid_ticks 计划刻队列、FlowingFluid 坡度与传播算法、黑曜石/圆石/玄武岩反应、含水宿主、Anvil/Litematic 流体导入，以及基础实体/物品/经验球/玩家的流体推流计算（updateFluidHeightAndDoFluidPushing）。",
      gap: "实体流体推流逻辑已接入但尚未补齐独立单元测试；复杂水力学边界与同负载性能对跑尚未完成全量 26.1 真服验证。",
      verify: "源码对照 + 核心流体 CTest（实体推流待补单测）"
    },
    en: {
      title: "Fluid Flow, Reactions & Entity Fluid Pushing",
      impl: "Dedicated fluid_ticks queue, FlowingFluid slope & spread solver, obsidian/cobblestone/basalt reactions, waterlogged hosts, Anvil/Litematic import, plus entity/item/XP/player fluid pushing (updateFluidHeightAndDoFluidPushing).",
      gap: "Entity fluid pushing has no dedicated unit tests yet; remaining complex edge cases and matched-load live 26.1 parity runs pending.",
      verify: "Source Parity + Core Fluid CTest (push tests pending)"
    }
  },
  {
    status: "untested",
    zh: {
      title: "多维度与下界传送门跨维传送",
      impl: "26.1 多维度容器（ServerWorldSet）、每维度独立世界/光照/时钟、21 种 POI 索引、下界传送门识别/建门/寻址、目标区块未加载时的同步按需加载建门（ensureAreaLoaded）及协议切维 respawn。",
      gap: "跨维按需加载建门路径缺少独立单元测试；末地传送门与末地折跃门跨维目的地流程尚未实装。",
      verify: "源码对照 + dimension / portal 集成测试"
    },
    en: {
      title: "Multi-Dimension & Nether Portal Travel",
      impl: "ServerWorldSet multi-dimension runtime, per-dimension world/lighting/clocks, 21 POI types, Nether portal detection/creation/lookup, on-demand chunk loading at unloaded destinations (ensureAreaLoaded), and protocol respawn.",
      gap: "No dedicated unit test for ensureAreaLoaded yet; End Portal and End Gateway cross-dimension flows are not implemented.",
      verify: "Source Parity + dimension / portal integration tests"
    }
  },
  {
    status: "untested",
    zh: {
      title: "世界时钟与核心服务端命令",
      impl: "gameTime 持久化与 world_clocks.dat 读写；已注册 10 条核心命令：tick、time、difficulty、gamerule（支持在线修改并落盘）、gamemode、summon、weather、loot、enchant、effect。",
      gap: "多场景与权限边界测试尚不充分；睡眠跳过夜晚事件尚未接入服务端主循环；/tp、/give、/setblock 与完整 Brigadier 选择器待补。",
      verify: "源码对照 + command / world_clock 基础回归"
    },
    en: {
      title: "World Clocks & Core Server Commands",
      impl: "Persistent gameTime & world_clocks.dat; 10 registered commands: tick, time, difficulty, gamerule (online mutation + persistence), gamemode, summon, weather, loot, enchant, effect.",
      gap: "Needs broader command/permission test coverage; sleep night-skip observer is not wired into the server loop; /tp, /give, /setblock & full Brigadier selectors pending.",
      verify: "Source Parity + basic command / world_clock tests"
    }
  },
  {
    status: "untested",
    zh: {
      title: "协议 775 服务端与容器菜单（tuff_server）",
      impl: "原生 TCP 服务端、离线登录、背压隔离 SPSC 写线程、区块与光照分批同步、实体追踪、方块放置/破坏，以及箱子、工作台、熔炉系、附魔台、酿造台与村民交易菜单。",
      gap: "缺乏长期多玩家真实客户端联机压测；在线正版认证/加密/压缩、HashedStack 完整性校验，以及铁砧/切石机/锻造台/织布机/制图台/砂轮/合成器菜单尚未实现。",
      verify: "26.1 Codec 回读 + protocol / backpressure CTest"
    },
    en: {
      title: "Protocol 775 Server & Container Menus (tuff_server)",
      impl: "Native TCP server, offline login, backpressure-isolated SPSC writer thread, chunk & light batching, entity tracking, block placement/breaking, plus chest, crafting, furnace family, enchanting, brewing, and merchant menus.",
      gap: "Needs sustained real-client multiplayer testing; online auth/encryption/compression, HashedStack validation, and anvil/stonecutter/smithing/loom/cartography/grindstone/crafter menus are missing.",
      verify: "26.1 Codec Round-Trip + protocol / backpressure CTest"
    }
  },
  {
    status: "incomplete",
    zh: {
      title: "并行世界生成（结构与生成期方块实体）",
      impl: "26.1 噪声路由、密度函数、多噪声生物群系源、地表规则、雕刻器、多线程 DAG 调度器、SPAWN 阶段初始生物生成与异步光照衔接；已实现 4/16 种结构类型（拼图结构、埋藏的宝藏、雪屋、下界化石）与战利品箱生成。",
      gap: "剩余 12 种结构类型未实现；生成期刷怪笼、可刷方块与蜂巢方块实体待补；生成器邻居视图仅读磁盘，全量同种子真服逐区块对比尚未完成。",
      verify: "11 项 worldgen CTest（持续补齐结构中）"
    },
    en: {
      title: "Parallel World Generation (Structures & Gen BlockEntities)",
      impl: "26.1 noise router, density functions, multi-noise biome source, surface rules, carvers, multithreaded DAG scheduler, SPAWN initial mob spawning, and async light handoff; 4/16 structure types (Jigsaw, Buried Treasure, Igloo, Nether Fossil) and loot chests implemented.",
      gap: "12 remaining structure types; generation-time Spawner, Brushable, and Beehive block entities; disk-only neighbor view and full seed-for-seed 26.1 parity.",
      verify: "11 worldgen CTests (structures ongoing)"
    }
  },
  {
    status: "incomplete",
    zh: {
      title: "长尾方块实体与复杂方块交互",
      impl: "49 种协议方块实体全部注册并无损保留 extraNbt，其中 33 种已完成具体逻辑（含箱子/漏斗/熔炉系、告示牌、讲台、钟、营火、蜂巢、幽匿四件套、雕纹书架、饰纹陶罐、可刷方块、铜傀儡雕像等）。",
      gap: "16 种骨架方块实体逻辑待实装（信标、潮涌核心、刷怪笼、试炼刷怪笼、宝库、合成器、附魔台、嘎枝之心、命令方块、结构方块、拼图方块、阳光探测器、末地传送门/折跃门等）。",
      verify: "block_entity / storage_block_entities CTest"
    },
    en: {
      title: "Long-Tail BlockEntities & Complex Blocks",
      impl: "All 49 protocol block entities registered with lossless extraNbt preservation; 33 concrete implementations (containers, hoppers, furnaces, signs, lectern, bell, campfire, beehive, 4 sculk BEs, chiseled bookshelf, decorated pot, brushable block, copper golem statue, etc.).",
      gap: "16 skeleton block entities pending full behavior (Beacon, Conduit, MobSpawner, TrialSpawner, Vault, Crafter, EnchantingTable, CreakingHeart, CommandBlock, StructureBlock, Jigsaw, DaylightDetector, EndPortal/Gateway, etc.).",
      verify: "block_entity / storage_block_entities CTest"
    }
  },
  {
    status: "incomplete",
    zh: {
      title: "服务端权威玩家物理与 Boss 实体",
      impl: "玩家饥饿值、攻击、挖掘消耗、药水效果、背包同步与客户端位置上报处理已接入。",
      gap: "服务端尚未对玩家移动包执行权威碰撞/重力校验；缺少爆炸对玩家击退、睡眠跳夜联动，以及 Warden、末影龙、凋灵、远古守卫者等 Boss 实体。",
      verify: "player_entity / player_protocol CTest"
    },
    en: {
      title: "Authoritative Player Physics & Boss Entities",
      impl: "Player hunger, melee attacks, mining, potion effects, inventory sync, and client movement packet handling are wired.",
      gap: "Server accepts client movement without authoritative collision/gravity validation; missing player explosion knockback, sleep night-skip wiring, and Boss entities (Warden, Ender Dragon, Wither, Elder Guardian).",
      verify: "player_entity / player_protocol CTest"
    }
  },
  {
    status: "incomplete",
    zh: {
      title: "LevelEvent、音效粒子广播与扩展生态",
      impl: "爆炸数据包已发送基础音效/粒子；tuff_core 已通过 WorldObservers 与网络层彻底解耦，并在核心方块/实体处预留触发点。",
      gap: "通用 LevelEvent / 音效 / 粒子广播管线、原版进度触发器（CriteriaTriggers）、正版在线认证/加密与社区插件/脚本 API 尚未实现。",
      verify: "架构预留阶段"
    },
    en: {
      title: "LevelEvent, Audio/Particles & Extension Ecosystem",
      impl: "Explosions emit basic sound/particle fields; tuff_core is cleanly decoupled from networking via WorldObservers with hook points in place.",
      gap: "Unified LevelEvent / sound / particle broadcast pipeline, vanilla advancements (CriteriaTriggers), online auth/encryption, and native plugin/extension API.",
      verify: "Architecture Ready / Not Started"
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
  { pct: 95, zh: { title: "红石、流体与刻引擎", desc: "计划刻、邻居/形状更新链、活塞、流体传播、含水宿主与实体推流均已落地，持续补齐长尾方块与真服差分。" }, en: { title: "Redstone, Fluids & Tick Engine", desc: "Scheduled ticks, neighbor/shape chains, pistons, fluid flow, waterlogging & entity pushing landed; long-tail blocks & live diffs ongoing." } },
  { pct: 95, zh: { title: "双光层异步光照引擎", desc: "按维度独立的 BlockLight/SkyLight 后台线程、零镜像直读、Anvil 读写与协议 775 光照包均已上线。" }, en: { title: "Dual-Layer Async Lighting", desc: "Per-dimension BlockLight/SkyLight worker, zero-mirror reads, Anvil persistence & Protocol 775 packets are live." } },
  { pct: 85, zh: { title: "加载票、Anvil 持久化与时钟", desc: "33/32/31 加载票、异步 Anvil 写盘、World Clocks 与在线 /gamerule 已落地；待补 poi/*.mca 异步挂载、DataFixer 与睡眠跳夜。" }, en: { title: "Tickets, Anvil & World Clocks", desc: "33/32/31 tickets, async Anvil writes, World Clocks & online /gamerule landed; async poi/*.mca, DataFixer & sleep skip pending." } },
  { pct: 75, zh: { title: "多维度、世界生成与刷怪", desc: "ServerWorldSet、下界传送门按需加载建门、并行 WorldGenScheduler、SPAWN 初始刷怪与自然刷怪已落地；持续补齐剩余 12 种结构。" }, en: { title: "Dimensions, WorldGen & Spawning", desc: "ServerWorldSet, on-demand Nether portals, parallel WorldGenScheduler, SPAWN stage & natural spawning landed; 12 structure types remaining." } },
  { pct: 90, zh: { title: "事件系统、幽匿与生物 AI", desc: "统一 NbtCodec<T>、全量 BlockEvent、60 项 GameEvent + 幽匿系统、载具骑乘、软挤压与 65/88 种生物 AI 均已落地。" }, en: { title: "Events, Sculk & Mob AI", desc: "Unified NbtCodec<T>, full BlockEvent, all 60 GameEvents + Sculk, riding, soft pushing & 65/88 mobs landed." } },
  { pct: 35, zh: { title: "生存完整度、多人网络与音效粒子", desc: "推进 LevelEvent/音效粒子、权威玩家生存物理、Warden 与 Boss 实体、正版在线认证/加密、剩余工作站菜单及自动化真服差分。" }, en: { title: "Survival, Networking & Audio/Particles", desc: "LevelEvent/sounds/particles, authoritative player physics, Warden & Bosses, online auth/encryption, remaining station menus & live 26.1 diffs." } }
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
  const counts = { done: 0, untested: 0, incomplete: 0 };
  TRACKER_ITEMS.forEach((it) => { counts[it.status]++; });

  document.getElementById("trackerSummary").innerHTML = `
    <span class="summary-chip done">${t("status.done")}: ${counts.done}</span>
    <span class="summary-chip untested">${t("status.untested")}: ${counts.untested}</span>
    <span class="summary-chip incomplete">${t("status.incomplete")}: ${counts.incomplete}</span>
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
