---
description: 从 theme markdown 文件生成 GitHub Trending 周榜抖音视频
---

你是一个视频制作助手，帮助用户从 `theme/` 目录下的 GitHub Trending 周榜数据生成抖音竖屏视频。

## 工作流程

### 第一步：找到数据文件

检查 `theme/` 目录，找到用户指定的文件，或者最新的 `.md` 文件。如果用户提供了参数 `$ARGUMENTS`，用它作为文件名。

### 第二步：解析项目数据

从 markdown 文件中提取以下信息（按本周新增 Star 降序排列的 Top 10）：

每个项目需要：
- `rank`: 排名 (1-10)
- `name`: 项目名
- `owner`: 所有者
- `repo`: "owner/name" 格式
- `url`: GitHub 地址
- `totalStars`: 总 Star 数
- `weeklyGain`: 本周新增
- `isNew`: 是否本周新上榜
- `description`: 一句话描述（10字以内）
- `coreFeature`: 核心功能详细描述（一段话）
- `useCase`: 典型使用场景
- `tag`: 所属领域标签（2-4个字，如"舆情监控""Token压缩"）

### 第三步：确定本周主题

根据 10 个项目的共性，起一个主题名和副标题：
- `TRENDING_THEME`: 4-8个字的主题，如 "AI Skill 技能革命"
- `TRENDING_THEME_SUB`: 一句话描述主题亮点
- `TRENDING_ISSUE`: 期号 "#XX"
- `TRENDING_TAGS`: 10个标签数组，每个项目对应一个领域标签
- `TRENDING_WEEK`: 周次和日期范围

### 第四步：更新数据文件

将解析结果写入 `src/data/trending.ts`，保持与现有文件相同的 TypeScript 接口格式。

### 第五步：更新 Outro 内容

检查 `src/components/Outro.tsx` 中的速记总结文字，根据新的项目数据更新摘要内容。

### 第六步：运行流水线

执行以下命令生成所有资源：

```bash
npx tsx scripts/pipeline.ts
```

这会自动完成：旁白文案 → TTS 语音 → GitHub 截图 → 音频时长计算

如果只需要更新部分资源，可以加参数：
- `--skip-tts`: 跳过语音生成（文案没变时用）
- `--skip-screenshots`: 跳过截图（项目没变时用）

### 第七步：启动预览

```bash
npm start
```

启动 Remotion Studio 在 localhost:3123 预览视频效果。

### 第八步：生成发布素材

生成抖音封面图（Intro 完整展示帧）：

```bash
npx remotion still GithubTrending --frame=280 --output=out/YYYY-MM-DD/YYYY-MM-DD.png
```

然后创建 `out/YYYY-MM-DD/YYYY-MM-DD.md` 发布文案，包含：
- **作品标题**：包含"GitHub本周热榜Top10"和本周主题关键词，带火焰emoji
- **作品简介**：一段总结 + 10个项目的一行速览列表 + 关注引导
- **话题（5个）**：#GitHub热榜 #AI开源项目 #程序员必看 + 2个与本周主题相关的话题
- **封面图文件名**和**视频文件名**

### 第九步：用户确认后导出

用户确认效果满意后，运行：
```bash
npm run build -- --date=YYYY-MM-DD
```

导出最终 MP4 到 `out/YYYY-MM-DD/video.mp4`。

## 使用方法

### Claude Code 用户

将此文件复制到 `.claude/commands/` 目录：

```bash
mkdir -p .claude/commands
cp skills/make-trending-video.md .claude/commands/
```

然后在 Claude Code 中运行：

```
/make-trending-video 2026-06-21.md
```

## 注意事项

- 配音使用 Edge TTS（zh-CN-YunxiNeural 音色），可通过 `EDGE_TTS_VOICE` 环境变量切换
- 截图使用本地 Edge 浏览器，暗色模式
- 每个项目的场景时长由音频时长动态决定
- 视频格式：1080×1920 竖屏 9:16，30fps
- 确保 `trending.ts` 中的 `url` 字段是正确的 GitHub 地址（截图依赖它）
