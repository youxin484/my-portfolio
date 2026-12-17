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
// tools 为完整技术栈，技术项目可用 tags 提供 4 个短标签。两者均可用于搜索。
// 以 -diagram.webp 结尾的临时封面会显示“管线示意图”，换成实机帧时使用普通文件名。
// 外链可写 github、demo 两个 URL，或 links: [{ label: "项目主页", url: "https://…" }]。
// coverLabel 可选，指定封面角标。可在卡片、详情和大图中标明合成演示。
// gallery 可填图片路径或带 src、caption 的对象。与本地 videoUrl 同时填写时，可在详情中切换。
window.PORTFOLIO_WORKS = [
  {
    "id": "2026-12-demons-shot-jamie",
    "category": "video",
    "featured": false,
    "title": "《DEMON'S SHOT》× 街霸6 Jamie ·《酒鬼女神的酒诡》主题曲换角 PV",
    "description": "《DEMON'S SHOT》换角手书 PV 完整版。从 Q 版舞步到金焰特写，Jamie 的动作与英文歌词逐拍呼应。",
    "date": "2026-12",
    "cover": "assets/covers/demons-shot-jamie.webp",
    "coverLabel": "完整版",
    "videoType": "mp4",
    "videoUrl": "assets/videos/demons-shot-jamie-full.mp4",
    "duration": "04:22",
    "tags": [
      "2D 手书",
      "After Effects",
      "逐帧动画",
      "AI 辅助管线"
    ],
    "tools": [
      "2D 手书",
      "After Effects",
      "逐帧动画",
      "AI 辅助管线"
    ],
    "content": "为 Jamie 制作 14 组去重 2D 逐帧动画（290 帧），完成绿幕抠像与零绿溢（green_spill_px == 0）RGBA 处理。\n\n高潮段在 After Effects 2022 中用 136 个图层合成，从 Q 版舞蹈切到大透视的 CA / SA2 特写，按原版一拍三、一拍四的节奏校准动作。\n\n全曲沿用原版运镜，逐镜补全被角色遮挡的歌词与装饰笔画。片尾循环播放 8 张白线小杰米原画。全片共 6,276 帧，24 fps。",
    "links": []
  },
  {
    "id": "2026-12-jamie-mod",
    "category": "game-3d",
    "featured": false,
    "title": "《酒鬼女神的酒诡》× 街霸6 Jamie 角色 Mod",
    "description": "为独立游戏《酒鬼女神的酒诡》制作的 Jamie 替换 Mod，完成多组 2D 逐帧精灵资产重绘、去绿溢透明通道处理与游戏内实装。",
    "date": "2026-12",
    "cover": "assets/covers/jamie-mod.webp",
    "coverLabel": "合成演示",
    "tags": [
      "游戏 Mod",
      "2D 逐帧",
      "Sprite",
      "资源替换"
    ],
    "tools": [
      "游戏 Mod",
      "2D 逐帧动画",
      "Sprite 管线",
      "资源替换"
    ],
    "content": "将对局、探索和计分板旁的角色替换为 Jamie，重绘对话口型，并为第一人称举杯和饮酒动作换上酒葫芦与白手套。\n\n统一 Q 版日常态与高张力爆发态两套画风，对逐帧精灵图去重，导出无绿边的 RGBA 贴图。\n\n剧情更新新增 147 张动作贴图、18 张剧情插图、8 张结局缩略图、3 张场景画作和 8 段视频。\n\n完成游戏资源打包，在实机上验证角色动作并校准帧节奏。",
    "links": [
      {
        "label": "Nexus Mods",
        "url": "https://www.nexusmods.com/drunkengoddessreflux/mods/64"
      }
    ]
  },
  {
    "id": "2026-12-ktv-pipeline",
    "category": "engineering",
    "featured": true,
    "title": "ktv-pipeline · 自动化双轨 KTV 歌词视频与发布管线",
    "description": "开源 0-Token 歌词获取、声学对齐渲染到 B 站防重发布的一体化工程管线，350 项测试与 CI 全绿。",
    "date": "2026-12",
    "cover": "assets/covers/ktv-pipeline.webp",
    "tags": [
      "Python",
      "PyTorch",
      "ASR/DSP",
      "CI"
    ],
    "tools": [
      "Python",
      "PyTorch",
      "ASR / DSP",
      "GitHub Actions",
      "350 Pytest"
    ],
    "content": "5 级 0-Token 歌词漏斗（LRCLIB / 网易云 / CC 字幕 / 本地 Qwen3-ASR / Whisper 兜底）\n\n集成自研 Dual-Head 声学对齐与 F0 持续尾音延展，支持独立双语字幕轨与零重叠校验\n\n内置反魔改音频拦截、缓存 LRU/TTL 清理、B 站发布防重与稿件状态审计\n\nMIT 开源发布（v5.1.0），GitHub Actions Ubuntu Python 3.12 CI 全绿，350 项 pytest 单元测试通过",
    "github": "https://github.com/youxin484/ktv-pipeline",
    "links": [
      {
        "label": "Demo · B站成片",
        "url": "https://space.bilibili.com/3747573389070018"
      }
    ]
  },
  {
    "id": "2026-12-song-mms-aligner",
    "category": "engineering",
    "featured": false,
    "title": "song-mms-aligner · 自研歌声强制对齐模型（开源权重）",
    "description": "面向歌声场景微调训练的 Dual-Head MMS_FA 字幕对齐模型，公开发布日语与多语种权重，解决歌唱拖音与节拍漂移问题。",
    "date": "2026-12",
    "cover": "assets/covers/song-mms-aligner.webp",
    "tags": [
      "PyTorch",
      "MMS_FA",
      "微调",
      "HF"
    ],
    "tools": [
      "PyTorch",
      "MMS_FA",
      "模型微调",
      "HuggingFace",
      "歌声对齐"
    ],
    "content": "基于 MMS_FA 架构自研训练 Dual-Head 歌声强制对齐模型，针对歌声长音、伴奏干扰与语速变化做专项优化\n\n在 HuggingFace 公开发布两套带 SHA256 校验的生产权重：song-mms-v5-ja.pt（日语默认）与 song-mms-v4.pt（中文/英文/兜底）\n\n结合 F0 谐波持续尾音延展算法，在多首真实 MV（415+ 行歌词）上通过零告警验证，直接驱动 KTV 逐字卡拉 OK 渲染",
    "links": [
      {
        "label": "HuggingFace",
        "url": "https://huggingface.co/xin33468/song-mms-aligner"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/youxin484/ktv-pipeline"
      },
      {
        "label": "Demo · B站对齐成片",
        "shortLabel": "B站成片",
        "url": "https://space.bilibili.com/3747573389070018"
      }
    ]
  },
  {
    "id": "2026-12-unity-3895",
    "category": "game-3d",
    "featured": true,
    "title": "3895 · Unity 6 2D 像素类银河城可玩原型",
    "description": "基于 Unity 6 与 URP 2D 构建的像素完美类银河城 Demo，包含完整 5 房间探索战斗闭环与 PlayMode 自动化测试。",
    "date": "2026-12",
    "cover": "assets/covers/unity-3895.webp",
    "tags": [
      "Unity 6",
      "C#",
      "URP 2D",
      "PlayMode"
    ],
    "tools": [
      "Unity 6",
      "C#",
      "URP 2D",
      "Cinemachine",
      "PlayMode 测试"
    ],
    "images": [
      "assets/covers/unity-3895.webp",
      "assets/covers/unity-3895-frost.webp",
      "assets/covers/unity-3895-altar.webp",
      "assets/covers/unity-3895-guard.webp",
      "assets/covers/unity-3895-clear.webp"
    ],
    "content": "严格 480×270 参考分辨率与 PPU=16 像素完美管线，内置资源导入后处理与像素规范校验脚本\n\n完整平台动作手感（土狼时间、跳跃缓冲、可变跳高、顿帧与震屏反馈）与 4 类敌人/机关/捷径/存档闭环\n\n关卡可达性静态校验 100% 通过，7/7 Unity PlayMode 自动化测试通过并自动产出实机截图",
    "links": []
  },
  {
    "id": "2026-12-blender-eevee-next",
    "category": "game-3d",
    "featured": false,
    "title": "Blender 4.2 EEVEE Next 风格化三渲二渲染管线",
    "description": "用一记 360° 高位旋风踢，测试高速转身时的面部切影、轮廓亮边与跟焦。另附三角色双光照对比。",
    "date": "2026-12",
    "cover": "assets/covers/blender-eevee-next.webp",
    "videoType": "mp4",
    "videoLabel": "旋风踢",
    "videoUrl": "assets/videos/A_taila_spinkick_cine.mp4",
    "poster": "assets/covers/taila-spinkick-f49.webp",
    "muted": true,
    "loop": true,
    "duration": "00:04",
    "alternateVideos": [
      {"videoLabel": "光照对比", "videoUrl": "assets/videos/blender-eevee-next.mp4", "duration": "00:18", "muted": true}
    ],
    "galleryLabel": "关键帧与图集",
    "gallery": [
      { "src": "assets/covers/taila-keyframes.webp", "original": "assets/covers/A_taila_spinkick_cine_keyframes.png", "caption": "Taila · 电影镜头与水平机位" },
      { "src": "assets/covers/eevee-anby-studio.webp", "caption": "安比 · 棚拍光" },
      { "src": "assets/covers/eevee-belle-studio.webp", "caption": "铃 · 棚拍光" },
      { "src": "assets/covers/eevee-miyabi-studio.webp", "caption": "星见雅 · 棚拍光" },
      { "src": "assets/covers/eevee-anby-neon.webp", "caption": "安比 · 霓虹夜景" },
      { "src": "assets/covers/eevee-belle-neon.webp", "caption": "铃 · 霓虹夜景" },
      { "src": "assets/covers/eevee-miyabi-neon.webp", "caption": "星见雅 · 霓虹夜景" }
    ],
    "tags": [
      "Blender",
      "EEVEE",
      "SDF",
      "Python"
    ],
    "tools": [
      "Blender 4.2",
      "EEVEE Next",
      "Cel Shading",
      "Face SDF",
      "Python"
    ],
    "content": "三段式电影运镜从 45 mm 缓推起势，切至 28 mm 低机位弧形绕拍。第 49 帧踢至顶点，前后两帧减速并加入微震，落地后以 58 mm 半身定格。f/3.6 浅景深跟随头部和躯干。\n\nFace SDF 随转身完成全周动态切影。屏幕空间亮边通过深度差提取轮廓并抑制闪烁，配合自适应描边、四通道 LightMap、八行 Ramp LUT 和 MatCap。支持 VMD、FBX 与 Pose JSON 动作批量渲染。\n\n切到「光照对比」，可同步查看棚拍光和霓虹夜景下的全身与近景。三角色共测试 864 帧，1080p、24 fps。\n\n非商业技术演示。Taila 模型由 Partaevil 创作，按 CC BY 4.0 使用，调整了动作、服装接缝、绑定、材质、灯光与镜头。光照对比中的安比、铃和星见雅来自 miHoYo《绝区零》，模型制作由观海子完成。",
    "credits": [
      {"label":"Taila – Original Work · Partaevil", "url":"https://sketchfab.com/3d-models/taila-original-work-8ae231b61fc34827be30e2a1edc5b811"},
      {"label":"CC BY 4.0", "url":"https://creativecommons.org/licenses/by/4.0/"}
    ],
    "links": []
  },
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
    "featured": false,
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
    "featured": false,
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
    "featured": false,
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
  }
];
