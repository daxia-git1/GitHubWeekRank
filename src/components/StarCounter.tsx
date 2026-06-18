import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { fontSize } from "../styles/theme";
import { useTheme } from "../styles/ThemeContext";

interface StarCounterProps {
  totalStars: number;
  weeklyGain: number;
  delay?: number;
}

export const StarCounter: React.FC<StarCounterProps> = ({
  totalStars,
  weeklyGain,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme } = useTheme();
  const f = Math.max(0, frame - delay);

  const appear = spring({ frame: f, fps, config: { damping: 15, stiffness: 120 } });

  const countProgress = interpolate(f, [5, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gainAppear = spring({
    frame: Math.max(0, f - 30),
    fps,
    config: { damping: 10, stiffness: 120 },
  });

  const gainPulse = interpolate(f, [35, 45, 55, 65], [1, 1.2, 1, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const starGlow = interpolate(f, [10, 25, 40], [0, 1, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const displayStars = Math.round(countProgress * totalStars);

  const formatNumber = (n: number) => {
    if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
    return n.toLocaleString();
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        transform: `scale(${appear})`,
        opacity: appear,
      }}
    >
      {/* Total stars */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, position: "relative" }}>
        {/* Star glow */}
        {theme.effects.glows && (
        <div
          style={{
            position: "absolute",
            left: -10,
            top: -10,
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${theme.colors.star}${Math.round(starGlow * 40).toString(16).padStart(2, "0")}, transparent 70%)`,
            filter: "blur(10px)",
          }}
        />
        )}
        <svg width={44} height={44} viewBox="0 0 24 24" fill={theme.colors.star} style={{ filter: `drop-shadow(0 0 8px ${theme.colors.star}80)`, position: "relative" }}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: fontSize.starCount,
            fontWeight: 700,
            color: theme.colors.text,
            fontVariantNumeric: "tabular-nums",
            textShadow: theme.effects.glows ? `0 0 15px ${theme.colors.blue}40` : "none",
          }}
        >
          {formatNumber(displayStars)}
        </span>
      </div>

      {/* Weekly gain */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          transform: `scale(${gainAppear * gainPulse})`,
          opacity: gainAppear,
          padding: "6px 20px",
          borderRadius: 30,
          background: `${theme.colors.green}15`,
          border: `${theme.colors.borderWidth}px solid ${theme.colors.green}30`,
          boxShadow: theme.effects.glows ? `0 0 20px ${theme.colors.green}20, inset 0 0 15px ${theme.colors.green}10` : theme.surfaces.cardShadow,
        }}
      >
        <svg width={24} height={24} viewBox="0 0 24 24" fill={theme.colors.green}>
          <path d="M7 14l5-5 5 5H7z" />
        </svg>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: fontSize.label,
            fontWeight: 700,
            color: theme.colors.green,
            textShadow: theme.effects.glows ? `0 0 15px ${theme.colors.green}60` : "none",
          }}
        >
          +{weeklyGain.toLocaleString()} 本周
        </span>
      </div>
    </div>
  );
};
