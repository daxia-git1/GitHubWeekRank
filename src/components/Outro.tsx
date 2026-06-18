import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { fontSize, spacing } from "../styles/theme";
import { useTheme } from "../styles/ThemeContext";
import { Background } from "./Background";
import { projects, TRENDING_TAGS, TRENDING_STATS_LABEL } from "../data/trending";

const MEDALS = ["\u{1F947}", "\u{1F948}", "\u{1F949}"];

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const { theme, getRankColor } = useTheme();

  // --- Converging particles ---
  const converge = interpolate(frame, [0, 30], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Post-convergence orbit
  const orbitPhase = Math.max(0, frame - 30) * 0.008;

  // --- Title ---
  const titleSlam = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 150, mass: 0.8 },
  });
  const titleScale = interpolate(titleSlam, [0, 0.5, 1], [3, 0.92, 1]);

  // TOP 10 letter spacing animation
  const letterSpacing = interpolate(titleSlam, [0, 0.4, 1], [30, 2, 6]);

  // --- Stats row ---
  const totalWeeklyGain = projects.reduce((s, p) => s + p.weeklyGain, 0);
  const statsSpring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  // --- Top 3 card ---
  const cardOpacity = interpolate(frame, [18, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- CTA ---
  const ctaAppear = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: { damping: 10, stiffness: 100 },
  });
  const ctaGlow = interpolate(
    frame,
    [55, 70, 85, 100, 115, 130, 145],
    [0, 1, 0.5, 1, 0.5, 1, 0.5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // --- Border rotation ---
  const borderAngle = interpolate(frame, [0, 120], [0, 360], {
    extrapolateRight: "extend",
  });

  // --- Exit ---
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames - 3],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill>
      <Background />

      {/* Enhanced converging particles with comet tails */}
      {theme.effects.particles && (
      <svg width={width} height={height} style={{ position: "absolute" }}>
        {Array.from({ length: 50 }, (_, i) => {
          const angle = (i / 50) * Math.PI * 2;
          const isLarge = i % 5 === 0;
          const maxDist = 500;

          let cx: number, cy: number;
          if (converge > 0) {
            const dist = converge * maxDist;
            cx =
              width / 2 +
              Math.cos(angle + frame * 0.01) * dist;
            cy =
              height * 0.35 +
              Math.sin(angle + frame * 0.01) * dist * 0.6;
          } else {
            const orbitR = 30 + (i % 7) * 12;
            cx =
              width / 2 +
              Math.cos(angle + orbitPhase + i * 0.3) * orbitR;
            cy =
              height * 0.35 +
              Math.sin(angle + orbitPhase + i * 0.3) * orbitR * 0.5;
          }

          const baseOpacity =
            converge > 0
              ? interpolate(converge, [0, 0.3, 1], [0.6, 0.8, 0.3])
              : 0.4 + Math.sin(frame * 0.03 + i) * 0.2;
          const r =
            converge > 0
              ? interpolate(converge, [0, 1], [1.5, isLarge ? 4 : 3])
              : isLarge
                ? 2.5
                : 1.5;
          const particleColor =
            i % 3 === 0
              ? theme.colors.blue
              : i % 3 === 1
                ? theme.colors.purple
                : theme.colors.green;

          return (
            <React.Fragment key={i}>
              {/* Comet tail for large particles */}
              {isLarge && converge > 0.1 && (
                <>
                  {[1, 2, 3].map((t) => {
                    const tailAngle = angle + frame * 0.01;
                    const tailDist = converge * maxDist + t * 15;
                    const tx =
                      width / 2 + Math.cos(tailAngle) * tailDist;
                    const ty =
                      height * 0.35 +
                      Math.sin(tailAngle) * tailDist * 0.6;
                    return (
                      <circle
                        key={t}
                        cx={tx}
                        cy={ty}
                        r={r * (1 - t * 0.25)}
                        fill={particleColor}
                        opacity={baseOpacity * (1 - t * 0.3)}
                      />
                    );
                  })}
                </>
              )}
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill={particleColor}
                opacity={baseOpacity}
              />
            </React.Fragment>
          );
        })}
      </svg>
      )}

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: spacing.lg,
          opacity: fadeOut,
          padding: `0 ${spacing.xl}px`,
        }}
      >
        {/* Title with letter-spacing animation */}
        <div
          style={{
            transform: `scale(${titleScale})`,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Noto Sans SC', sans-serif",
              fontSize: fontSize.title,
              fontWeight: 800,
              color: theme.colors.text,
              textShadow: `0 0 20px ${theme.colors.blue}30`,
            }}
          >
            以上就是本周
          </span>
          <br />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: fontSize.hero + 10,
              fontWeight: 900,
              ...(theme.effects.textGradients
                ? {
                    background: `linear-gradient(135deg, ${theme.colors.blue}, ${theme.colors.green}, ${theme.colors.purple})`,
                    backgroundSize: "200% 200%",
                    backgroundPosition: `${50 + Math.sin(frame * 0.04) * 30}% 50%`,
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }
                : { color: theme.colors.text }
              ),
              filter: theme.effects.glows ? `drop-shadow(0 0 20px ${theme.colors.blue}60)` : "none",
              letterSpacing,
            }}
          >
            TOP 10
          </span>
        </div>

        {/* Stats row (moved from Intro) */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            width: "100%",
            maxWidth: 800,
            opacity: statsSpring,
            transform: `translateY(${interpolate(statsSpring, [0, 1], [20, 0])}px)`,
          }}
        >
          {[
            { value: "10", label: "主力项目" },
            {
              value: `${Math.round(totalWeeklyGain / 1000)}K+`,
              label: "总周增长",
            },
            { value: `${TRENDING_TAGS.length}种`, label: TRENDING_STATS_LABEL },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 50,
                  fontWeight: 900,
                  color: theme.colors.text,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "'Noto Sans SC', sans-serif",
                  fontSize: 26,
                  color: theme.colors.textSecondary,
                  marginTop: 4,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Top 3 leaderboard in glass card */}
        <div
          style={{
            opacity: cardOpacity,
            textAlign: "center",
            maxWidth: 880,
            width: "100%",
            padding: `${spacing.md}px ${spacing.lg}px`,
            borderRadius: 20,
            background: theme.effects.glassMorphism ? "rgba(255,255,255,0.04)" : theme.surfaces.cardBg,
            border: `${theme.surfaces.cardBorderWidth}px solid ${theme.surfaces.cardBorder}`,
            backdropFilter: theme.effects.glassMorphism ? "blur(15px)" : "none",
            boxShadow: theme.effects.glassMorphism ? undefined : theme.surfaces.cardShadow,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {projects.slice(0, 3).map((p, i) => {
            const rowSpring = spring({
              frame: Math.max(0, frame - (25 + i * 6)),
              fps,
              config: { damping: 14, stiffness: 120 },
            });
            const color = getRankColor(i + 1);
            return (
              <div
                key={p.rank}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  opacity: rowSpring,
                  transform: `translateX(${interpolate(rowSpring, [0, 1], [30, 0])}px)`,
                }}
              >
                <span style={{ fontSize: 36 }}>{MEDALS[i]}</span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 34,
                    fontWeight: 700,
                    color,
                  }}
                >
                  {p.name}
                </span>
                <span
                  style={{
                    fontFamily: "'Noto Sans SC', sans-serif",
                    fontSize: 28,
                    color: theme.colors.textSecondary,
                    marginLeft: "auto",
                  }}
                >
                  {p.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* CTA button with neon border */}
        <div
          style={{
            transform: `scale(${ctaAppear})`,
            opacity: ctaAppear,
          }}
        >
          <div
            style={{
              padding: 3,
              borderRadius: 50,
              ...(theme.effects.neonBorders
                ? {
                    background: `conic-gradient(from ${borderAngle}deg, ${theme.colors.blue}, ${theme.colors.purple}, ${theme.colors.green}, ${theme.colors.blue})`,
                    boxShadow: `0 0 ${25 * ctaGlow}px ${theme.colors.blue}40, 0 0 ${50 * ctaGlow}px ${theme.colors.purple}20`,
                  }
                : {
                    border: `${theme.colors.borderWidth}px solid ${theme.colors.border}`,
                    boxShadow: theme.surfaces.cardShadow,
                  }
              ),
            }}
          >
            <div
              style={{
                padding: `${spacing.sm + 4}px ${spacing.xxl}px`,
                borderRadius: 48,
                background: theme.surfaces.ctaInnerBg,
                backdropFilter: theme.effects.glassMorphism ? "blur(20px)" : "none",
              }}
            >
              <span
                style={{
                  fontFamily: "'Noto Sans SC', sans-serif",
                  fontSize: fontSize.description + 2,
                  fontWeight: 700,
                  ...(theme.surfaces.ctaTextStyle === "gradient"
                    ? {
                        background: `linear-gradient(90deg, ${theme.colors.blue}, ${theme.colors.purple})`,
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }
                    : { color: theme.surfaces.ctaTextColor }
                  ),
                }}
              >
                关注获取每周更新
              </span>
            </div>
          </div>
        </div>

        {/* Sub-CTA + GitHub icon */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            opacity: cardOpacity * 0.6,
          }}
        >
          <span
            style={{
              fontFamily: "'Noto Sans SC', sans-serif",
              fontSize: 26,
              color: theme.colors.textSecondary,
              letterSpacing: 2,
            }}
          >
            每周日更新 · GitHub Trending
          </span>
          <svg
            width={56}
            height={56}
            viewBox="0 0 24 24"
            fill={theme.colors.textSecondary}
            style={{ filter: `drop-shadow(0 0 10px ${theme.colors.blue}40)` }}
          >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
