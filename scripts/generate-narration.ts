import { projects, TRENDING_WEEK, TRENDING_DATE, TRENDING_THEME_SUB } from "../src/data/trending";
import * as fs from "fs";
import * as path from "path";

interface NarrationSegment {
  id: string;
  text: string;
}

function ttsWeek(week: string): string {
  // "W23（06-01 ~ 06-07）" → "第23周，6月1日到6月7日"
  const m = week.match(/W(\d+).*?(\d{2})-(\d{2})\s*~\s*(\d{2})-(\d{2})/);
  if (!m) return week;
  const [, wn, m1, d1, m2, d2] = m;
  return `第${wn}周，${parseInt(m1)}月${parseInt(d1)}日到${parseInt(m2)}月${parseInt(d2)}日`;
}

function ttsNumber(n: number): string {
  if (n >= 10000) {
    const wan = n / 10000;
    return wan >= 10
      ? `${Math.round(wan)}万`
      : `${wan.toFixed(1)}万`;
  }
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

function generateNarration(): NarrationSegment[] {
  const segments: NarrationSegment[] = [];

  segments.push({
    id: "intro",
    text: `大家好！欢迎来到GitHub热门项目一周热榜！${ttsWeek(TRENDING_WEEK)}，${TRENDING_THEME_SUB}，我们从第十名开始倒数！`,
  });

  const reversed = [...projects].reverse();

  reversed.forEach((project) => {
    const starText = ttsNumber(project.totalStars);
    const gainText = ttsNumber(project.weeklyGain);

    const newTag = project.isNew
      ? "，这是本周新上榜的项目！"
      : "。";

    segments.push({
      id: `project-${project.rank}`,
      text: `第${project.rank}名，${project.name}，${project.tag}领域${newTag}总Star数${starText}，本周新增${gainText}！${project.coreFeature}。典型场景：${project.useCase}。`,
    });
  });

  const top3 = projects.slice(0, 3);
  const outroHints = top3.map((p) => `${p.tag}用${p.name}`).join("，");

  segments.push({
    id: "outro",
    text: `以上就是本周GitHub热门项目Top 10！${outroHints}！觉得有用的话，点个关注，我们下周再见！`,
  });

  return segments;
}

const date = process.env.VIDEO_DATE || TRENDING_DATE;
const archiveDir = path.join(__dirname, "..", "public", date, "audio");
fs.mkdirSync(archiveDir, { recursive: true });

const segments = generateNarration();
const archivePath = path.join(archiveDir, "narration.json");
fs.writeFileSync(archivePath, JSON.stringify(segments, null, 2), "utf-8");

console.log(`已生成 ${segments.length} 段配音文案:`);
segments.forEach((s) => {
  console.log(`  [${s.id}]`);
  console.log(`    "${s.text}"`);
  console.log();
});
console.log(`文案已保存到: ${archivePath}`);
