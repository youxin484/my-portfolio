// 直接编辑后刷新。已发布的 id 用于 #w- 分享链接，请保持唯一且不改名。
window.PORTFOLIO_CONFIG = {
  "name": "抽刀断水水水仙",
  "role": "影像创作者 · 独立开发者",
  "bio": "我喜欢从分镜开始，一步步完成拍摄、剪辑和调色，也在尝试用 AI 制作动画。写代码时，我更关心怎样让重复的工作变简单。",
  "email": "",
  "socials": [
    {
      "label": "GitHub",
      "url": "https://github.com/youxin484"
    },
    {
      "label": "Bilibili",
      "url": "https://space.bilibili.com/26684524"
    }
  ],
  "intro": "拍短片、做动画，也写代码。\n这里收录了我的影像作品和自己开发的效率工具。",
  "credit": "https://vibefather.ai/t/engineering-tech-talk-slide-deck"
};

// 按数组顺序展示。新作品放在数组最前面，字段示例见 README.md。
// category 选 engineering（AI与工程）、game-3d（游戏与3D）或 video（影像）。
// featured: true 可选，取前 3 条置顶。featuredSummary 可单独写精选卡片摘要。
// tools 为技术栈，tags 为内容标签。两者均可用于搜索。
// 外链可写 github、demo 两个 URL，或 links: [{ label: "项目主页", url: "https://…" }]。
// sample: true 保留“示例”标识，换成真实作品时删掉此字段。
window.PORTFOLIO_WORKS = [
  {
    "id": "2026-12-06-turing-love",
    "category": "video",
    "featured": true,
    "title": "《图灵之恋》",
    "featuredSummary": "从分镜到成片，用 AI 工作流制作一部讲述人与 AI 关系的短片。",
    "description": "以 AI 与人的关系为题的短片，全流程工作流化生产，从分镜到成片由流水线驱动。",
    "date": "2026-12-06",
    "cover": "assets/covers/work-turing.jpg",
    "tags": [
      "短片",
      "AI 影像",
      "工作流"
    ],
    "tools": [
      "Gemini",
      "Claude",
      "DeepSeek",
      "After Effects"
    ],
    "videoType": "mp4",
    "videoUrl": "assets/videos/turing-love.mp4",
    "duration": "03:41"
  },
  {
    "id": "2026-11-29-dadadada-tenshi",
    "category": "video",
    "featured": true,
    "title": "《ダダダダ天使》DeepSeek 娘 × AI 模型拟人团",
    "featuredSummary": "重绘 MV 角色，拆解原片时间轴，让动作和字幕对齐节拍。",
    "description": "把原版 MV 的角色整组换成 DeepSeek 娘与 AI 模型拟人团：静态差分立绘重绘 + 原片时间轴逆向，字幕锐利、BPM 卡点零偏移。",
    "date": "2026-11-29",
    "cover": "assets/covers/work-dadadada.jpg",
    "tags": [
      "MV 二创",
      "角色重绘",
      "卡点"
    ],
    "tools": [
      "After Effects",
      "DeepSeek",
      "Codex 绘图"
    ],
    "videoType": "mp4",
    "videoUrl": "assets/videos/dadadada.mp4",
    "duration": "03:39"
  },
  {
    "id": "2026-11-16-fish-lunch-battle",
    "category": "video",
    "featured": true,
    "title": "《大肥鱼的午饭保卫战》· AI 娘小剧场 S01",
    "featuredSummary": "用 AI 生成画面、合成配音，剪出一场 29 秒的午饭争夺战。",
    "description": "AI 动画小剧场第一集，围绕一条蓝色大肥鱼的午饭展开的短篇故事。",
    "date": "2026-11-16",
    "cover": "assets/covers/work-fish-s01.jpg",
    "tags": [
      "AI 动画",
      "小剧场",
      "短篇"
    ],
    "tools": [
      "AI 视频生成",
      "配音合成",
      "剪辑"
    ],
    "videoType": "mp4",
    "videoUrl": "assets/videos/fish-s01.mp4",
    "duration": "00:29"
  },
  {
    "id": "2026-11-16-fish-cloud-canteen",
    "category": "video",
    "title": "《云端食堂：大肥鱼 vs 龙娘》· AI 娘小剧场 S12",
    "description": "小剧场第十二集，云端食堂里的正面交锋。",
    "date": "2026-11-16",
    "cover": "assets/covers/work-fish-s12.jpg",
    "tags": [
      "AI 动画",
      "小剧场",
      "短篇"
    ],
    "tools": [
      "AI 视频生成",
      "配音合成",
      "剪辑"
    ],
    "videoType": "mp4",
    "videoUrl": "assets/videos/fish-s12.mp4",
    "duration": "00:29"
  },
  {
    "id": "2026-12-03-city-night",
    "category": "video",
    "title": "《城市夜行》霓虹氛围短片",
    "description": "用 35mm 定焦拍摄的夜街氛围短片，尝试了一套新的达芬奇调色流程。",
    "date": "2026-12-03",
    "cover": "assets/covers/cover-01.svg",
    "tags": [
      "短片",
      "调色",
      "城市夜景"
    ],
    "tools": [
      "Premiere Pro",
      "DaVinci Resolve",
      "Sony A7M4"
    ],
    "videoType": "bilibili",
    "bvid": "BV1GJ411x7h7",
    "duration": "03:32",
    "sample": true
  },
  {
    "id": "2026-11-18-product-demo",
    "category": "video",
    "title": "产品演示动画 · 15s",
    "description": "为一款效率工具制作的产品演示动画，纯 AE 制作，含完整的动效规范。",
    "date": "2026-11-18",
    "cover": "assets/covers/cover-02.svg",
    "tags": [
      "Motion Graphics",
      "After Effects",
      "产品演示"
    ],
    "tools": [
      "After Effects",
      "Illustrator"
    ],
    "videoType": "mp4",
    "duration": "00:15",
    "sample": true,
    "sampleUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
  },
  {
    "id": "2026-10-26-navmesh-tool",
    "category": "game-3d",
    "title": "NavMesh 可视化调试工具",
    "description": "为团队开发的导航网格调试工具：实时高亮不可达区域，一键导出报告。",
    "date": "2026-10-26",
    "cover": "assets/covers/cover-03.svg",
    "tags": [
      "Unity",
      "编辑器扩展",
      "效率工具"
    ],
    "tools": [
      "C#",
      "Unity Editor",
      "IMGUI",
      "NavMesh"
    ],
    "images": [
      "assets/covers/cover-03.svg",
      "assets/covers/shot-01.svg"
    ],
    "content": "在项目迭代中，导航网格的不可达区域往往要等到跑图时才被发现，排查成本很高。\n\n这个工具会在编辑器内实时着色 NavMesh 的可行走区域与孤立岛屿，并把不可达多边形、断层高度等指标汇总成一份报告，帮助策划在烘焙阶段就完成修正。\n\n目前已在团队的两个项目中稳定使用，平均每次烘焙节省约 20 分钟的人工验证时间。",
    "links": [],
    "sample": true
  },
  {
    "id": "2026-09-12-live-subtitle",
    "category": "engineering",
    "title": "实时字幕桌面助手",
    "description": "基于 Whisper 的本地实时字幕工具，支持会议与游戏内的悬浮字幕显示。",
    "date": "2026-09-12",
    "cover": "assets/covers/cover-04.svg",
    "tags": [
      "Python",
      "Whisper",
      "桌面应用"
    ],
    "tools": [
      "Python",
      "faster-whisper",
      "PyQt6",
      "sounddevice"
    ],
    "images": [
      "assets/covers/cover-04.svg",
      "assets/covers/shot-02.svg"
    ],
    "content": "完全本地运行，不上传任何音频。使用 faster-whisper 做流式识别，延迟控制在 1 秒以内。\n\n字幕窗口支持置顶、透明度与字号调节，并可以把识别记录导出为 SRT / 纯文本。",
    "links": [],
    "sample": true
  }
];
