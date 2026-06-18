import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { fontSize } from "../styles/theme";
import { useTheme } from "../styles/ThemeContext";

interface RankBadgeProps {
  rank: number;
  delay?: number;
  name?: string;
}

export const RankBadge: React.FC<RankBadgeProps> = ({
  rank,
  delay = 0,
  name,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, getRankColor } = useTheme();
  const f = Math.max(0, frame - delay);

  const slam = spring({
    frame: f,
    fps,
    config: { damping: 8, stiffness: 200, mass: 0.6 },
  });
  const slamScale = interpolate(slam, [0, 0.5, 1], [3, 0.9, 1]);
  const slamOpacity = interpolate(slam, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  const borderAngle = interpolate(f, [0, 120], [0, 360], {
    extrapolateRight: "extend",
  });
  const glowPulse = interpolate(f, [15, 30, 45, 60], [0.4, 1, 0.6, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "extend",
  });

  const color = getRankColor(rank);
  const isTop3 = rank <= 3;
  const size = isTop3 ? 160 : 130;

  const particleProgress = interpolate(f, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const breathe = isTop3
    ? 1 + Math.sin(frame * 0.05) * 0.03
    : 1;

  return (
    <div
      style={{
        position: "relative",
        width: size + 80,
        height: size + 80 + (name ? 40 : 0),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        transform: `scale(${breathe})`,
      }}
    >
      {/* Particle burst */}
      {theme.effects.particles && (
        <svg
          width={size + 80}
          height={size + 80}
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          {Array.from({ length: 16 }, (_, i) => {
            const angle = (i / 16) * Math.PI * 2;
            const dist = particleProgress * (60 + (i % 3) * 20);
            const cx = (size + 80) / 2 + Math.cos(angle) * dist;
            const cy = (size + 80) / 2 + Math.sin(angle) * dist;
            const r = interpolate(particleProgress, [0, 0.3, 1], [0, 3, 0.5]);
            const opacity = interpolate(particleProgress, [0, 0.2, 1], [0, 0.8, 0]);
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={r}
                fill={i % 2 === 0 ? color : theme.colors.text}
                opacity={opacity}
              />
            );
          })}
        </svg>
      )}

      {/* Neon glow ring */}
      {theme.effects.neonBorders && (
        <div
          style={{
            position: "absolute",
            top: (80 - 20) / 2,
            left: (80 - 20) / 2,
            width: size + 20,
            height: size + 20,
            borderRadius: "50%",
            background: `conic-gradient(from ${borderAngle}deg, ${color}00, ${color}, ${color}00)`,
            opacity: glowPulse * 0.6,
            filter: `blur(${isTop3 ? 15 : 8}px)`,
          }}
        />
      )}

      {/* Outer ring */}
      {theme.effects.neonBorders ? (
        <div
          style={{
            position: "absolute",
            top: (80 - 12) / 2,
            left: (80 - 12) / 2,
            width: size + 12,
            height: size + 12,
            borderRadius: "50%",
            padding: 3,
            background: `conic-gradient(from ${borderAngle}deg, ${color}20, ${color}, ${color}20)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              background: theme.surfaces.badgeInnerBg,
            }}
          />
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            top: (80 - 12) / 2,
            left: (80 - 12) / 2,
            width: size + 12,
            height: size + 12,
            borderRadius: "50%",
            background: theme.surfaces.badgeInnerBg,
            border: `${theme.colors.borderWidth}px solid ${theme.colors.border}`,
          }}
        />
      )}

      {/* Crown for #1 */}
      {rank === 1 && (
        <svg
          width={40}
          height={28}
          viewBox="0 0 40 28"
          style={{
            position: "absolute",
            top: 8,
            left: (size + 80) / 2 - 20,
            filter: theme.effects.glows ? `drop-shadow(0 0 8px ${color}80)` : "none",
            opacity: slamOpacity,
          }}
        >
          <path
            d="M2 24 L8 10 L15 18 L20 4 L25 18 L32 10 L38 24 Z"
            fill={color}
            stroke={color}
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
        </svg>
      )}

      {/* Number */}
      <div
        style={{
          position: "absolute",
          top: (size + 80) / 2 - (isTop3 ? fontSize.rankNumber : 130) / 2,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${slamScale})`,
          opacity: slamOpacity,
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: isTop3 ? fontSize.rankNumber : 130,
            fontWeight: 900,
            color,
            lineHeight: 1,
            textShadow: theme.effects.glows
              ? `0 0 20px ${color}90, 0 0 40px ${color}50, 0 0 80px ${color}30`
              : "none",
          }}
        >
          {rank}
        </span>
      </div>

      {/* Project name label */}
      {name && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: slamOpacity * 0.8,
          }}
        >
          <span
            style={{
              fontFamily: "'Noto Sans SC', sans-serif",
              fontSize: 26,
              fontWeight: 600,
              color: theme.colors.textSecondary,
              letterSpacing: 1,
            }}
          >
            {name}
          </span>
        </div>
      )}
    </div>
  );
};
