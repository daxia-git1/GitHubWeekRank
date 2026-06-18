import type { TrendingProject } from "../trending";

export const TRENDING_DATE = "2026-06-07";
export const TRENDING_WEEK = "W23（06-01 ~ 06-07）";
export const TRENDING_THEME = "编程 Agent 大混战";
export const TRENDING_THEME_SUB = "终端编码Agent三国杀，编排框架井喷";
export const TRENDING_ISSUE = "#23";

export const TRENDING_TAGS = [
  "自进化Agent",
  "终端编码",
  "代码图谱",
  "多Agent编排",
  "Agent纪律",
  "AI编码",
  "工作流增强",
  "终端AI",
  "供应链安全",
  "代码检索",
];

export const projects: TrendingProject[] = [
  {
    rank: 1,
    name: "hermes-agent",
    owner: "NousResearch",
    repo: "NousResearch/hermes-agent",
    url: "https://github.com/NousResearch/hermes-agent",
    totalStars: 165000,
    weeklyGain: 14811,
    isNew: false,
    tag: "自进化Agent",
    description: "自进化AI Agent桌面版发布",
    coreFeature:
      "Nous Research出品的自进化AI Agent，内置学习循环，自动创建新技能并持续改进，6月2日发布桌面版引爆增长",
    useCase: "个人全能AI助手，代码调试、文件管理、内容创作，越用越懂你",
  },
  {
    rank: 2,
    name: "opencode",
    owner: "opencode-ai",
    repo: "opencode-ai/opencode",
    url: "https://github.com/opencode-ai/opencode",
    totalStars: 158000,
    weeklyGain: 8200,
    isNew: false,
    tag: "终端编码",
    description: "终端优先开源AI编码Agent",
    coreFeature:
      "支持75+AI服务商的终端编码Agent，LSP集成让编译诊断实时回传模型，MIT协议完全开源",
    useCase:
      "替代Cursor的终端原生开发体验，SSH远程开发环境下的最佳AI编码工具",
  },
  {
    rank: 3,
    name: "Understand-Anything",
    owner: "Lum1104",
    repo: "Lum1104/Understand-Anything",
    url: "https://github.com/Lum1104/Understand-Anything",
    totalStars: 47000,
    weeklyGain: 5500,
    isNew: false,
    tag: "代码图谱",
    description: "代码仓库转交互式知识图谱",
    coreFeature:
      "任意代码仓库转交互式知识图谱，多Agent流水线分析函数调用和依赖关系，支持Claude Code等主流工具",
    useCase: "接手遗留项目导航、Agent基于图谱回答架构影响面问题",
  },
  {
    rank: 4,
    name: "oh-my-claudecode",
    owner: "Yeachan-Heo",
    repo: "Yeachan-Heo/oh-my-claudecode",
    url: "https://github.com/Yeachan-Heo/oh-my-claudecode",
    totalStars: 10400,
    weeklyGain: 4200,
    isNew: false,
    tag: "多Agent编排",
    description: "Claude Code多Agent编排框架",
    coreFeature:
      "27个专业Agent加28个技能注入，零配置即用，让Claude Code自动分工协作",
    useCase:
      "多Agent并行开发，Claude和Codex和Gemini跨工具协作，效率提升3倍",
  },
  {
    rank: 5,
    name: "andrej-karpathy-skills",
    owner: "multica-ai",
    repo: "multica-ai/andrej-karpathy-skills",
    url: "https://github.com/multica-ai/andrej-karpathy-skills",
    totalStars: 87500,
    weeklyGain: 3800,
    isNew: false,
    tag: "Agent纪律",
    description: "Karpathy编码Agent四原则",
    coreFeature:
      "单文件CLAUDE.md编码四原则，防止Agent静默乱改、过度工程和越界修改，即插即用",
    useCase:
      "给Claude Code和Cursor装上纪律，防止AI自作主张",
  },
  {
    rank: 6,
    name: "codex",
    owner: "openai",
    repo: "openai/codex",
    url: "https://github.com/openai/codex",
    totalStars: 87000,
    weeklyGain: 3500,
    isNew: false,
    tag: "AI编码",
    description: "OpenAI官方终端编码Agent",
    coreFeature:
      "OpenAI官方终端AI编码Agent，基于GPT-5.5引擎，Terminal-Bench跑分83.4%，沙盒执行安全隔离",
    useCase: "终端内自然语言编程，代码生成、调试、重构一站式",
  },
  {
    rank: 7,
    name: "oh-my-codex",
    owner: "Yeachan-Heo",
    repo: "Yeachan-Heo/oh-my-codex",
    url: "https://github.com/Yeachan-Heo/oh-my-codex",
    totalStars: 2867,
    weeklyGain: 2867,
    isNew: true,
    tag: "工作流增强",
    description: "Codex CLI工作流编排增强",
    coreFeature:
      "Codex CLI工作流增强层，自动编排加Hook系统加Autopilot模式，和oh-my-claudecode同作者跨工具生态",
    useCase:
      "让Codex CLI获得多Agent编排能力，Claude和Codex和Gemini并行协作",
  },
  {
    rank: 8,
    name: "gemini-cli",
    owner: "google-gemini",
    repo: "google-gemini/gemini-cli",
    url: "https://github.com/google-gemini/gemini-cli",
    totalStars: 102000,
    weeklyGain: 2100,
    isNew: false,
    tag: "终端AI",
    description: "Google官方终端AI编码工具",
    coreFeature:
      "Google官方终端AI工具，Gemini 2.5 Pro驱动，100万Token上下文窗口，免费额度慷慨",
    useCase: "大型代码库全量分析，超长上下文编码任务",
  },
  {
    rank: 9,
    name: "bumblebee",
    owner: "perplexityai",
    repo: "perplexityai/bumblebee",
    url: "https://github.com/perplexityai/bumblebee",
    totalStars: 2600,
    weeklyGain: 1800,
    isNew: false,
    tag: "供应链安全",
    description: "Perplexity出品供应链扫描器",
    coreFeature:
      "只读供应链扫描器，覆盖npm和PyPI等8大生态加MCP配置加IDE扩展，零执行零依赖，Go语言编写",
    useCase:
      "AI编码工具链安全审计，防御供应链攻击",
  },
  {
    rank: 10,
    name: "codegraph",
    owner: "colbymchenry",
    repo: "colbymchenry/codegraph",
    url: "https://github.com/colbymchenry/codegraph",
    totalStars: 3200,
    weeklyGain: 1500,
    isNew: false,
    tag: "代码检索",
    description: "低Token代码知识图谱检索",
    coreFeature:
      "本地预索引代码知识图谱，低Token消耗代码结构检索，优于全量传文件给Agent",
    useCase: "大型Monorepo中让Agent快速定位函数和引用，减少噪音和Token浪费",
  },
];
