/* ============================================================
   作品集数据文件 · works.js
   ------------------------------------------------------------
   日常更新只需要改这个文件：
   1. 把封面图放进 assets/covers/（建议 16:9，jpg/png/webp/svg 均可）
   2. 在 PORTFOLIO_WORKS 数组「最前面」插入一条新记录
      （数组顺序 = 页面展示顺序，最新作品排最前）
   3. git commit & push，Cloudflare Pages 自动上线

   本文件使用 window.PORTFOLIO_CONFIG / window.PORTFOLIO_WORKS 挂到全局，
   而不是 JSON + fetch，因此本地双击 index.html（file://）也能直接预览。
   ============================================================ */

window.PORTFOLIO_CONFIG = {
  // 站点名称：显示在左上角、简介大标题与浏览器标签
  name: "YG",

  // 职业 / 一句话副标题（留空则隐藏）
  role: "影像创作者 · 独立开发者",

  // 简介：显示在首页简介区，空行（两个换行）分段
  bio: "这里收录我的视频作品与自制项目。\n从短片拍摄、后期调色，到独立开发的效率工具，所有作品都会第一时间更新在这里。\n如果你对某个作品感兴趣，欢迎通过邮件联系我。",

  // 联系邮箱：首页点击按钮即可一键复制
  email: "hello@example.com",

  // 社媒链接：顺序 = 展示顺序；不需要的条目直接删除即可
  socials: [
    { label: "GitHub",   url: "https://github.com/your-name" },
    { label: "Bilibili", url: "https://space.bilibili.com/0000000" },
    { label: "YouTube",  url: "https://www.youtube.com/@your-channel" },
    { label: "X",        url: "https://x.com/your-handle" },
  ],
};

window.PORTFOLIO_WORKS = [
  // ---------- 视频 · 《图灵之恋》 ----------
  {
    id: "2026-12-06-turing-love",
    type: "video",
    title: "《图灵之恋》",
    description: "以 AI 与人的关系为题的短片，全流程工作流化生产，从分镜到成片由流水线驱动。",
    date: "2026-12-06",
    cover: "assets/covers/work-turing.jpg",
    tags: ["短片", "AI 影像", "工作流"],
    tools: ["Gemini", "Claude", "DeepSeek", "After Effects"],
    videoType: "mp4",
    videoUrl: "assets/videos/turing-love.mp4",
    duration: "03:41",
  },

  // ---------- 视频 · 《ダダダダ天使》DeepSeek 娘 MV 二创 ----------
  {
    id: "2026-11-29-dadadada-tenshi",
    type: "video",
    title: "《ダダダダ天使》DeepSeek 娘 × AI 模型拟人团",
    description: "把原版 MV 的角色整组换成 DeepSeek 娘与 AI 模型拟人团：静态差分立绘重绘 + 原片时间轴逆向，字幕锐利、BPM 卡点零偏移。",
    date: "2026-11-29",
    cover: "assets/covers/work-dadadada.jpg",
    tags: ["MV 二创", "角色重绘", "卡点"],
    tools: ["After Effects", "DeepSeek", "Codex 绘图"],
    videoType: "mp4",
    videoUrl: "assets/videos/dadadada.mp4",
    duration: "03:39",
  },

  // ---------- 视频 · 大肥鱼小剧场 S01 ----------
  {
    id: "2026-11-16-fish-lunch-battle",
    type: "video",
    title: "《大肥鱼的午饭保卫战》· AI 娘小剧场 S01",
    description: "AI 动画小剧场第一集，围绕一条蓝色大肥鱼的午饭展开的短篇故事。",
    date: "2026-11-16",
    cover: "assets/covers/work-fish-s01.jpg",
    tags: ["AI 动画", "小剧场", "短篇"],
    tools: ["AI 视频生成", "配音合成", "剪辑"],
    videoType: "mp4",
    videoUrl: "assets/videos/fish-s01.mp4",
    duration: "00:29",
  },

  // ---------- 视频 · 大肥鱼小剧场 S12 ----------
  {
    id: "2026-11-16-fish-cloud-canteen",
    type: "video",
    title: "《云端食堂：大肥鱼 vs 龙娘》· AI 娘小剧场 S12",
    description: "小剧场第十二集，云端食堂里的正面交锋。",
    date: "2026-11-16",
    cover: "assets/covers/work-fish-s12.jpg",
    tags: ["AI 动画", "小剧场", "短篇"],
    tools: ["AI 视频生成", "配音合成", "剪辑"],
    videoType: "mp4",
    videoUrl: "assets/videos/fish-s12.mp4",
    duration: "00:29",
  },

  /* ===================== 单条模板（复制后粘贴到数组最前面） =====================
  {
    // ---------- 通用字段 ----------
    id: "2026-12-09-my-new-work",         // 唯一 ID：用于收藏记录与分享链接（#w-ID），建议「日期-英文短名」，发布后不要改
    type: "video",                        // 必填："video"（视频作品）| "project"（项目作品）
    title: "作品标题",
    description: "一句话简介，显示在卡片与弹窗顶部",
    date: "2026-12-09",                   // 发布日期 YYYY-MM-DD
    cover: "assets/covers/cover-01.svg",  // 封面图相对路径（16:9）
    tags: ["标签1", "标签2"],              // 标签（参与搜索）
    tools: ["After Effects", "Premiere Pro"], // 工具 / 技术栈（参与搜索，弹窗内以芯片样式展示）

    // ---------- 仅 type: "video" 需要：videoType 三选一 ----------
    videoType: "mp4",                     // "mp4" | "bilibili" | "youtube"
    videoUrl: "https://xxx.r2.cloudflarestorage.com/bucket/video.mp4", // mp4：直连链接（如 Cloudflare R2）
    bvid: "BV1xx411c7mD",                 // bilibili：BV 号（可只填这一项）
    youtubeId: "dQw4w9WgXcQ",             // youtube：视频 ID（链接 v= 后面那段）
    duration: "03:24",                    // 卡片右下角的时长角标
    poster: "",                           // 可选：mp4 的 poster 封面，留空则使用 cover

    // ---------- 仅 type: "project" 需要 ----------
    images: [                             // 高清大图：弹窗主图 + 可点击放大；第一张作为弹窗主图
      "assets/covers/cover-03.svg",
      "assets/covers/shot-01.svg",
    ],
    content: "项目详细介绍，可选。\n\n用空行分段，每个段落会渲染为一个 <p>。不填则显示 description。", 
    links: [                              // 可选外链按钮；留空数组 [] 时按钮区域自动隐藏
      { label: "查看源码", url: "https://github.com/your-name/your-repo" },
      { label: "在线体验", url: "https://your-demo.example.com" },
    ],
  },
  ========================================================================== */

  // ---------- 示例 1：视频 · B站（videoType: "bilibili"） ----------
  {
    id: "2026-12-03-city-night",
    type: "video",
    title: "《城市夜行》霓虹氛围短片",
    description: "用 35mm 定焦拍摄的夜街氛围短片，尝试了一套新的达芬奇调色流程。",
    date: "2026-12-03",
    cover: "assets/covers/cover-01.svg",
    tags: ["短片", "调色", "城市夜景"],
    tools: ["Premiere Pro", "DaVinci Resolve", "Sony A7M4"],
    videoType: "bilibili",
    bvid: "BV1GJ411x7h7",                 // 示例 BV 号，替换为你自己的视频
    duration: "03:32",
  },

  // ---------- 示例 2：视频 · MP4 直链（videoType: "mp4"，如 Cloudflare R2） ----------
  {
    id: "2026-11-18-product-demo",
    type: "video",
    title: "产品演示动画 · 15s",
    description: "为一款效率工具制作的产品演示动画，纯 AE 制作，含完整的动效规范。",
    date: "2026-11-18",
    cover: "assets/covers/cover-02.svg",
    tags: ["Motion Graphics", "After Effects", "产品演示"],
    tools: ["After Effects", "Illustrator"],
    videoType: "mp4",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", // 替换为你的 R2 直链
    duration: "00:15",
  },

  // ---------- 示例 3：视频 · YouTube（videoType: "youtube"），备用时取消注释 ----------
  /*
  {
    id: "2026-11-01-youtube-demo",
    type: "video",
    title: "YouTube 作品示例",
    description: "填写 youtubeId 即可自动渲染 YouTube 播放器。",
    date: "2026-11-01",
    cover: "assets/covers/cover-02.svg",
    tags: ["Vlog"],
    tools: ["Final Cut Pro"],
    videoType: "youtube",
    youtubeId: "dQw4w9WgXcQ",
    duration: "03:33",
  },
  */

  // ---------- 示例 4：项目（含外链按钮 + 多图） ----------
  {
    id: "2026-10-26-navmesh-tool",
    type: "project",
    title: "NavMesh 可视化调试工具",
    description: "为团队开发的导航网格调试工具：实时高亮不可达区域，一键导出报告。",
    date: "2026-10-26",
    cover: "assets/covers/cover-03.svg",
    tags: ["Unity", "编辑器扩展", "效率工具"],
    tools: ["C#", "Unity Editor", "IMGUI", "NavMesh"],
    images: [
      "assets/covers/cover-03.svg",
      "assets/covers/shot-01.svg",
    ],
    content: "在项目迭代中，导航网格的不可达区域往往要等到跑图时才被发现，排查成本很高。\n\n这个工具会在编辑器内实时着色 NavMesh 的可行走区域与孤立岛屿，并把不可达多边形、断层高度等指标汇总成一份报告，帮助策划在烘焙阶段就完成修正。\n\n目前已在团队的两个项目中稳定使用，平均每次烘焙节省约 20 分钟的人工验证时间。",
    links: [
      { label: "查看源码", url: "https://github.com/your-name/navmesh-debugger" },
      { label: "下载构建", url: "https://github.com/your-name/navmesh-debugger/releases" },
    ],
  },

  // ---------- 示例 5：项目（无外链，按钮区域自动隐藏） ----------
  {
    id: "2026-09-12-live-subtitle",
    type: "project",
    title: "实时字幕桌面助手",
    description: "基于 Whisper 的本地实时字幕工具，支持会议与游戏内的悬浮字幕显示。",
    date: "2026-09-12",
    cover: "assets/covers/cover-04.svg",
    tags: ["Python", "Whisper", "桌面应用"],
    tools: ["Python", "faster-whisper", "PyQt6", "sounddevice"],
    images: [
      "assets/covers/cover-04.svg",
      "assets/covers/shot-02.svg",
    ],
    content: "完全本地运行，不上传任何音频。使用 faster-whisper 做流式识别，延迟控制在 1 秒以内。\n\n字幕窗口支持置顶、透明度与字号调节，并可以把识别记录导出为 SRT / 纯文本。",
    links: [],
  },
];
