import { execSync } from "child_process";
import * as fs from "fs";
import * as path from "path";

const ROOT = path.join(__dirname, "..");
const args = process.argv.slice(2);
const dateArg = args.find((arg) => arg.startsWith("--date="));

if (!dateArg) {
  console.error("错误: 请使用 --date=YYYY-MM-DD 来指定输出日期。");
  process.exit(1);
}

const date = dateArg.split("=")[1];
const outputDir = path.join(ROOT, "out", date);
const outputFile = path.join(outputDir, "video.mp4");

fs.mkdirSync(outputDir, { recursive: true });

execSync(`npx remotion render GithubTrending ${outputFile}`, {
  cwd: ROOT,
  stdio: "inherit",
});

console.log(`\n✅ 已导出视频到: ${outputFile}`);
