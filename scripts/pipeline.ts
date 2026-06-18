import { execSync } from "child_process";
import * as fs from "fs";
import * as path from "path";
import { TRENDING_DATE } from "../src/data/trending";

const ROOT = path.join(__dirname, "..");
const DEFAULT_DATE = TRENDING_DATE;

function getDate(): string {
  const args = process.argv.slice(2);
  const dateArg = args.find((arg) => arg.startsWith("--date="));
  if (dateArg) {
    return dateArg.split("=")[1];
  }
  return DEFAULT_DATE;
}

function run(label: string, cmd: string, env?: NodeJS.ProcessEnv) {
  console.log(`\n${"=".repeat(50)}`);
  console.log(`▶ ${label}`);
  console.log("=".repeat(50));
  execSync(cmd, { cwd: ROOT, stdio: "inherit", env: env ? env : process.env });
}

function cleanDir(dir: string, ext: string) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(ext));
  files.forEach((f) => fs.unlinkSync(path.join(dir, f)));
  console.log(`  已清理 ${files.length} 个 ${ext} 文件`);
}

function switchWeek(date: string) {
  const weekFile = path.join(ROOT, "src", "data", "weeks", `${date}.ts`);
  if (!fs.existsSync(weekFile)) {
    console.error(`❌ 周数据文件不存在: src/data/weeks/${date}.ts`);
    process.exit(1);
  }

  const trendingPath = path.join(ROOT, "src", "data", "trending.ts");
  const content = fs.readFileSync(trendingPath, "utf-8");
  const updated = content.replace(
    /from\s+"\.\/weeks\/[^"]+"/,
    `from "./weeks/${date}"`
  );

  if (content !== updated) {
    fs.writeFileSync(trendingPath, updated, "utf-8");
    console.log(`  ✅ trending.ts 已切换到 weeks/${date}.ts`);
  } else {
    console.log(`  ✅ trending.ts 已指向 weeks/${date}.ts（无需变更）`);
  }
}


function generateAudioDurations(audioDir: string) {
  console.log(`\n${"=".repeat(50)}`);
  console.log("▶ 计算音频时长");
  console.log("=".repeat(50));

  const files = fs
    .readdirSync(audioDir)
    .filter((f) => f.endsWith(".mp3"))
    .sort();

  const durations: Record<string, number> = {};
  let totalSec = 0;

  for (const f of files) {
    const name = f.replace(".mp3", "");
    const filePath = path.join(audioDir, f);
    const dur = parseFloat(
      execSync(
        `ffprobe -v error -show_entries format=duration -of csv=p=0 "${filePath}"`
      )
        .toString()
        .trim()
    );
    const frames = Math.ceil(dur * 30) + 30;
    durations[name] = frames;
    totalSec += dur;
    console.log(`  ${name}: ${dur.toFixed(2)}s -> ${frames} frames`);
  }

  const code =
    "// Auto-generated: audio duration in frames (30fps) + 1s buffer\n" +
    "export const audioDurations: Record<string, number> = " +
    JSON.stringify(durations, null, 2) +
    ";\n";

  fs.writeFileSync(path.join(ROOT, "src", "data", "audioDurations.ts"), code);
  console.log(
    `\n  总时长: ${totalSec.toFixed(1)}s (${(totalSec / 60).toFixed(1)} min)`
  );
}

function generateScreenshotMeta(screenshotDir: string) {
  console.log(`\n${"=".repeat(50)}`);
  console.log("▶ 读取截图尺寸");
  console.log("=".repeat(50));

  const files = fs
    .readdirSync(screenshotDir)
    .filter((f) => f.startsWith("rank-") && f.endsWith(".png"))
    .sort();

  const heights: Record<number, number> = {};

  for (const f of files) {
    const rankMatch = f.match(/rank-(\d+)/);
    if (!rankMatch) continue;
    const rank = parseInt(rankMatch[1]);
    const filePath = path.join(screenshotDir, f);
    const buf = Buffer.alloc(24);
    const fd = fs.openSync(filePath, "r");
    fs.readSync(fd, buf, 0, 24, 0);
    fs.closeSync(fd);
    const w = buf.readUInt32BE(16);
    const h = buf.readUInt32BE(20);
    heights[rank] = h;
    console.log(`  rank-${rank}: ${w}x${h}px`);
  }

  const code =
    "// Auto-generated: screenshot pixel heights\n" +
    "export const screenshotHeights: Record<number, number> = " +
    JSON.stringify(heights, null, 2) +
    ";\n";

  fs.writeFileSync(path.join(ROOT, "src", "data", "screenshotHeights.ts"), code);
  console.log(`  已写入 src/data/screenshotHeights.ts`);
}

async function main() {
  const date = getDate();
  const env = { ...process.env, VIDEO_DATE: date };
  const archiveAudioDir = path.join(ROOT, "public", date, "audio");
  const archiveScreenshotDir = path.join(ROOT, "public", date, "screenshots");
  const archiveScreenshotLightDir = path.join(ROOT, "public", date, "screenshots-light");

  console.log("🎬 GitHub Trending 视频生成流水线\n");
  console.log(`当前日期: ${date}`);

  // Step 0: Fetch trending data if not exists
  const weekFile = path.join(ROOT, "src", "data", "weeks", `${date}.ts`);
  if (!fs.existsSync(weekFile)) {
    run("抓取 GitHub Trending 数据", `npx tsx scripts/fetch-trending.ts --date=${date}`);
  } else {
    console.log(`\n✅ 周数据已存在: src/data/weeks/${date}.ts（跳过抓取）`);
  }

  switchWeek(date);

  fs.mkdirSync(archiveAudioDir, { recursive: true });
  fs.mkdirSync(archiveScreenshotDir, { recursive: true });
  fs.mkdirSync(archiveScreenshotLightDir, { recursive: true });

  // Step 1: Generate narration
  run("生成旁白文案", "npx tsx scripts/generate-narration.ts", env);

  // Step 2: TTS
  if (!process.argv.includes("--skip-tts")) {
    console.log("\n  清理旧音频...");
    cleanDir(archiveAudioDir, ".mp3");
    run("生成 TTS 语音", "npx tsx scripts/generate-tts.ts", env);
  } else {
    console.log("\n⏭ 跳过 TTS 生成");
  }

  // Step 3: Screenshots (dark + light)
  if (!process.argv.includes("--skip-screenshots")) {
    console.log("\n  清理旧截图...");
    cleanDir(archiveScreenshotDir, ".png");
    cleanDir(archiveScreenshotLightDir, ".png");
    run("截取 GitHub 页面 (暗色)", "npx tsx scripts/capture-screenshots.ts", env);
    run("截取 GitHub 页面 (亮色)", "npx tsx scripts/capture-screenshots.ts --light", env);
  } else {
    console.log("\n⏭ 跳过截图");
  }

  // Step 4: Audio durations + screenshot meta
  generateAudioDurations(archiveAudioDir);
  generateScreenshotMeta(archiveScreenshotDir);

  console.log(`\n${"=".repeat(50)}`);
  console.log("✅ 流水线完成！");
  console.log("  运行 npm start 预览视频");
  console.log("  运行 npm run build 导出 MP4");
  console.log("=".repeat(50));
}

main().catch((err) => {
  console.error("❌ 流水线出错:", err);
  process.exit(1);
});
