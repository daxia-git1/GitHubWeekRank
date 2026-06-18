import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { useTheme } from "../styles/ThemeContext";
import {
  projects,
  TRENDING_WEEK,
  TRENDING_THEME,
  TRENDING_THEME_SUB,
  TRENDING_ISSUE,
  TRENDING_TAGS,
} from "../data/trending";
import { Background } from "./Background";

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, height, durationInFrames } = useVideoConfig();
  const { theme, getRankColor } = useTheme();

  // ===== Phase 1: Brand Identity (0-90f) =====

  // Dual scan lines - top down and bottom up
  const scanDown = interpolate(frame, [0, 45], [-50, height + 50], {
    extrapolateRight: "clamp",
  });
  const scanUp = interpolate(frame, [0, 45], [height + 50, -50], {
    extrapolateRight: "clamp",
  });
  const scanOpacity = interpolate(frame, [0, 5, 35, 45], [0, 0.5, 0.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Flash when lines cross (~frame 22)
  const crossFlash = interpolate(frame, [18, 22, 26], [0, 0.3, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Header text character-by-character
  const headerText = "GitHub Trending · 一周热榜";
  const headerChars = Math.min(
    headerText.length,
    Math.floor(Math.max(0, frame - 10) / 2.5)
  );
  const headerDisplay = headerText.slice(0, headerChars);
  const headerCursorVisible =
    headerChars < headerText.length && frame > 10;

  // Issue number slam
  const issueSlam = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { damping: 8, stiffness: 200, mass: 0.5 },
  });
  const issueScale = interpolate(issueSlam, [0, 0.4, 1], [4, 0.9, 1]);

  // ===== Phase 2: Theme Announcement (60-180f) =====

  // Theme title slam (kept from original)
  const themeSlam = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: { damping: 7, stiffness: 200, mass: 0.6 },
  });
  const themeScale = interpolate(themeSlam, [0, 0.35, 1], [5, 0.88, 1]);
  const themeGlow = interpolate(frame, [63, 76, 93], [0, 1, 0.65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Date + subtitle
  const dateOpacity = spring({
    frame: Math.max(0, frame - 85),
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Subtitle typewriter
  const subText = TRENDING_THEME_SUB;
  const subChars = Math.min(
    subText.length,
    Math.floor(Math.max(0, frame - 95) / 2)
  );
  const subDisplay = subText.slice(0, subChars);
  const subCursorVisible = subChars < subText.length && frame > 95;

  // ===== Phase 3: Preview Grid (150-end) =====

  const gridStart = 150;
  const gridStagger = 4;

  // Tags
  const tagsStart = gridStart + 10 * gridStagger + 20;

  // Exit
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 25, durationInFrames - 5],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill>
      <Background />

      {/* Dual scan lines */}
      {theme.effects.scanLines && (
        <>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: scanDown,
              height: 2,
              background: `linear-gradient(90deg, transparent, ${theme.colors.blue}80, ${theme.colors.blue}, ${theme.colors.blue}80, transparent)`,
              opacity: scanOpacity,
              boxShadow: `0 0 20px ${theme.colors.blue}40`,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: scanUp,
              height: 2,
              background: `linear-gradient(90deg, transparent, ${theme.colors.purple}80, ${theme.colors.purple}, ${theme.colors.purple}80, transparent)`,
              opacity: scanOpacity,
              boxShadow: `0 0 20px ${theme.colors.purple}40`,
            }}
          />

          {/* Cross flash */}
          {crossFlash > 0 && (
            <AbsoluteFill
              style={{
                background: `radial-gradient(circle at 50% 50%, rgba(88,166,255,${crossFlash}) 0%, transparent 60%)`,
              }}
            />
          )}
        </>
      )}

      {/* Main content */}
      <AbsoluteFill
        style={{
          padding: "60px 50px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          opacity: exitOpacity,
        }}
      >
        {/* Phase 1: Header - character by character */}
        <div
          style={{
            textAlign: "center",
            marginBottom: 40,
            minHeight: 40,
          }}
        >
          <span
            style={{
              fontFamily: "'Noto Sans SC', sans-serif",
              fontSize: 38,
              fontWeight: 500,
              color: theme.colors.textSecondary,
              letterSpacing: 4,
            }}
          >
            {headerDisplay}
            {headerCursorVisible && (
              <span
                style={{
                  color: theme.colors.blue,
                  opacity: Math.sin(frame * 0.25) > 0 ? 1 : 0,
                }}
              >
                |
              </span>
            )}
          </span>
          {/* Issue number - slam in */}
          {issueSlam > 0.01 && (
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 38,
                fontWeight: 700,
                color: theme.colors.blue,
                marginLeft: 8,
                display: "inline-block",
                transform: `scale(${issueScale})`,
                opacity: issueSlam,
              }}
            >
              {TRENDING_ISSUE}
            </span>
          )}
        </div>

        {/* Phase 2: Theme title - slam */}
        <div
          style={{
            textAlign: "center",
            transform: `scale(${themeScale})`,
            opacity: themeSlam,
            marginBottom: 28,
          }}
        >
          <span
            style={{
              fontFamily: "'Noto Sans SC', sans-serif",
              fontSize: 88,
              fontWeight: 900,
              background: `linear-gradient(135deg, ${theme.colors.blue}, ${theme.colors.purple}, ${theme.colors.green})`,
              backgroundSize: "200% 200%",
              backgroundPosition: `${50 + Math.sin(frame * 0.03) * 30}% 50%`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: `drop-shadow(0 0 ${20 * themeGlow}px ${theme.colors.blue}70)`,
              letterSpacing: 6,
            }}
          >
            {TRENDING_THEME}
          </span>
        </div>

        {/* Date + subtitle typewriter */}
        <div
          style={{
            textAlign: "center",
            opacity: dateOpacity,
            marginBottom: 50,
          }}
        >
          <span
            style={{
              fontFamily: "'Noto Sans SC', sans-serif",
              fontSize: 34,
              color: theme.colors.orange,
              fontWeight: 600,
              letterSpacing: 2,
            }}
          >
            {TRENDING_WEEK}
          </span>
          <br />
          <span
            style={{
              fontFamily: "'Noto Sans SC', sans-serif",
              fontSize: 30,
              color: theme.colors.textSecondary,
              marginTop: 8,
              display: "inline-block",
            }}
          >
            {subDisplay}
            {subCursorVisible && (
              <span
                style={{
                  color: theme.colors.blue,
                  opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0,
                }}
              >
                |
              </span>
            )}
          </span>
        </div>

        {/* Phase 3: 2x5 Preview grid */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 28,
            justifyContent: "center",
            marginBottom: 40,
          }}
        >
          {projects.map((p, i) => {
            const cellSpring = spring({
              frame: Math.max(0, frame - (gridStart + i * gridStagger)),
              fps,
              config: { damping: 14, stiffness: 140 },
            });
            const rankColor = getRankColor(p.rank);
            const dir = i % 2 === 0 ? -1 : 1;
            const slideX = interpolate(cellSpring, [0, 1], [dir * 40, 0]);

            return (
              <div
                key={p.rank}
                style={{
                  opacity: cellSpring,
                  transform: `translateX(${slideX}px)`,
                  width: 468,
                  display: "flex",
                  alignItems: "center",
                  borderRadius: 10,
                  overflow: "hidden",
                  background: "rgba(255,255,255,0.03)",
                  border: `${theme.surfaces.cardBorderWidth}px solid ${i < 3 ? rankColor + "30" : theme.surfaces.cardBorder}`,
                }}
              >
                {/* Rank color left bar */}
                <div
                  style={{
                    width: 4,
                    alignSelf: "stretch",
                    background: rankColor,
                    opacity: 0.8,
                    flexShrink: 0,
                  }}
                />
                <div
                  style={{
                    padding: "26px 24px",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    flex: 1,
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 28,
                      fontWeight: 800,
                      color: rankColor,
                      flexShrink: 0,
                      width: 36,
                    }}
                  >
                    #{p.rank}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 30,
                      fontWeight: 700,
                      color: theme.colors.text,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {p.name}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Noto Sans SC', sans-serif",
                      fontSize: 24,
                      color: theme.colors.textSecondary,
                      opacity: 0.6,
                      marginLeft: "auto",
                      flexShrink: 0,
                    }}
                  >
                    {p.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tags */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            justifyContent: "center",
            marginBottom: 20,
          }}
        >
          {TRENDING_TAGS.map((tag, i) => {
            const tagSpring = spring({
              frame: Math.max(0, frame - (tagsStart + i * 3)),
              fps,
              config: { damping: 12, stiffness: 150 },
            });
            return (
              <div
                key={tag}
                style={{
                  opacity: tagSpring,
                  transform: `scale(${tagSpring})`,
                  padding: "10px 22px",
                  borderRadius: 20,
                  background: theme.surfaces.tagBg,
                  border: theme.surfaces.tagBorder,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Noto Sans SC', sans-serif",
                    fontSize: 28,
                    color: theme.colors.blue,
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
