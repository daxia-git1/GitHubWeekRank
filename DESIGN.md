# 视觉设计规范

## 配色

| 用途 | 色值 | 说明 |
|------|------|------|
| 背景 | `#050505` | 纯黑底 |
| 主文字 | `#f0f6fc` | 高亮白 |
| 次文字 | `#8b949e` | 灰色辅助 |
| 强调蓝 | `#58a6ff` | 链接、标题渐变、标签 |
| 紫色 | `#bc8cff` | 渐变辅助色 |
| 绿色 | `#3fb950` | 增长数据、正向指标 |
| 橙色 | `#f0883e` | 日期、警告 |
| 红色 | `#f85149` | NEW 标记 |
| 星标黄 | `#e3b341` | Star 计数 |

### 排名色

| 排名 | 色值 |
|------|------|
| #1 | `#ffd700` 金 |
| #2 | `#c0c0c0` 银 |
| #3 | `#cd7f32` 铜 |
| #4-10 | `#58a6ff` 蓝 |

## 字体

| 场景 | 字体 | 字号 | 字重 |
|------|------|------|------|
| 大标题 | Inter | 200px | 900 |
| 主题标题 | Noto Sans SC | 72px | 900 |
| 排名数字 | Inter | 110px | 900 |
| 项目名 | Inter | 26px | 700 |
| 正文描述 | Noto Sans SC | 26px | 500 |
| 标签 | Noto Sans SC | 20px | 500 |
| 辅助文字 | Noto Sans SC | 18-22px | 500 |

- 英文/数字：Inter
- 中文：Noto Sans SC
- 等宽（URL栏）：SF Mono / Cascadia Code

## 画布

- 分辨率：1080 × 1920（9:16 竖屏）
- 帧率：30fps
- 时长：由音频动态决定

## 背景

- 基底：纯黑 `#050505`
- 暖色散景光圈（bokeh）：琥珀/金色调，SVG circle + GaussianBlur
  - 大圈 r=70-100，blur=28，opacity 0.05-0.06
  - 中圈 r=28-45，blur=18，opacity 0.05-0.07
  - 小圈 r=6-15，blur=10，opacity 闪烁 0.13-0.55
- 胶片颗粒：SVG feTurbulence 噪点，opacity 0.035，overlay 混合
- 暗角：radial-gradient 从透明到黑色

## 动画规范

### 弹簧参数

| 场景 | damping | stiffness | mass |
|------|---------|-----------|------|
| Logo/标题砸入 | 7-8 | 180-200 | 0.5-0.6 |
| 列表行滑入 | 14 | 120 | 1.0 |
| 标签弹出 | 12 | 150 | 1.0 |
| 卡片浮出 | 14 | 100 | 0.8 |
| 浏览器入场 | 14 | 90 | 1.0 |

### 退场

- 所有场景最后 25-30 帧淡出 + 缩放
- opacity: 1 → 0
- scale: 1 → 0.93（项目）/ 1.1-1.15（Intro）

### 缓动

- 截图滚动：`Easing.inOut(Easing.cubic)`
- 其余：spring 弹簧动画为主

## 组件设计

### Intro 封面海报

```
┌─────────────────────────┐
│  GitHub Trending · #24  │  ← 系列标题
│                         │
│   AI Skill 技能革命     │  ← 主题（三色渐变）
│  W24 (06-08~06-14)      │  ← 日期 + 副标题
│                         │
│  #1  last30days  4.2万  │  ← 10行排行
│  #2  headroom    2.7万  │     逐行滑入
│  ...                    │
│  #10 supervision 4.4万  │
│                         │
│  [标签] [标签] [标签]   │  ← 标签云弹出
│                         │
│   10    79K+   10种     │  ← 统计数字
│  项目   增长   场景     │
│                         │
│   一个AI正搞技能化      │  ← Tagline
└─────────────────────────┘
```

### 项目场景

```
┌─────────────────────────┐
│                    [#X] │  ← RankBadge（右上角）
│  ┌───────────────────┐  │
│  │ ● ● ●  github.com│  │  ← BrowserFrame
│  │                   │  │
│  │   截图持续滚动    │  │  ← Img + translateY 动画
│  │   ↓ -3500px      │  │
│  │                   │  │
│  └───────────────────┘  │
│                         │
│  ┌ ⭐ 41.6k +12.6k ─┐  │  ← FeatureCard 1（毛玻璃）
│  ├ 🏷️ 舆情监控 ─────┤  │  ← FeatureCard 2
│  ├ 核心功能描述 ─────┤  │  ← FeatureCard 3
│  └ 💡 使用场景 ──────┘  │  ← FeatureCard 4
└─────────────────────────┘
```

### RankTitle 弹出卡

- 霓虹旋转边框：`conic-gradient` 旋转 + 排名色
- 中央大字：`第X名` + 项目名
- 停留 ~2.5s 后向上淡出
- zIndex: 100（覆盖所有内容）

### FeatureCards 毛玻璃卡片

- 背景：`rgba(13,17,23, 0.75)` + `backdrop-filter: blur(20px)`
- 边框：`rgba(255,255,255, 0.1)` 1px
- 内阴影：`inset 0 1px 0 rgba(255,255,255,0.05)`
- 打字机效果：逐字显示 + 闪烁光标 `|`
- 间隔出现：每张间隔 duration × 0.18

### BrowserFrame

- 宽 960px，高 1500px
- macOS 风格：红黄绿信号灯 + 地址栏
- 内容区 `overflow: hidden`，截图通过 translateY 滚动

## 霓虹效果

- 边框：`conic-gradient(from Xdeg, color1, color2, color1)` 旋转
- 发光：`box-shadow: 0 0 Npx colorA, 0 0 Mpx colorB`
- 文字：`filter: drop-shadow(0 0 Npx color)`
