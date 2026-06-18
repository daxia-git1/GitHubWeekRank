# GitHubWeekRank

GitHub Trending 周榜自动化视频生成器 — 将每周 Top 10 项目制作成带配音、截图、动效的抖音竖屏视频。

基于 **Remotion**（React 视频框架）+ **Edge TTS**（微软语音合成）+ **Puppeteer**（GitHub 页面截图）。

## 特性

- **6 套主题** — CyberTech / NeoBrutal / RetroTerm / Aurora / Ocean / Sakura，Remotion Studio 下拉切换
- **全自动流水线** — 旁白文案生成 → TTS 语音合成 → GitHub 截图 → 帧时长计算，一条命令搞定
- **音频驱动时长** — 每个片段的帧数由实际音频时长决定，不需要手动对齐
- **截图自适应** — 自动截取 GitHub 仓库页面（暗色/亮色），根据页面高度调整滚动动画
- **TypeScript 全栈** — 数据、脚本、组件全部类型安全

## 视频规格

| 参数 | 值 |
|------|-----|
| 分辨率 | 1080 x 1920（竖屏 9:16） |
| 帧率 | 30 fps |
| 时长 | 由音频动态决定（通常 3-5 分钟） |
| 配音 | Edge TTS · zh-CN-YunxiNeural |
| 截图 | Puppeteer + Edge · 暗色模式 · 2x DPR |

## 快速开始

### 安装

```bash
git clone https://github.com/yourname/GitHubWeekRank.git
cd GitHubWeekRank
npm install
```

需要本地安装 [ffmpeg](https://ffmpeg.org/) 和 [Edge 浏览器](https://www.microsoft.com/edge)（截图用）。

### 准备数据

将本周 GitHub Trending 数据整理为 TypeScript 文件：

```bash
src/data/weeks/YYYY-MM-DD.ts
```

然后在 `src/data/trending.ts` 中引用该文件。每个项目需要以下字段：

```typescript
interface TrendingProject {
  rank: number;          // 排名 1-10
  name: string;          // 项目名
  owner: string;         // 所有者
  repo: string;          // "owner/name"
  url: string;           // GitHub 地址（截图依赖此字段）
  totalStars: number;    // 总 Star 数
  weeklyGain: number;    // 本周新增
  isNew: boolean;        // 是否本周新上榜
  description: string;   // 一句话描述
  coreFeature: string;   // 核心功能详细描述
  useCase: string;       // 典型使用场景
  tag: string;           // 领域标签（2-4字）
}
```

还需要导出周元数据：

```typescript
export const TRENDING_DATE = "2026-06-14";
export const TRENDING_WEEK = "W24（06-08 ~ 06-14）";
export const TRENDING_THEME = "AI Skill 技能革命";
export const TRENDING_THEME_SUB = "6个技能包上榜，Agent走向专业化";
export const TRENDING_ISSUE = "#24";
export const TRENDING_TAGS = ["Agent", "RAG", "MCP", ...];
```

### 运行流水线

```bash
npm run pipeline
```

流水线自动完成：

| 步骤 | 内容 |
|------|------|
| 1 | 生成旁白文案（`scripts/generate-narration.ts`） |
| 2 | TTS 语音合成（`scripts/generate-tts.ts`） |
| 3 | 截取 GitHub 页面（暗色 + 亮色） |
| 4 | 计算音频帧时长 + 截图尺寸 |

可跳过部分步骤：

```bash
npm run pipeline -- --skip-tts          # 文案没变时跳过 TTS
npm run pipeline -- --skip-screenshots  # 项目没变时跳过截图
```

### 预览 & 导出

```bash
npm start                              # Remotion Studio 预览（localhost:3000）
npm run build -- --date=YYYY-MM-DD     # 导出 MP4 到 out/
```

## 视频结构

```
Intro（封面海报）
  ├─ 系列标题 + 期号
  ├─ 本周主题（大字）
  ├─ Top 10 排行列表（逐行滑入）
  ├─ 标签云
  └─ 统计数据 + Tagline

#10 → #1（倒序播放，每个项目）
  ├─ 排名主题卡弹出
  ├─ GitHub 真实页面截图（持续滚动）
  └─ 毛玻璃特点卡片（逐个浮出）
       ├─ Star 数据
       ├─ 标签 + 描述
       ├─ 核心功能
       └─ 使用场景

Outro（结尾）
  ├─ 速记总结
  └─ 关注引导
```

## 切换配音音色

默认使用 `zh-CN-YunxiNeural`，可通过环境变量切换：

```bash
set EDGE_TTS_VOICE=zh-CN-XiaoxiaoNeural
npm run pipeline
```

## 目录结构

```
GitHubWeekRank/
├── src/
│   ├── data/
│   │   ├── trending.ts             # 结构化项目数据（每周更新）
│   │   ├── weeks/                  # 历史周数据
│   │   ├── audioDurations.ts       # 音频帧数（自动生成）
│   │   └── screenshotHeights.ts    # 截图高度（自动生成）
│   ├── components/
│   │   ├── Intro.tsx               # 封面海报
│   │   ├── ProjectCard.tsx         # 项目展示（截图+特点卡）
│   │   ├── Outro.tsx               # 结尾页
│   │   ├── RankTitle.tsx           # 排名弹出卡
│   │   ├── FeatureCards.tsx        # 毛玻璃特点卡片
│   │   ├── BrowserFrame.tsx        # 浏览器框
│   │   ├── Background.tsx          # 背景（散景 + 胶片颗粒）
│   │   └── backgrounds/            # 6 套主题背景
│   ├── styles/
│   │   ├── theme.ts                # 尺寸、帧数常量
│   │   ├── ThemeContext.tsx         # 主题上下文
│   │   └── themes/                 # 6 套主题配色定义
│   ├── GithubTrending.tsx          # 主视频 Composition
│   └── Root.tsx                    # Remotion 入口
├── scripts/
│   ├── pipeline.ts                 # 一键流水线
│   ├── generate-narration.ts       # 生成旁白文案
│   ├── generate-tts.ts             # Edge TTS 语音合成
│   ├── capture-screenshots.ts      # Puppeteer 截图
│   └── build.ts                    # 视频渲染
├── public/                         # 音频、截图（自动生成，不入库）
├── DESIGN.md                       # 视觉设计规范
└── package.json
```

## 技术栈

| 技术 | 用途 |
|------|------|
| [Remotion](https://www.remotion.dev/) | React 视频渲染框架 |
| [Edge TTS](https://github.com/nicekid1/msedge-tts) | 微软语音合成 |
| [Puppeteer](https://pptr.dev/) | GitHub 页面自动截图 |
| [TypeScript](https://www.typescriptlang.org/) | 全栈类型安全 |
| [Zod](https://zod.dev/) | Remotion Composition props 校验 |

## License

MIT
