import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useTheme } from "../../styles/ThemeContext";

export const NeoBrutalBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { theme } = useTheme();

  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      {/* Subtle dot grid pattern */}
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.06 }}>
        {Array.from({ length: 40 }, (_, row) =>
          Array.from({ length: 22 }, (_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={col * 50 + 15}
              cy={row * 50 + 15}
              r={1.5}
              fill={theme.colors.border}
            />
          ))
        )}
      </svg>

      {/* Decorative colored blocks at edges */}
      <div
        style={{
          position: "absolute",
          top: 60,
          right: -40,
          width: 120,
          height: 120,
          background: theme.rankColors[0],
          border: `${theme.colors.borderWidth}px solid ${theme.colors.border}`,
          borderRadius: 8,
          transform: `rotate(${12 + Math.sin(frame * 0.008) * 3}deg)`,
          opacity: 0.15,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 200,
          left: -30,
          width: 90,
          height: 90,
          background: theme.rankColors[1],
          border: `${theme.colors.borderWidth}px solid ${theme.colors.border}`,
          borderRadius: 8,
          transform: `rotate(${-8 + Math.cos(frame * 0.006) * 2}deg)`,
          opacity: 0.12,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 900,
          right: -20,
          width: 70,
          height: 70,
          background: theme.rankColors[2],
          border: `${theme.colors.borderWidth}px solid ${theme.colors.border}`,
          borderRadius: 8,
          transform: `rotate(${20 + Math.sin(frame * 0.01) * 4}deg)`,
          opacity: 0.10,
        }}
      />

      {/* Subtle horizontal lines */}
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.03 }}>
        {Array.from({ length: 8 }, (_, i) => {
          const y = 200 + i * 220;
          return (
            <line
              key={i}
              x1={40}
              y1={y}
              x2={1040}
              y2={y}
              stroke={theme.colors.border}
              strokeWidth={1}
              strokeDasharray="8 12"
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
