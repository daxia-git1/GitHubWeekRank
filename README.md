# GitHubWeekRank

将每周 GitHub Trending Top 10 自动生成带配音、截图、动效的抖音竖屏视频（1080x1920 / 30fps）。

<p align="center">
  <img src="docs/example-1.gif" width="300" />
  <img src="docs/example-2.gif" width="300" />
</p>

## 安装

```bash
git clone https://github.com/daxia-git1/GitHubWeekRank.git
cd GitHubWeekRank
npm install
```

需要：[Node.js](https://nodejs.org/) 18+、[ffmpeg](https://ffmpeg.org/)、[Edge 浏览器](https://www.microsoft.com/edge)

## 使用方式

### 方式一：Claude Code（推荐，全自动）

将 `skills/make-trending-video.md` 复制到 `.claude/commands/`，然后运行：

```
/make-trending-video
```

AI 自动完成：抓取数据 → 中文口播改写 → 旁白 → TTS → 截图 → 预览。

### 方式二：命令行手动

```bash
npm run pipeline
```

自动完成：抓取 GitHub Trending → 生成旁白 → TTS 语音 → GitHub 截图 → 帧时长计算。

自动抓取的项目描述为英文原文，需手动编辑 `src/data/weeks/` 下的数据文件，将 `coreFeature`、`useCase` 等字段改写为中文，然后重新运行 `npm run pipeline -- --skip-screenshots`。

## 预览 & 导出

```bash
npm start
```

打开 Remotion Studio 预览，点右上角 **Render** 按钮导出 MP4。

## 6 套主题

CyberTech / NeoBrutal / RetroTerm / Aurora / Ocean / Sakura

在 Remotion Studio 右侧面板的 `themeId` 下拉框切换。

## 技术栈

[Remotion](https://www.remotion.dev/) · [Edge TTS](https://github.com/nicekid1/msedge-tts) · [Puppeteer](https://pptr.dev/) · TypeScript · Zod

## License

本项目基于 [MIT](LICENSE) 协议 开源，这是主流开源协议中最 Open 的协议。