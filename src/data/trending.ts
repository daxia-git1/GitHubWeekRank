export interface TrendingProject {
  rank: number;
  name: string;
  owner: string;
  repo: string;
  url: string;
  totalStars: number;
  weeklyGain: number;
  isNew: boolean;
  description: string;
  useCase: string;
  coreFeature: string;
  tag: string;
}

// 切换周数据：修改下面的 import 路径即可
export {
  TRENDING_DATE,
  TRENDING_WEEK,
  TRENDING_THEME,
  TRENDING_THEME_SUB,
  TRENDING_ISSUE,
  TRENDING_TAGS,
  TRENDING_STATS_LABEL,
  projects,
} from "./weeks/2026-06-18";
