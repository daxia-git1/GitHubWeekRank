import * as https from "https";
import * as fs from "fs";
import * as path from "path";

interface TrendingRepo {
  rank: number;
  name: string;
  owner: string;
  repo: string;
  url: string;
  totalStars: number;
  weeklyGain: number;
  isNew: boolean;
  description: string;
  coreFeature: string;
  useCase: string;
  tag: string;
}

function fetchJSON(url: string): Promise<any> {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { "User-Agent": "GitHubWeekRank/1.0" } }, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        if (res.statusCode !== 200) {
          reject(new Error(`HTTP ${res.statusCode}: ${data.substring(0, 200)}`));
          return;
        }
        resolve(JSON.parse(data));
      });
      res.on("error", reject);
    }).on("error", reject);
  });
}

function getWeekInfo(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay() || 7;
  const endOfWeek = new Date(d);
  endOfWeek.setDate(d.getDate() - day + 7);
  const startOfWeek = new Date(endOfWeek);
  startOfWeek.setDate(endOfWeek.getDate() - 6);

  const thisThursday = new Date(d);
  thisThursday.setDate(d.getDate() + (4 - day));
  const weekNum = Math.ceil(
    ((thisThursday.getTime() - new Date(thisThursday.getFullYear(), 0, 1).getTime()) / 86400000 + 1) / 7
  );

  const fmt = (d: Date) =>
    `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return {
    date: `${d.getFullYear()}-${fmt(d)}`,
    week: `W${weekNum}（${fmt(startOfWeek)} ~ ${fmt(endOfWeek)}）`,
    since: `${startOfWeek.getFullYear()}-${fmt(startOfWeek)}`,
  };
}

function generateWeekFile(repos: TrendingRepo[], weekInfo: { date: string; week: string }): string {
  const tags = repos.map((r) => `"${r.tag}"`).join(",\n  ");

  const projects = repos
    .map(
      (r) => `  {
    rank: ${r.rank},
    name: "${r.name}",
    owner: "${r.owner}",
    repo: "${r.repo}",
    url: "${r.url}",
    totalStars: ${r.totalStars},
    weeklyGain: ${r.weeklyGain},
    isNew: ${r.isNew},
    tag: "${r.tag}",
    description: "${r.description.replace(/"/g, '\\"')}",
    coreFeature:\n      "${r.coreFeature.replace(/"/g, '\\"')}",
    useCase: "${r.useCase.replace(/"/g, '\\"')}",
  }`
    )
    .join(",\n");

  return `import type { TrendingProject } from "../trending";

export const TRENDING_DATE = "${weekInfo.date}";
export const TRENDING_WEEK = "${weekInfo.week}";
export const TRENDING_THEME = "本周热门项目";
export const TRENDING_THEME_SUB = "GitHub Trending 本周 Top 10 项目速览";
export const TRENDING_ISSUE = "#XX";
export const TRENDING_STATS_LABEL = "技术领域";

export const TRENDING_TAGS = [
  ${tags},
];

export const projects: TrendingProject[] = [
${projects},
];
`;
}

async function main() {
  const dateArg = process.argv.find((a) => a.startsWith("--date="));
  const weekInfo = dateArg
    ? getWeekInfo(new Date(dateArg.split("=")[1]))
    : getWeekInfo(new Date());

  const outPath = path.join(
    __dirname, "..", "src", "data", "weeks", `${weekInfo.date}.ts`
  );

  if (fs.existsSync(outPath) && !process.argv.includes("--force")) {
    console.log(`✅ 周数据已存在: src/data/weeks/${weekInfo.date}.ts（跳过抓取）`);
    console.log(`   使用 --force 覆盖`);
    return;
  }

  console.log(`🌐 通过 GitHub API 获取热门项目...`);
  const query = encodeURIComponent(`stars:>500 pushed:>${weekInfo.since}`);
  const url = `https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc&per_page=10`;

  const result = await fetchJSON(url);
  const items = result.items || [];

  if (items.length === 0) {
    console.error("❌ 未获取到项目数据");
    process.exit(1);
  }

  const repos: TrendingRepo[] = items.map((item: any, i: number) => ({
    rank: i + 1,
    name: item.name,
    owner: item.owner.login,
    repo: item.full_name,
    url: item.html_url,
    totalStars: item.stargazers_count,
    weeklyGain: 0,
    isNew: false,
    description: (item.description || item.name).slice(0, 30),
    coreFeature: item.description || item.name,
    useCase: `${item.language || "开源"}领域的热门项目`,
    tag: item.language || "开源",
  }));

  console.log(`  找到 ${repos.length} 个项目：`);
  repos.forEach((r) =>
    console.log(`  #${r.rank} ${r.repo} ⭐${r.totalStars}`)
  );

  const code = generateWeekFile(repos, weekInfo);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, code, "utf-8");

  console.log(`\n✅ 已生成 src/data/weeks/${weekInfo.date}.ts`);
  console.log(`⚠  请检查并完善 coreFeature 和 useCase 字段`);
}

main().catch((err) => {
  console.error("❌ 抓取失败:", err.message);
  process.exit(1);
});
