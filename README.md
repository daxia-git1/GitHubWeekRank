# GitHubWeekRank

将每周 GitHub Trending Top 10 自动生成带配音、截图、动效的抖音竖屏视频（1080x1920 / 30fps）。

## 快速开始

### 1. 安装

```bash
git clone https://github.com/daxia-git1/GitHubWeekRank.git
cd GitHubWeekRank
npm install
```

需要：[Node.js](https://nodejs.org/) 18+、[ffmpeg](https://ffmpeg.org/)、[Edge 浏览器](https://www.microsoft.com/edge)

### 2. 一键生成

```bash
npm run pipeline
```

自动完成：抓取 GitHub Trending → 生成旁白 → TTS 语音 → GitHub 截图 → 帧时长计算。

首次运行后建议检查 `src/data/weeks/` 下生成的数据文件，手动完善 `coreFeature`、`useCase` 等描述字段，然后重新运行 `npm run pipeline -- --skip-screenshots` 更新语音。

### 3. 预览 & 导出

```bash
npm start
```

打开 Remotion Studio 预览，点右上角 **Render** 按钮导出 MP4。

## 6 套主题

CyberTech / NeoBrutal / RetroTerm / Aurora / Ocean / Sakura

在 Remotion Studio 右侧面板的 `themeId` 下拉框切换。

## Claude Code 用户

将 `skills/make-trending-video.md` 复制到 `.claude/commands/` 目录，然后运行：

```
/make-trending-video 2026-06-21.md
```

Claude 会自动解析数据、生成周数据文件、运行流水线、启动预览。

## 技术栈

[Remotion](https://www.remotion.dev/) · [Edge TTS](https://github.com/nicekid1/msedge-tts) · [Puppeteer](https://pptr.dev/) · TypeScript · Zod

## License

MIT
