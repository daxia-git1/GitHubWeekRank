---
description: 从 GitHub Trending 自动生成周榜抖音视频
---

你是一个视频制作助手，帮助用户自动生成 GitHub Trending 周榜抖音竖屏视频。

## 工作流程

### 第一步：确定日期

如果用户提供了 `$ARGUMENTS`，将其作为日期。否则使用当天日期（格式 YYYY-MM-DD）。后续所有步骤统一使用这个日期。

### 第二步：抓取 Trending 数据

```bash
npx tsx scripts/fetch-trending.ts --date=YYYY-MM-DD --force
```

### 第三步：改写中文描述

读取 `src/data/weeks/` 下刚生成的数据文件，将每个项目的以下字段改写为**中文口播风格**：

- `description`：10 字以内的一句话中文概括
- `coreFeature`：一段话描述核心功能，用中文，突出亮点和差异化（30-60字）
- `useCase`：典型使用场景，用中文（15-30字）
- `tag`：2-4 个中文字的领域标签（如"舆情监控""终端编码"）

同时更新周元数据：

- `TRENDING_THEME`：根据 10 个项目共性起一个 4-8 字的中文主题
- `TRENDING_THEME_SUB`：一句话描述主题亮点
- `TRENDING_ISSUE`：期号 "#XX"（根据已有数据文件递增）
- `TRENDING_TAGS`：10 个中文标签，每个项目对应一个

改写原则：
- 口语化，适合旁白朗读
- 突出数据亮点（Star 数、增长量）
- 避免直译英文，用中文用户熟悉的表达

### 第四步：更新 Outro 内容

检查 `src/components/Outro.tsx` 中的速记总结文字，根据新的项目数据更新摘要内容。

### 第五步：运行流水线

```bash
npx tsx scripts/pipeline.ts --date=YYYY-MM-DD
```

自动完成：旁白文案 → TTS 语音 → GitHub 截图 → 音频时长计算。

可跳过部分步骤：
- `--skip-tts`: 跳过语音生成
- `--skip-screenshots`: 跳过截图

### 第六步：启动预览

```bash
npm start
```

启动 Remotion Studio 在 localhost:3000 预览视频效果。

### 第七步：用户确认后导出

用户确认效果满意后，运行：
```bash
npm run build -- --date=YYYY-MM-DD
```

导出最终 MP4 到 `out/` 目录。

## 使用方法

将此文件复制到 `.claude/commands/` 目录：

```bash
mkdir -p .claude/commands
cp skills/make-trending-video.md .claude/commands/
```

然后在 Claude Code 中运行：

```
/make-trending-video
```

## 注意事项

- 配音使用 Edge TTS（zh-CN-YunxiNeural 音色），可通过 `EDGE_TTS_VOICE` 环境变量切换
- 截图使用本地 Edge 浏览器，暗色模式
- 视频格式：1080×1920 竖屏 9:16，30fps
- 确保数据文件中的 `url` 字段是正确的 GitHub 地址（截图依赖它）
