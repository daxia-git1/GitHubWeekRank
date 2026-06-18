import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { useTheme } from "../styles/ThemeContext";

interface SubtitleProps {
  lines: { text: string; from: number; to: number }[];
}

export const Subtitle: React.FC<SubtitleProps> = ({ lines }) => {
  const frame = useCurrentFrame();
  const { theme } = useTheme();

  const activeLine = lines.find((l) => frame >= l.from && frame <= l.to);
  if (!activeLine) return null;

  const fadeIn = interpolate(frame, [activeLine.from, activeLine.from + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [activeLine.to - 8, activeLine.to], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);

  const slideY = interpolate(frame, [activeLine.from, activeLine.from + 10], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 40,
        right: 40,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `translateY(${slideY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "14px 32px",
          borderRadius: 14,
          background: theme.surfaces.subtitleBg,
          ...(theme.effects.glassMorphism ? { backdropFilter: "blur(12px)" } : {}),
          border: theme.surfaces.subtitleBorder,
          maxWidth: 900,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: "'Noto Sans SC', sans-serif",
            fontSize: 42,
            fontWeight: 600,
            color: theme.colors.text,
            lineHeight: 1.5,
            letterSpacing: 1,
          }}
        >
          {activeLine.text}
        </span>
      </div>
    </div>
  );
};
