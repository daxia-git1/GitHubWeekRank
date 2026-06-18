import * as fs from "fs";
import * as path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

/**
 * Edge TTS 语音生成脚本
 *
 * 免费、无需注册、音质优秀
 *
 * 可选环境变量:
 *   set EDGE_TTS_VOICE=zh-CN-YunxiNeural
 *   set VIDEO_DATE=2026-06-14
 *
 * 可用中文音色:
 *   zh-CN-YunxiNeural    云希 (男·年轻活力，推荐科技内容)
 *   zh-CN-YunyangNeural  云扬 (男·新闻播报风格)
 *   zh-CN-XiaoxiaoNeural 晓晓 (女·活泼自然)
 *   zh-CN-XiaoyiNeural   晓伊 (女·温柔知性)
 */

import { TRENDING_DATE } from "../src/data/trending";

const VOICE = process.env.EDGE_TTS_VOICE || "zh-CN-YunxiNeural";

interface NarrationSegment {
  id: string;
  text: string;
  startSec: number;
  durationSec: number;
}

async function generateTTS(
  tts: MsEdgeTTS,
  segment: NarrationSegment,
  outputDir: string
) {
  const outputPath = path.join(outputDir, `${segment.id}.mp3`);

  if (fs.existsSync(outputPath)) {
    console.log(`  [跳过] ${segment.id}.mp3 已存在`);
    return;
  }

  console.log(`  [生成] ${segment.id}...`);

  try {
    const tempDir = path.join(outputDir, `_tmp_${segment.id}`);
    fs.mkdirSync(tempDir, { recursive: true });
    await tts.toFile(tempDir, segment.text);
    const generatedFile = path.join(tempDir, "audio.mp3");
    if (fs.existsSync(generatedFile)) {
      fs.renameSync(generatedFile, outputPath);
    }
    fs.rmSync(tempDir, { recursive: true, force: true });
    const stats = fs.statSync(outputPath);
    console.log(
      `  [完成] ${segment.id}.mp3 (${(stats.size / 1024).toFixed(1)} KB)`
    );
  } catch (err) {
    console.error(`  [错误] ${segment.id}: ${err}`);
    if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
  }
}

async function main() {
  const date = process.env.VIDEO_DATE || TRENDING_DATE;
  const outputDir = path.join(__dirname, "..", "public", date, "audio");
  const narrationPath = path.join(outputDir, "narration.json");

  if (!fs.existsSync(narrationPath)) {
    console.error("错误: 未找到 narration.json，请先运行:");
    console.error("  set VIDEO_DATE=YYYY-MM-DD");
    console.error("  npm run generate-narration");
    process.exit(1);
  }

  const segments: NarrationSegment[] = JSON.parse(
    fs.readFileSync(narrationPath, "utf-8")
  );
  fs.mkdirSync(outputDir, { recursive: true });

  console.log(`音色: ${VOICE}`);
  console.log(`开始生成 ${segments.length} 段 TTS 音频...\n`);

  const tts = new MsEdgeTTS();
  await tts.setMetadata(
    VOICE,
    OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3
  );

  for (const segment of segments) {
    await generateTTS(tts, segment, outputDir);
  }

  console.log(`\n全部完成！音频文件保存在 ${outputDir} 目录`);
  console.log("可以运行 npm start 预览视频效果");
  console.log("\n如需切换音色，设置环境变量后重新运行：");
  console.log("  set EDGE_TTS_VOICE=zh-CN-XiaoxiaoNeural");
  console.log("  npm run generate-tts");
}

main();
