import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { useTheme } from "../styles/ThemeContext";

interface FeatureCardsProps {
  items: string[];
  startOffset?: number;
  interval?: number;
  rankColor?: string;
}

export const FeatureCards: React.FC<FeatureCardsProps> = ({
  items,
  startOffset = 0.2,
  interval = 0.18,
  rankColor: rankColorProp,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const { theme } = useTheme();
  const rankColor = rankColorProp ?? theme.colors.blue;

  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        right: 40,
        bottom: 380,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        alignItems: "flex-start",
      }}
    >
      {items.map((text, i) => {
        const appearFrame = Math.floor(
          durationInFrames * (startOffset + i * interval)
        );
        const delayedFrame = Math.max(0, frame - appearFrame);

        const slideUp = spring({
          frame: delayedFrame,
          fps,
          config: { damping: 14, stiffness: 100, mass: 0.8 },
        });

        if (slideUp < 0.01) return null;

        const dir = i % 2 === 0 ? -1 : 1;
        const slideX = interpolate(slideUp, [0, 1], [dir * 60, 0]);
        const y = interpolate(slideUp, [0, 1], [40, 0]);
        const opacity = interpolate(slideUp, [0, 0.4], [0, 1], {
          extrapolateRight: "clamp",
        });

        const exitStart = durationInFrames - 40;
        const reverseIndex = items.length - 1 - i;
        const exitDelay = reverseIndex * 3;
        const exitOpacity = interpolate(
          frame,
          [exitStart + exitDelay, exitStart + exitDelay + 15],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        const exitX = interpolate(
          frame,
          [exitStart + exitDelay, exitStart + exitDelay + 15],
          [0, dir * -80],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        const charsToShow = Math.floor(
          interpolate(
            delayedFrame,
            [0, Math.min(text.length * 1.5, 45)],
            [0, text.length],
            { extrapolateRight: "clamp" }
          )
        );

        const displayText = text.slice(0, charsToShow);
        const showCursor = charsToShow < text.length && delayedFrame > 0;

        return (
          <div
            key={i}
            style={{
              transform: `translateY(${y}px) translateX(${slideX + exitX}px)`,
              opacity: opacity * exitOpacity,
            }}
          >
            <div
              style={{
                display: "flex",
                borderRadius: theme.surfaces.cardBorderRadius,
                overflow: "hidden",
                background: theme.surfaces.cardBg,
                ...(theme.effects.glassMorphism ? { backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" } : {}),
                border: `${theme.surfaces.cardBorderWidth}px solid ${i === 0 ? rankColor + "40" : theme.surfaces.cardBorder}`,
                boxShadow: theme.surfaces.cardShadow,
                maxWidth: 900,
              }}
            >
              {/* Rank color left bar */}
              <div
                style={{
                  width: 3,
                  flexShrink: 0,
                  background: rankColor,
                  opacity: 0.7,
                }}
              />
              <div style={{ padding: "12px 22px" }}>
                <span
                  style={{
                    fontFamily: "'Noto Sans SC', sans-serif",
                    fontSize: i === 0 ? 38 : 34,
                    fontWeight: i === 0 ? 700 : 500,
                    color: i === 0 ? rankColor : theme.colors.text,
                    lineHeight: 1.6,
                    letterSpacing: 0.5,
                  }}
                >
                  {displayText}
                  {showCursor && (
                    <span
                      style={{
                        color: rankColor,
                        opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0,
                        fontWeight: 300,
                      }}
                    >
                      |
                    </span>
                  )}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
