import puppeteer from "puppeteer-core";
import * as fs from "fs";
import * as path from "path";
import { projects, TRENDING_DATE } from "../src/data/trending";

async function captureScreenshots() {
  const date = process.env.VIDEO_DATE || TRENDING_DATE;
  const isLight = process.argv.includes("--light");
  const folder = isLight ? "screenshots-light" : "screenshots";
  const colorScheme = isLight ? "light" : "dark";
  const archiveDir = path.join(__dirname, "..", "public", date, folder);
  fs.mkdirSync(archiveDir, { recursive: true });

  console.log(`启动本地 Edge 浏览器... (${colorScheme} 模式)`);
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 960, height: 900, deviceScaleFactor: 2 });
  await page.emulateMediaFeatures([
    { name: "prefers-color-scheme", value: colorScheme },
  ]);

  let skipped = 0;

  for (const project of projects) {
    const archivePath = path.join(archiveDir, `rank-${project.rank}.png`);

    if (fs.existsSync(archivePath)) {
      console.log(`  [跳过] rank-${project.rank}.png 已存在 (${project.repo})`);
      continue;
    }

    console.log(`  [截图] #${project.rank} ${project.repo}...`);

    try {
      await page.goto(project.url, {
        waitUntil: "networkidle2",
        timeout: 30000,
      });

      await new Promise((r) => setTimeout(r, 2000));

      const bodyHeight = await page.evaluate(() => {
        return Math.min(document.body.scrollHeight, 5000);
      });

      await page.screenshot({
        path: archivePath,
        fullPage: false,
        type: "png",
        clip: { x: 0, y: 0, width: 960, height: bodyHeight },
      });

      const stats = fs.statSync(archivePath);
      console.log(
        `  [完成] rank-${project.rank}.png (${(stats.size / 1024 / 1024).toFixed(1)} MB)`
      );
    } catch {
      skipped++;
      console.log(`  [未截取] #${project.rank} ${project.repo} — 无法访问，已跳过`);
    }
  }

  await browser.close();

  if (skipped > 0) {
    console.log(`\n⚠ ${skipped} 个项目截图未完成，可能需要代理才能访问 GitHub`);
    console.log(`  配置代理后重新运行即可补截（已有截图不会重复截取）`);
  }
  console.log(`\n截图完成！保存在 ${archiveDir} 目录`);
}

captureScreenshots();
