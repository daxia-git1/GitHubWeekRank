import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { useTheme } from "../styles/ThemeContext";

interface RankTitleProps {
  rank: number;
  name: string;
  isNew?: boolean;
}

export const RankTitle: React.FC<RankTitleProps> = ({ rank, name, isNew }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, getRankColor } = useTheme();

  const color = getRankColor(rank);

  const numberSlam = spring({
    frame,
    fps,
    config: { damping: 8, stiffness: 200, mass: 0.5 },
  });
  const numberScale = interpolate(numberSlam, [0, 0.4, 1], [5, 0.88, 1]);

  const slam = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: { damping: 8, stiffness: 180, mass: 0.6 },
  });
  const cardScale = interpolate(slam, [0, 0.4, 1], [5, 0.9, 1]);
  const cardOpacity = interpolate(slam, [0, 0.15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const exit = interpolate(frame, [80, 110], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitY = interpolate(frame, [80, 110], [0, -60], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (exit <= 0) return null;

  const borderAngle = interpolate(frame, [0, 120], [0, 360], {
    extrapolateRight: "extend",
  });

  const pulse = interpolate(frame, [12, 20, 28], [1, 1.08, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shockwaveRadius = interpolate(frame, [5, 30], [0, 500], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shockwaveOpacity = interpolate(frame, [5, 15, 30], [0, 0.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dimOpacity = interpolate(frame, [0, 8, 80, 110], [0, 0.5, 0.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const newParticleProgress = interpolate(frame, [15, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 100,
      }}
    >
      {/* Background dimming overlay */}
      <AbsoluteFill
        style={{
          background: theme.surfaces.overlayBg,
          opacity: dimOpacity,
        }}
      />

      {/* Shockwave ring */}
      {theme.effects.shockwaveRings && (
        <svg
          width={1080}
          height={1920}
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <circle
            cx={540}
            cy={960}
            r={shockwaveRadius}
            fill="none"
            stroke={color}
            strokeWidth={2}
            opacity={shockwaveOpacity}
          />
          <circle
            cx={540}
            cy={960}
            r={shockwaveRadius * 0.7}
            fill="none"
            stroke={color}
            strokeWidth={1}
            opacity={shockwaveOpacity * 0.4}
          />
        </svg>
      )}

      <div
        style={{
          transform: `scale(${cardScale}) translateY(${exitY}px)`,
          opacity: cardOpacity * exit,
        }}
      >
        {/* Neon glow border wrapper */}
        <div
          style={theme.effects.neonBorders ? {
            padding: 3,
            borderRadius: 24,
            background: `conic-gradient(from ${borderAngle}deg, ${color}, ${theme.colors.purple}, ${color})`,
            boxShadow: `0 0 40px ${color}40, 0 0 80px ${color}20`,
          } : {
            borderRadius: 24,
            border: `${theme.colors.borderWidth}px solid ${color}`,
            boxShadow: theme.surfaces.cardShadow,
          }}
        >
          <div
            style={{
              padding: "36px 70px",
              borderRadius: 22,
              background: theme.surfaces.overlayCardBg,
              backdropFilter: theme.effects.glassMorphism ? "blur(30px)" : "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              minWidth: 400,
            }}
          >
            {/* Rank number - enters before container (punch-through) */}
            <div
              style={{
                transform: `scale(${numberScale * pulse})`,
                opacity: numberSlam,
                display: "flex",
                alignItems: "baseline",
                gap: 6,
              }}
            >
              <span
                style={{
                  fontFamily: "'Noto Sans SC', sans-serif",
                  fontSize: 54,
                  fontWeight: 600,
                  color: theme.colors.textSecondary,
                }}
              >
                第
              </span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 140,
                  fontWeight: 900,
                  ...(theme.effects.textGradients
                    ? {
                        background: `linear-gradient(135deg, ${color}, ${theme.colors.text})`,
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }
                    : {
                        color: color,
                      }),
                  lineHeight: 1,
                  filter: theme.effects.glows ? `drop-shadow(0 0 20px ${color}60)` : "none",
                }}
              >
                {rank}
              </span>
              <span
                style={{
                  fontFamily: "'Noto Sans SC', sans-serif",
                  fontSize: 54,
                  fontWeight: 600,
                  color: theme.colors.textSecondary,
                }}
              >
                名
              </span>
            </div>

            {/* Divider line */}
            <div
              style={{
                width: interpolate(slam, [0, 1], [0, 200]),
                height: 2,
                background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
                opacity: 0.6,
              }}
            />

            {/* Project name */}
            <span
              style={{
                fontFamily: "'Noto Sans SC', sans-serif",
                fontSize: 50,
                fontWeight: 700,
                color: theme.colors.text,
                letterSpacing: 3,
                textShadow: `0 0 15px ${color}30`,
              }}
            >
              {name}
            </span>

            {/* New badge with particles */}
            {isNew && (
              <div style={{ position: "relative" }}>
                {/* Sparkle particles around NEW badge */}
                <svg
                  width={200}
                  height={60}
                  style={{
                    position: "absolute",
                    top: -15,
                    left: -40,
                  }}
                >
                  {Array.from({ length: 8 }, (_, i) => {
                    const angle = (i / 8) * Math.PI * 2;
                    const dist = newParticleProgress * (30 + (i % 3) * 15);
                    const cx = 100 + Math.cos(angle) * dist;
                    const cy = 30 + Math.sin(angle) * dist;
                    const r = interpolate(
                      newParticleProgress,
                      [0, 0.3, 1],
                      [0, 2.5, 0]
                    );
                    const opacity = interpolate(
                      newParticleProgress,
                      [0, 0.2, 1],
                      [0, 0.9, 0]
                    );
                    return (
                      <circle
                        key={i}
                        cx={cx}
                        cy={cy}
                        r={r}
                        fill={i % 2 === 0 ? theme.colors.orange : theme.colors.red}
                        opacity={opacity}
                      />
                    );
                  })}
                </svg>
                <div
                  style={{
                    marginTop: 4,
                    padding: "5px 20px",
                    borderRadius: 20,
                    background: theme.effects.textGradients
                      ? `linear-gradient(135deg, ${theme.colors.orange}, ${theme.colors.red})`
                      : theme.colors.orange,
                    boxShadow: theme.effects.glows ? `0 0 20px ${theme.colors.orange}40` : "none",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 28,
                      fontWeight: 800,
                      color: "#fff",
                      letterSpacing: 4,
                    }}
                  >
                    NEW
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
