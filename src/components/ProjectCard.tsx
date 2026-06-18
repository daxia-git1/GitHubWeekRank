import React, { useState } from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  staticFile,
} from "remotion";
import { getEntranceDirection } from "../styles/theme";
import { useTheme } from "../styles/ThemeContext";
import { TrendingProject, TRENDING_DATE } from "../data/trending";
import { screenshotHeights } from "../data/screenshotHeights";
import { Background } from "./Background";
import { BrowserFrame } from "./BrowserFrame";
import { RankBadge } from "./RankBadge";
import { RankTitle } from "./RankTitle";
import { FeatureCards } from "./FeatureCards";
import { StarCounter } from "./StarCounter";

interface ProjectCardProps {
  project: TrendingProject;
}

const formatK = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n.toString();

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width } = useVideoConfig();
  const { theme, getRankAccent } = useTheme();

  const accent = getRankAccent(project.rank);
  const dir = getEntranceDirection(project.rank);

  // --- Act boundaries ---
  const act2Start = 80;
  const act3Start = durationInFrames - 60;
  const act2Duration = act3Start - act2Start;

  // ===== ACT 1: Rank Announcement (0 ~ 110) =====

  // Horizontal scan line
  const scanX = interpolate(frame, [0, 20], [-100, width + 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanOpacity = interpolate(frame, [0, 3, 15, 20], [0, 0.8, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Flash big rank number
  const flashScale = interpolate(frame, [5, 8, 12, 18], [5, 1.2, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flashOpacity = interpolate(frame, [5, 8, 15, 18], [0, 0.9, 0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Screen shake (decaying)
  const shakeDecay = interpolate(frame, [10, 28], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX = theme.effects.screenShake ? Math.sin(frame * 1.5) * 5 * shakeDecay : 0;
  const shakeY = theme.effects.screenShake ? Math.cos(frame * 2.1) * 3 * shakeDecay : 0;

  // ===== ACT 2: Project Showcase (80 ~ act3Start) =====

  // 3D perspective entrance
  const enter3d = spring({
    frame: Math.max(0, frame - act2Start),
    fps,
    config: { damping: 14, stiffness: 80, mass: 1 },
  });
  const rotateY = interpolate(enter3d, [0, 1], [dir * 25, 0]);
  const rotateX = interpolate(enter3d, [0, 1], [8, 0]);
  const translateX = interpolate(enter3d, [0, 1], [dir * 200, 0]);
  const browserScale = interpolate(enter3d, [0, 1], [0.85, 1]);
  const browserOpacity = interpolate(enter3d, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Segmented scroll — scale to actual image height
  const imgPixelH = screenshotHeights[project.rank] ?? 12000;
  const displayedH = imgPixelH * (960 / 1920);
  const visibleH = 1450;
  const maxScroll = Math.max(0, displayedH - visibleH);
  const scrollRatio = Math.min(1, maxScroll / 3500);

  const scrollFrame = Math.max(0, frame - (act2Start + 50));
  const seg1End = act2Duration * 0.3;
  const seg2Start = act2Duration * 0.4;
  const seg2End = act2Duration * 0.6;
  const seg3Start = act2Duration * 0.7;
  const seg3End = act2Duration * 0.85;

  const scroll1 = interpolate(scrollFrame, [0, seg1End], [0, -1200 * scrollRatio], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const scroll2 = interpolate(scrollFrame, [seg2Start, seg2End], [0, -1600 * scrollRatio], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const scroll3 = interpolate(scrollFrame, [seg3Start, seg3End], [0, -700 * scrollRatio], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const scrollY = scroll1 + scroll2 + scroll3;

  // StarCounter appear
  const starDelay = act2Start + 70;

  // ===== ACT 3: Exit (last 60 frames) =====

  // 3D flip exit
  const exitProgress = interpolate(
    frame,
    [act3Start, durationInFrames - 10],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const exitRotateX = interpolate(exitProgress, [0, 1], [0, -20]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 80]);
  const exitOpacity = interpolate(exitProgress, [0, 0.8, 1], [1, 0.5, 0]);
  const exitScale = interpolate(exitProgress, [0, 1], [1, 0.93]);

  // Exit scan line (right to left)
  const exitScanX = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames - 3],
    [width + 100, -100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const exitScanOpacity = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames - 15, durationInFrames - 6, durationInFrames - 3],
    [0, 0.6, 0.6, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Neon border rotation
  const borderAngle = interpolate(frame, [0, 240], [0, 360], {
    extrapolateRight: "extend",
  });

  // Progress bar
  const progress = (11 - project.rank) / 10;

  const screenshotFolder = theme.id === "neobrutal" || theme.id === "sakura" ? "screenshots-light" : "screenshots";

  const [screenshotOk, setScreenshotOk] = useState(true);

  const featureItems = [
    `⭐ ${formatK(project.totalStars)} Stars · 本周 +${formatK(project.weeklyGain)}`,
    `🏷️ ${project.tag}｜${project.description}`,
    project.coreFeature,
    `💡 ${project.useCase}`,
    ...(project.isNew ? ["🆕 本周新上榜项目！"] : []),
  ];

  return (
    <AbsoluteFill>
      <Background />

      {/* Progress bar - top */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: `${progress * 100}%`,
          height: 3,
          background: `linear-gradient(90deg, ${accent.primary}80, ${accent.primary})`,
          zIndex: 200,
          boxShadow: theme.effects.glows ? `0 0 10px ${accent.glow}` : "none",
        }}
      />

      {/* Act 1: Horizontal scan line */}
      {theme.effects.scanLines && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: scanX,
            width: 200,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${accent.primary}, ${accent.primary}80, transparent)`,
            opacity: scanOpacity,
            boxShadow: `0 0 20px ${accent.glow}`,
            zIndex: 150,
          }}
        />
      )}

      {/* Act 1: Flash big rank number */}
      {flashOpacity > 0 && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 120,
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 300,
              fontWeight: 900,
              color: accent.primary,
              opacity: flashOpacity,
              transform: `scale(${flashScale})`,
              textShadow: theme.effects.glows ? `0 0 60px ${accent.glow}, 0 0 120px ${accent.glow}` : "none",
            }}
          >
            {project.rank}
          </span>
        </AbsoluteFill>
      )}

      {/* Main content with screen shake */}
      <AbsoluteFill
        style={{
          transform: `translateX(${shakeX}px) translateY(${shakeY}px)`,
        }}
      >
        {/* Act 2: Browser with 3D entrance and 3D exit */}
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: browserOpacity * exitOpacity,
            perspective: 1200,
          }}
        >
          {/* Neon glow behind browser */}
          {theme.effects.neonBorders && (
          <div
            style={{
              position: "absolute",
              width: 980,
              height: 1520,
              borderRadius: 20,
              background: `conic-gradient(from ${borderAngle}deg, ${accent.primary}10, ${accent.primary}50, ${theme.colors.purple}30, ${accent.primary}10)`,
              filter: "blur(30px)",
              opacity: 0.4 * enter3d,
              transform: `rotateY(${rotateY}deg) rotateX(${rotateX + exitRotateX}deg) translateX(${translateX}px) translateY(${exitTranslateY}px) scale(${browserScale * exitScale})`,
            }}
          />
          )}

          {/* Browser frame with real screenshot */}
          <div
            style={{
              transform: `rotateY(${rotateY}deg) rotateX(${rotateX + exitRotateX}deg) translateX(${translateX}px) translateY(${exitTranslateY - 120}px) scale(${browserScale * exitScale})`,
              transformStyle: "preserve-3d",
            }}
          >
            <BrowserFrame
              url={`github.com/${project.repo}`}
              rank={project.rank}
              frame={Math.max(0, frame - act2Start)}
            >
              {screenshotOk ? (
                <img
                  src={staticFile(
                    `${TRENDING_DATE}/${screenshotFolder}/rank-${project.rank}.png`
                  )}
                  onError={() => setScreenshotOk(false)}
                  style={{
                    width: "100%",
                    transform: `translateY(${scrollY}px)`,
                    display: "block",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: 1450,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: theme.colors.background,
                    gap: 16,
                  }}
                >
                  <span style={{ fontSize: 48, opacity: 0.3 }}>📷</span>
                  <span
                    style={{
                      fontFamily: "'Noto Sans SC', sans-serif",
                      fontSize: 26,
                      color: theme.colors.textSecondary,
                    }}
                  >
                    截图未就绪
                  </span>
                  <span
                    style={{
                      fontFamily: "'Noto Sans SC', sans-serif",
                      fontSize: 18,
                      color: theme.colors.textSecondary,
                      opacity: 0.6,
                    }}
                  >
                    请配置代理后重新运行截图步骤
                  </span>
                </div>
              )}
            </BrowserFrame>
          </div>

          {/* StarCounter below browser */}
          <div
            style={{
              marginTop: -80,
              transform: `rotateY(${rotateY * 0.5}deg) translateX(${translateX * 0.5}px) translateY(${exitTranslateY}px)`,
              opacity: exitOpacity,
            }}
          >
            <StarCounter
              totalStars={project.totalStars}
              weeklyGain={project.weeklyGain}
              delay={starDelay}
            />
          </div>

          {/* Rank badge overlay - top right */}
          <div
            style={{
              position: "absolute",
              top: 50,
              right: 20,
              opacity: exitOpacity,
            }}
          >
            <RankBadge
              rank={project.rank}
              delay={12}
              name={project.name}
            />
          </div>
        </AbsoluteFill>

        {/* Rank title announcement */}
        <RankTitle
          rank={project.rank}
          name={project.name}
          isNew={project.isNew}
        />

        {/* Feature cards */}
        <FeatureCards items={featureItems} rankColor={accent.primary} />
      </AbsoluteFill>

      {/* Act 3: Exit scan line */}
      {theme.effects.scanLines && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: exitScanX,
            width: 200,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${accent.primary}80, ${accent.primary}, transparent)`,
            opacity: exitScanOpacity,
            boxShadow: `0 0 20px ${accent.glow}`,
            zIndex: 150,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
