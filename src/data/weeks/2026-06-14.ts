import type { TrendingProject } from "../trending";

export const TRENDING_DATE = "2026-06-14";
export const TRENDING_WEEK = "W24（06-08 ~ 06-14）";
export const TRENDING_THEME = "AI Skill 技能革命";
export const TRENDING_THEME_SUB = "6个技能包上榜，Agent走向专业化";
export const TRENDING_ISSUE = "#24";

export const TRENDING_TAGS = [
  "舆情监控",
  "Token压缩",
  "编码技能",
  "UI设计",
  "多模态编码",
  "PM工作流",
  "文档处理",
  "Agent联网",
  "计算机视觉",
  "容器框架",
];

export const projects: TrendingProject[] = [
  {
    rank: 1,
    name: "last30days-skill",
    owner: "mvanhorn",
    repo: "mvanhorn/last30days-skill",
    url: "https://github.com/mvanhorn/last30days-skill",
    totalStars: 41625,
    weeklyGain: 12602,
    isNew: false,
    tag: "舆情监控",
    description: "AI Agent 全网舆情雷达",
    coreFeature:
      "并行抓取 Reddit、X、YouTube、HN、Polymarket 近30天内容，合成带引用的结构化摘要",
    useCase: "技术选型前看社区真实评价、竞品热度调研、客户背景情报收集",
  },
  {
    rank: 2,
    name: "headroom",
    owner: "chopratejas",
    repo: "chopratejas/headroom",
    url: "https://github.com/chopratejas/headroom",
    totalStars: 27005,
    weeklyGain: 10406,
    isNew: false,
    tag: "Token压缩",
    description: "LLM 上下文压缩中间件",
    coreFeature:
      "工具输出、RAG chunk、日志压缩60到95%的Token，支持Library、Proxy、MCP三种接入，可逆还原",
    useCase:
      "RAG降本、Claude Code和Cursor跑长日志不断上下文",
  },
  {
    rank: 3,
    name: "agent-skills",
    owner: "addyosmani",
    repo: "addyosmani/agent-skills",
    url: "https://github.com/addyosmani/agent-skills",
    totalStars: 59082,
    weeklyGain: 9348,
    isNew: false,
    tag: "编码技能",
    description: "AI 编码 Agent 工程技能库",
    coreFeature:
      "提供spec、plan、build、review等命令，按资深工程师流程驱动Agent开发",
    useCase:
      "规范Claude Code、Cursor、Copilot的严肃项目开发生命周期",
  },
  {
    rank: 4,
    name: "container",
    owner: "apple",
    repo: "apple/container",
    url: "https://github.com/apple/container",
    totalStars: 36709,
    weeklyGain: 9173,
    isNew: false,
    tag: "容器框架",
    description: "Apple开源轻量级Swift容器框架",
    coreFeature:
      "苹果官方出品，为iOS和macOS应用提供轻量级容器化开发能力",
    useCase: "iOS和macOS应用的模块化容器开发",
  },
  {
    rank: 5,
    name: "taste-skill",
    owner: "Leonxlnx",
    repo: "Leonxlnx/taste-skill",
    url: "https://github.com/Leonxlnx/taste-skill",
    totalStars: 43417,
    weeklyGain: 8097,
    isNew: false,
    tag: "UI设计",
    description: "反AI模板化前端设计技能包",
    coreFeature:
      "强化AI生成界面的布局、动效和留白，附带图像参考板，告别千篇一律白底蓝按钮",
    useCase:
      "让Cursor和Codex生成有设计品味的UI",
  },
  {
    rank: 6,
    name: "MiMo-Code",
    owner: "XiaomiMiMo",
    repo: "XiaomiMiMo/MiMo-Code",
    url: "https://github.com/XiaomiMiMo/MiMo-Code",
    totalStars: 7938,
    weeklyGain: 7938,
    isNew: true,
    tag: "多模态编码",
    description: "小米开源多模态AI编码Agent",
    coreFeature:
      "支持代码加UI截图和架构图混合输入，自动生成前后端代码",
    useCase: "上传设计稿截图直接生成前端代码，多模态辅助全栈开发",
  },
  {
    rank: 7,
    name: "markitdown",
    owner: "microsoft",
    repo: "microsoft/markitdown",
    url: "https://github.com/microsoft/markitdown",
    totalStars: 153068,
    weeklyGain: 6635,
    isNew: false,
    tag: "文档处理",
    description: "微软出品万能文件转Markdown工具",
    coreFeature:
      "将PDF、Word、PPT、图片、音频等任意文件格式转换为Markdown",
    useCase: "文档批量转换、LLM预处理输入流水线",
  },
  {
    rank: 8,
    name: "pm-skills",
    owner: "phuryn",
    repo: "phuryn/pm-skills",
    url: "https://github.com/phuryn/pm-skills",
    totalStars: 17835,
    weeklyGain: 5408,
    isNew: false,
    tag: "PM工作流",
    description: "AI产品经理技能市场",
    coreFeature:
      "68个PM技能加42条链式工作流，覆盖产品发现到PRD到上线到增长全流程，专为Claude Code设计",
    useCase:
      "用Agent辅助写PRD、需求梳理、竞品分析、Roadmap规划",
  },
  {
    rank: 9,
    name: "Agent-Reach",
    owner: "Panniantong",
    repo: "Panniantong/Agent-Reach",
    url: "https://github.com/Panniantong/Agent-Reach",
    totalStars: 28315,
    weeklyGain: 5183,
    isNew: false,
    tag: "Agent联网",
    description: "一键给AI Agent装互联网能力",
    coreFeature:
      "支持Twitter、Reddit、YouTube、B站、小红书、RSS，零API费CLI工具",
    useCase:
      "让本地Agent直接获取实时网页和社交内容，做情报监控",
  },
  {
    rank: 10,
    name: "supervision",
    owner: "roboflow",
    repo: "roboflow/supervision",
    url: "https://github.com/roboflow/supervision",
    totalStars: 44146,
    weeklyGain: 4022,
    isNew: false,
    tag: "计算机视觉",
    description: "计算机视觉模型后处理工具库",
    coreFeature:
      "简化检测、分割和追踪流程，一站式后处理pipeline",
    useCase: "快速搭建视觉AI应用流水线",
  },
];
