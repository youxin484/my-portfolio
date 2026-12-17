# 抽刀断水水水仙 · 个人作品集

[查看网站](https://my-portfolio-chh.pages.dev/) · [查看精选项目](https://my-portfolio-chh.pages.dev/#works)

这个仓库的根目录就是 Cloudflare Pages 的发布目录。HTML、CSS 和普通 JavaScript 直接运行，无需安装依赖或执行构建。本站保留终端风格的深浅主题、取景框动效、网格与列表视图及作品详情分享。

## 简历直达地址

| 方向 | 网址 |
| --- | --- |
| 全部作品，含精选 | https://my-portfolio-chh.pages.dev/#works |
| AI与工程 | https://my-portfolio-chh.pages.dev/?category=engineering#works |
| 游戏与3D | https://my-portfolio-chh.pages.dev/?category=game-3d#works |
| 两类技术项目 | https://my-portfolio-chh.pages.dev/?category=tech#works |
| 影像 | https://my-portfolio-chh.pages.dev/?category=video#works |

- 接受 `?category=` 和 `?tab=` 两种写法。优先采用有效的 `category`，其次是有效的 `tab`。无法识别时回到全部。
- `tech` 同时选中 AI与工程和游戏与3D，作品数据中只填写具体分类。
- 非 `all` 的有效参数会定位到作品区。`?category=all` 从首页开始，`?category=all#works` 直接展示精选。
- 手动切换分类时更新当前地址，保留其他查询参数。切回全部会移除 `category` 和 `tab`。搜索词只保留在当前页面。
- 弹窗的“复制链接”可分享具体作品，例如 [《图灵之恋》](https://my-portfolio-chh.pages.dev/#w-2026-12-06-turing-love)。请保持已发布的 `id` 不变。
- 技术项目包括 ktv-pipeline、song-mms-aligner、3895、Blender 三渲二管线和 [Jamie 角色 Mod](https://my-portfolio-chh.pages.dev/?category=game-3d#w-2026-12-jamie-mod)。

## 项目封面

- [《DEMON'S SHOT》换角 PV](https://my-portfolio-chh.pages.dev/?category=video#w-2026-12-demons-shot-jamie) 使用 [B 站投稿](https://www.bilibili.com/video/BV1oNCRzzEHq/) 的横版封面与 V7 全曲成片。站内播放 `assets/videos/demons-shot-jamie-full.mp4`，时长 04:22，保留 720p、24 fps 和 AAC 立体声。只提交小于 22 MB 的网页播放版。
- Jamie 角色 Mod 使用 [Nexus Mods 发布页](https://www.nexusmods.com/drunkengoddessreflux/mods/64) 的合成演示图，保存为 `assets/covers/jamie-mod.webp`。以后换成实机截图时，更新 `cover` 并移除 `coverLabel`。
- ktv-pipeline 和 song-mms-aligner 使用 16∶9 管线架构与声学对齐示意图。两者均提供开源代码和 [B 站对齐成片](https://space.bilibili.com/3747573389070018) 链接，song-mms-aligner 还提供 HuggingFace 权重。
- 3895 使用 Unity PlayMode 的实机截图。起始房间为封面，详情图集按起始房间、冰面机关、祭坛、精英守卫、通关的顺序展示。五张图均为 960×540 无损 WebP。
- [Blender 三渲二管线](https://my-portfolio-chh.pages.dev/?category=game-3d#w-2026-12-blender-eevee-next) 保留铃的卡片封面。详情默认循环播放 Taila 的 360° 旋风踢（4 秒、1080p、24 fps、H.264 faststart），以第 49 帧为海报。关键帧图先显示 WebP 预览，大图的「原图」链接打开 2736×3092 PNG。模型 [Taila – Original Work](https://sketchfab.com/3d-models/taila-original-work-8ae231b61fc34827be30e2a1edc5b811) 由 [Partaevil](https://sketchfab.com/Partaevil) 创作，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。演示调整了动作、服装接缝、绑定、材质、灯光和镜头。
- 「光照对比」保留 18 秒无声演示，以 35 mm 全身、65 mm 近景依次展示安比、铃和星见雅，左侧为棚拍光，右侧为霓虹夜景。图集另有六张 65 mm 人像，每张为 1440×1620 WebP。角色来自 miHoYo《绝区零》，模型由观海子制作。两段均为非商业技术演示。

## 添加作品

把封面放入 `assets/covers/`，视频放入 `assets/videos/` 或使用外部视频源。编辑 [works.js](./works.js) 中的 `window.PORTFOLIO_WORKS` 数组。按数组顺序展示，新作可以放到最前面。每个对象之间用逗号分隔。

### 技术项目模板

```js
{
  id: "my-workflow",
  category: "engineering",
  title: "项目名称",
  description: "概括解决的问题、个人职责和成果。",
  date: "2026-12-17",
  cover: "assets/covers/my-workflow.webp",
  featured: true,
  featuredSummary: "精选卡片上的简短介绍，可省略。",
  tags: ["Python", "FFmpeg", "测试", "CI"],
  tools: ["Python", "FFmpeg", "pytest", "GitHub Actions"],
  images: ["assets/covers/my-workflow.webp", "assets/covers/step-2.webp"],
  content: "项目背景与个人工作。\n\n实现细节和可验证的结果。",
  github: "https://github.com/your-account/your-repo",
  demo: "https://example.com/",
  links: [{ label: "文档", url: "https://example.com/docs" }]
}
```

### 影像模板

```js
{
  id: "my-short-film",
  category: "video",
  title: "影片标题",
  description: "影片简介与个人分工。",
  date: "2026-12-17",
  cover: "assets/covers/my-film.jpg",
  tags: ["短片", "动画"],
  tools: ["After Effects"],
  duration: "01:20",
  videoType: "mp4",
  videoUrl: "assets/videos/my-film.mp4"
}
```

### 字段规则

| 字段 | 用法 |
| --- | --- |
| `id` | 唯一且稳定。建议使用小写英文、数字和短横线。 |
| `category` | 选 `engineering`、`game-3d`、`video` 之一。兼容原来的 `type: "project"` 和 `type: "video"`，分别按 AI与工程和影像处理。 |
| `title`、`description`、`date`、`cover` | 标题、简介、YYYY-MM 或 YYYY-MM-DD 字符串和 16∶9 封面相对路径。 |
| `featured` | 可选。设置为布尔值 `true`，按顺序取前 3 条。精选作品也在下方完整列表中展示，统计只计一次。 |
| `featuredSummary` | 只在精选区使用的摘要。留空则使用 `description`。 |
| `tools`、`tags` | 两者都参与搜索。技术项目在 `tools` 填完整技术栈，在 `tags` 填 4 个精简标签供窄卡片使用。卡片最多显示 5 项，详情页保留全部工具。 |
| `github`、`demo`、`links` | 可选的 HTTP(S) 完整网址。`links` 可自定义多个按钮，窄屏文案可填 `shortLabel`。重复地址自动合并。无地址时不生成按钮。 |
| `content`、`images` | 详情正文和可放大的截图。仅图文作品未填截图时使用封面。 |
| `gallery` | 图片路径数组，也可写成 `[{ src: "assets/covers/example.webp", caption: "安比 · 棚拍光" }]`。优先于 `images`，与本地 `videoUrl` 一起配置时，详情提供「演示视频 / 渲染图集」切换。 |
| 视频来源 | MP4 填 `videoUrl`，Bilibili 填 `bvid`，YouTube 填 `youtubeId`。未发布时省略来源字段，详情展示可放大的封面或图集。 |
| `duration`、`poster` | 可选。时长角标和 MP4 海报，未填海报时使用封面。 |
| `videoLabel`、`muted`、`loop`、`alternateVideos` | 可选。播放按钮名称、静音与循环开关。备选视频数组使用各自的 `videoUrl`、`videoLabel` 和播放选项，点击时才加载。 |
| `galleryLabel`、`credits` | 图集入口名称及仅在详情显示的署名链接数组。图集条目可填 `original` 指向大图原件。 |
| `coverLabel` | 可选的封面角标，如“合成演示”。卡片、详情和大图只在展示这张封面时显示角标。 |

## 维护与预览

- [index.html](./index.html) 保存页面结构、页面元数据和内联图标。
- [style.css](./style.css) 保存配色、布局、响应式规则和动效。[assets/fonts.css](./assets/fonts.css) 引用同目录下的字体文件。
- [app.js](./app.js) 负责渲染、分类、搜索、地址同步、主题、视图和详情交互。
- [works.js](./works.js) 顶部的 `PORTFOLIO_CONFIG` 保存昵称、身份、介绍、邮箱、社交账号和模板署名。修改昵称或职业时，一并检查 HTML 中的静态标题和描述。
- [THIRD-PARTY-NOTICES.txt](./THIRD-PARTY-NOTICES.txt) 保留字体和图标等第三方许可。

可直接打开 `index.html`。要完整测试地址栏、分享和内嵌视频，请在仓库根目录运行本地 HTTP 服务。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

打开 [本地首页](http://127.0.0.1:8080/) 或 [技术项目](http://127.0.0.1:8080/?tab=tech#works)。输入关键词会同步更新全部分类的计数。空格分隔的多个词需要全部匹配。搜索中或非全部分类下隐藏精选，清空条件后恢复。

按 `/` 聚焦搜索，按 `Esc` 清空搜索或关闭当前弹窗。左右方向键在详情中切换作品，在媒体切换按钮上切换视频和图集，在渲染图缩略图或大图中切换图片。切到图集会暂停播放，返回时保留进度和此前的播放状态。主题和视图偏好分别使用 `portfolio.theme.v1` 和 `portfolio.view.v1`，禁用浏览器存储时仍可使用。

## 发布

GitHub 仓库为 `youxin484/my-portfolio`，生产分支为 `main`。Cloudflare Pages 项目为 `my-portfolio`，框架预设选 None，构建命令留空，输出目录为仓库根目录 `/`。提交并推送变更后，Git 集成会自动发布。日常更新作品时只需提交实际改动过的数据和媒体文件。

仅 Jamie 完整版使用 Pages Function 响应视频进度条的 HTTP Range 请求。其他路径仍由 Pages 静态托管。[`_redirects`](./_redirects) 将旧短片地址转到完整版。若更改视频文件名，请同步修改跳转目标、`works.js`、[`_routes.json`](./_routes.json) 和 [函数文件名](./functions/assets/videos/demons-shot-jamie-full.mp4.js)。可在仓库根目录用 `npx wrangler pages dev .` 测试分段播放。

```sh
git add works.js assets/covers assets/videos
git diff --cached --stat
git commit -m "更新作品集"
git push origin main
```
