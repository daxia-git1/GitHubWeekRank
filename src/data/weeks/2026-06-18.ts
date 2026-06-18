import type { TrendingProject } from "../trending";

export const TRENDING_DATE = "2026-06-18";
export const TRENDING_WEEK = "W25（06-15 ~ 06-21）";
export const TRENDING_THEME = "经典巨头遇上AI Agent";
export const TRENDING_THEME_SUB = "开源基石与AI新势力同台，Agent生态加速成型";
export const TRENDING_ISSUE = "#25";
export const TRENDING_STATS_LABEL = "技术领域";

export const TRENDING_TAGS = [
  "编程教育",
  "开源书籍",
  "AI助手",
  "学习路线",
  "自托管",
  "前端框架",
  "操作系统",
  "Agent框架",
  "Agent优化",
  "自进化Agent",
];

export const projects: TrendingProject[] = [
  {
    rank: 1,
    name: "freeCodeCamp",
    owner: "freeCodeCamp",
    repo: "freeCodeCamp/freeCodeCamp",
    url: "https://github.com/freeCodeCamp/freeCodeCamp",
    totalStars: 449297,
    weeklyGain: 0,
    isNew: false,
    tag: "编程教育",
    description: "全球最大免费编程学习平台",
    coreFeature:
      "全球最大的开源编程学习平台，涵盖数学、编程和计算机科学课程，完全免费，已帮助数百万人转行成为开发者",
    useCase: "零基础自学编程，获取免费认证证书",
  },
  {
    rank: 2,
    name: "free-programming-books",
    owner: "EbookFoundation",
    repo: "EbookFoundation/free-programming-books",
    url: "https://github.com/EbookFoundation/free-programming-books",
    totalStars: 390443,
    weeklyGain: 0,
    isNew: false,
    tag: "开源书籍",
    description: "免费编程书籍大合集",
    coreFeature:
      "收录全球免费编程书籍、课程和播客资源，覆盖上百种编程语言和技术栈，多语言版本持续更新",
    useCase: "查找免费技术书籍，系统学习新语言新框架",
  },
  {
    rank: 3,
    name: "openclaw",
    owner: "openclaw",
    repo: "openclaw/openclaw",
    url: "https://github.com/openclaw/openclaw",
    totalStars: 379310,
    weeklyGain: 0,
    isNew: false,
    tag: "AI助手",
    description: "跨平台个人AI助手",
    coreFeature:
      "跨平台开源个人AI助手，支持所有操作系统，本地运行保护隐私，以独特的龙虾哲学打造个性化交互体验",
    useCase: "搭建私有AI助手，替代商业AI产品",
  },
  {
    rank: 4,
    name: "developer-roadmap",
    owner: "nilbuild",
    repo: "nilbuild/developer-roadmap",
    url: "https://github.com/nilbuild/developer-roadmap",
    totalStars: 357599,
    weeklyGain: 0,
    isNew: false,
    tag: "学习路线",
    description: "交互式开发者学习路线图",
    coreFeature:
      "交互式开发者成长路线图，覆盖前端、后端、DevOps、AI等方向，配套指南和练习题，帮你规划学习路径",
    useCase: "制定学习计划，了解技术栈全景图",
  },
  {
    rank: 5,
    name: "awesome-selfhosted",
    owner: "awesome-selfhosted",
    repo: "awesome-selfhosted/awesome-selfhosted",
    url: "https://github.com/awesome-selfhosted/awesome-selfhosted",
    totalStars: 299818,
    weeklyGain: 0,
    isNew: false,
    tag: "自托管",
    description: "自托管开源软件合集",
    coreFeature:
      "精选可自托管的免费开源网络服务和Web应用合集，涵盖网盘、笔记、聊天、监控等上百个分类",
    useCase: "搭建私有云服务，摆脱商业SaaS依赖",
  },
  {
    rank: 6,
    name: "react",
    owner: "react",
    repo: "react/react",
    url: "https://github.com/react/react",
    totalStars: 245940,
    weeklyGain: 0,
    isNew: false,
    tag: "前端框架",
    description: "Meta出品的前端UI框架",
    coreFeature:
      "Meta出品的声明式UI框架，支持Web和原生应用开发，组件化架构引领前端开发范式，全球使用量最大的前端库",
    useCase: "构建交互式Web应用和React Native移动端",
  },
  {
    rank: 7,
    name: "linux",
    owner: "torvalds",
    repo: "torvalds/linux",
    url: "https://github.com/torvalds/linux",
    totalStars: 236819,
    weeklyGain: 0,
    isNew: false,
    tag: "操作系统",
    description: "Linux内核源码",
    coreFeature:
      "Linus Torvalds维护的Linux内核源码，驱动全球90%的服务器和大部分Android设备，开源操作系统的绝对基石",
    useCase: "内核开发学习，嵌入式系统和服务器部署",
  },
  {
    rank: 8,
    name: "superpowers",
    owner: "obra",
    repo: "obra/superpowers",
    url: "https://github.com/obra/superpowers",
    totalStars: 231726,
    weeklyGain: 0,
    isNew: false,
    tag: "Agent框架",
    description: "Agent技能框架与开发方法论",
    coreFeature:
      "实战验证的Agent技能框架与软件开发方法论，为AI编码Agent提供结构化技能注入，提升代码质量和开发效率",
    useCase: "给Claude Code等编码Agent装上最佳实践技能包",
  },
  {
    rank: 9,
    name: "ECC",
    owner: "affaan-m",
    repo: "affaan-m/ECC",
    url: "https://github.com/affaan-m/ECC",
    totalStars: 217509,
    weeklyGain: 0,
    isNew: false,
    tag: "Agent优化",
    description: "编码Agent性能优化系统",
    coreFeature:
      "编码Agent性能优化系统，集成技能、本能、记忆和安全模块，支持Claude Code、Codex、Cursor等主流工具",
    useCase: "提升AI编码Agent的输出质量和安全性",
  },
  {
    rank: 10,
    name: "hermes-agent",
    owner: "NousResearch",
    repo: "NousResearch/hermes-agent",
    url: "https://github.com/NousResearch/hermes-agent",
    totalStars: 196546,
    weeklyGain: 0,
    isNew: false,
    tag: "自进化Agent",
    description: "越用越聪明的自进化Agent",
    coreFeature:
      "Nous Research出品的自进化AI Agent，内置学习循环机制，能够自动创建新技能并持续自我改进，越用越懂你",
    useCase: "个人全能AI助手，代码调试、文件管理、内容创作",
  },
];
