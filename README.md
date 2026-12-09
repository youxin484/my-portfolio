# my-portfolio · 个人作品集

纯静态、零构建的暗黑极简作品集网站，用于长期高频更新视频作品与自制项目。

- **零构建**：没有 `npm install`、没有打包步骤，本地双击 `index.html` 即可预览
- **push 即上线**：GitHub 仓库关联 Cloudflare Pages 后，每次 `git push` 自动部署
- **数据与页面分离**：日常更新只改 `works.js` 一个文件
- **三种视频源**：MP4 直链（Cloudflare R2 等）/ B站 BV 号 / YouTube 视频 ID
- **功能完整**：分类筛选、实时搜索、网格 / 列表视图、收藏（localStorage）、弹窗预览、大图查看、键盘快捷键（`Esc` / `←` / `→`）、邮箱一键复制 Toast
- **响应式**：桌面端与手机端自适应，无横向滚动条

---

## 目录结构

```
my-portfolio/
├── index.html            # 主页面结构
├── style.css             # 暗黑极简响应式样式
├── works.js              # ★ 站点配置 + 作品数据（日常只改这个文件）
├── app.js                # 筛选 / 搜索 / 弹窗 / 收藏等交互逻辑
├── assets/
│   ├── favicon.svg
│   └── covers/           # 作品封面图（16:9），预置 SVG 占位封面
│       ├── cover-01.svg ~ cover-04.svg
│       └── shot-01.svg / shot-02.svg   # 项目截图占位图
├── .gitignore
└── README.md
```

---

## 本地预览

直接双击 `index.html` 即可（数据通过 `window.PORTFOLIO_CONFIG` / `window.PORTFOLIO_WORKS` 挂在全局，而不是 `fetch` JSON，因此 `file://` 打开不会触发 CORS 报错）。

如需更接近线上环境的本地服务器（可选）：

```bash
# Python
python -m http.server 8080
# 或 Node
npx serve .
```

然后访问 `http://localhost:8080`。

---

## `works.js` 字段说明

文件顶部 `window.PORTFOLIO_CONFIG` 是站点配置，下方 `window.PORTFOLIO_WORKS` 是作品数组，**数组顺序 = 页面展示顺序，新作品请插到最前面**。

### 站点配置 `PORTFOLIO_CONFIG`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | string | 站点名称（左上角、首页大标题、浏览器标签） |
| `role` | string | 职业 / 副标题，留空则隐藏 |
| `bio` | string | 首页简介，空行分段 |
| `email` | string | 联系邮箱，首页按钮点击一键复制，留空则隐藏按钮 |
| `socials` | array | 社媒链接 `[{ label, url }]`，顺序即展示顺序，可删除 |

### 作品通用字段（每条作品必填 / 常用）

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | ✅ | 唯一 ID，用于收藏记录与分享链接（`#w-你的ID`）。建议「日期-英文短名」，发布后不要修改 |
| `type` | `"video"` \| `"project"` | ✅ | 作品类型：视频 / 项目 |
| `title` | string | ✅ | 标题 |
| `description` | string | ✅ | 一句话简介，显示在卡片与弹窗 |
| `date` | string | 建议 | 发布日期 `YYYY-MM-DD` |
| `cover` | string | ✅ | 封面图相对路径，如 `assets/covers/xxx.jpg`，建议 16:9 |
| `tags` | string[] | 可选 | 标签，参与搜索 |
| `tools` | string[] | 可选 | 工具 / 技术栈，参与搜索，弹窗内以芯片展示 |

### 视频作品字段（`type: "video"`）

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `videoType` | `"mp4"` \| `"bilibili"` \| `"youtube"` | 播放源类型，三选一 |
| `videoUrl` | string | `mp4` 时填写：直链地址（如 Cloudflare R2 的 `.mp4` 公开链接） |
| `bvid` | string | `bilibili` 时填写：BV 号，如 `BV1xx411c7mD` |
| `youtubeId` | string | `youtube` 时填写：视频 ID（链接 `v=` 后面那段） |
| `duration` | string | 卡片右下角时长角标，如 `"03:24"` |
| `poster` | string | 可选：`mp4` 播放前的封面，留空则使用 `cover` |

三种播放源的渲染方式：

- `mp4` → `<video controls playsinline preload="metadata" poster="…">`
- `bilibili` → 响应式 16:9 的 `player.bilibili.com` `<iframe>`
- `youtube` → 响应式 16:9 的 `youtube-nocookie.com/embed` `<iframe>`

### 项目作品字段（`type: "project"`）

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `images` | string[] | 高清大图，第一张作为弹窗主图；弹窗内可点击放大，多张时可用 `←` `→` 切换 |
| `content` | string | 项目详细介绍，空行分段；不填则显示 `description` |
| `links` | `{ label, url }[]` | 外链按钮（源码 / 在线体验等）；留空 `[]` 时按钮区域自动隐藏 |

### 单条模板（复制到数组最前面后修改）

```js
{
  id: "2026-12-09-my-new-work",            // 唯一 ID
  type: "video",                           // "video" | "project"
  title: "作品标题",
  description: "一句话简介",
  date: "2026-12-09",
  cover: "assets/covers/cover-01.svg",
  tags: ["标签1", "标签2"],
  tools: ["After Effects", "Premiere Pro"],

  // 仅视频作品：videoType 三选一
  videoType: "mp4",                        // "mp4" | "bilibili" | "youtube"
  videoUrl: "https://xxx.r2.cloudflarestorage.com/bucket/video.mp4",
  bvid: "BV1xx411c7mD",
  youtubeId: "dQw4w9WgXcQ",
  duration: "03:24",
  poster: "",

  // 仅项目作品
  images: ["assets/covers/cover-03.svg", "assets/covers/shot-01.svg"],
  content: "项目详细介绍，空行分段。",
  links: [{ label: "查看源码", url: "https://github.com/you/repo" }],
}
```

---

## 日常更新流程（3 步）

1. **放封面**：把 16:9 封面图放进 `assets/covers/`（建议宽度 1600px 左右，jpg / png / webp 均可）
2. **加记录**：打开 `works.js`，复制「单条模板」粘贴到 `PORTFOLIO_WORKS` 数组**最前面**，填好字段（视频作品只需填对应 `videoType` 的那一项地址）
3. **提交上线**：

```bash
git add .
git commit -m "add: 作品标题"
git push
```

推送后 Cloudflare Pages 会在约 1 分钟内自动完成部署。

其他小贴士：

- 想改站点名、简介、邮箱、社媒：改 `works.js` 顶部的 `PORTFOLIO_CONFIG`
- 想改配色：改 `style.css` 顶部的 `:root` CSS 变量（`--bg`、`--surface`、`--accent` 等）
- 分享某个作品：打开该作品的弹窗后，地址栏会变成 `#w-作品ID`，直接复制链接即可
- 收藏与视图偏好保存在访客浏览器的 `localStorage` 中（键名 `portfolio.favorites.v1` / `portfolio.view.v1`）

---

## GitHub 关联 Cloudflare Pages 自动部署

### 第 1 步：把项目推送到 GitHub

在 GitHub 新建一个空仓库（例如 `my-portfolio`，不要勾选 README / .gitignore），然后在项目目录执行：

```bash
git remote add origin https://github.com/<你的用户名>/my-portfolio.git
git push -u origin main
```

### 第 2 步：在 Cloudflare Pages 连接仓库

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → 左侧 **Workers & Pages** → **Create** → 选择 **Pages** 标签 → **Connect to Git**
2. 首次使用需授权 GitHub：点击 **Connect GitHub**，选择账号并允许访问 `my-portfolio` 仓库（可只授权指定仓库）
3. 选中 `my-portfolio` 仓库，点击 **Begin setup**
4. 构建配置按以下填写：

   | 配置项 | 填写内容 |
   | --- | --- |
   | Production branch | `main` |
   | Framework preset | `None`（无） |
   | Build command | **留空**（零构建） |
   | Build output directory | `/`（根目录） |

5. 点击 **Save and Deploy**，等待约 1 分钟即可通过 `https://my-portfolio.pages.dev` 访问

### 第 3 步：之后每次更新

只要 `git push` 到 `main`，Cloudflare Pages 会自动重新部署；推送到其他分支 / Pull Request 时会生成预览地址，方便先预览再合并。

### 可选：绑定自定义域名

在 Pages 项目 → **Custom domains** → **Set up a custom domain**，输入你的域名并按提示添加 DNS 记录（域名在 Cloudflare 上时自动完成），即可启用 HTTPS。

---

## 常见问题

**Q：封面不显示？**
检查 `cover` 路径是否与 `assets/covers/` 中的文件名完全一致（区分大小写）。

**Q：B站 / YouTube 视频不显示？**
确认 `videoType` 与所填字段匹配（`bilibili` 填 `bvid`，`youtube` 填 `youtubeId`），且视频允许 embedding。

**Q：MP4 视频加载慢？**
建议把视频存到 Cloudflare R2 并通过自定义域名开放访问，或使用 B站 / YouTube 托管；`preload="metadata"` 已确保打开弹窗时只加载元数据。

**Q：关闭弹窗后视频还在播放？**
不会。关闭时会自动暂停 `<video>` 并清空 `<iframe>` 的地址。

**Q：收藏丢了？**
收藏保存在当前浏览器的 `localStorage`，换浏览器 / 无痕模式 / 清理缓存后会丢失，这是预期行为。
