import React from "react";
import { interpolate } from "remotion";
import { useTheme } from "../styles/ThemeContext";

interface BrowserFrameProps {
  url: string;
  children: React.ReactNode;
  rank?: number;
  frame?: number;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  url,
  children,
  rank = 1,
  frame = 100,
}) => {
  const { theme, getRankAccent } = useTheme();
  const accent = getRankAccent(rank);
  const charsToShow = Math.min(
    url.length,
    Math.floor(frame / 2)
  );
  const displayUrl = url.slice(0, charsToShow);
  const showCursor = charsToShow < url.length;

  const shimmerOpacity = interpolate(frame, [0, 12, 18], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activityPulse = 0.4 + Math.sin(frame * 0.1) * 0.4;

  return (
    <div
      style={{
        width: 960,
        height: 1500,
        borderRadius: 16,
        overflow: "hidden",
        border: `${theme.colors.borderWidth}px solid ${theme.colors.border}`,
        background: theme.colors.bg,
        boxShadow: theme.effects.glows
          ? `0 25px 80px rgba(0,0,0,0.6), 0 8px 30px rgba(0,0,0,0.4), 0 0 40px ${accent.glow}`
          : theme.surfaces.browserShadow,
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Rank color top accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${accent.primary}, transparent)`,
          zIndex: 10,
        }}
      />

      {/* Window chrome */}
      <div
        style={{
          height: 48,
          background: theme.surfaces.browserChromeBg,
          borderBottom: `${theme.colors.borderWidth}px solid ${theme.colors.border}`,
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 12,
          flexShrink: 0,
        }}
      >
        {/* Traffic lights */}
        <div style={{ display: "flex", gap: 8, marginRight: 8 }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
            <div
              key={i}
              style={{
                width: 13,
                height: 13,
                borderRadius: "50%",
                background: c,
              }}
            />
          ))}
        </div>

        {/* Activity indicator */}
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#3fb950",
            opacity: activityPulse,
            boxShadow: "0 0 6px #3fb95080",
            marginRight: 4,
          }}
        />

        {/* Address bar */}
        <div
          style={{
            flex: 1,
            height: 30,
            borderRadius: 8,
            background: theme.surfaces.browserAddressBarBg,
            border: `${theme.colors.borderWidth}px solid ${theme.colors.border}`,
            display: "flex",
            alignItems: "center",
            padding: "0 12px",
            gap: 8,
          }}
        >
          <svg
            width={12}
            height={12}
            viewBox="0 0 16 16"
            fill={theme.colors.textSecondary}
          >
            <path d="M4 4v2H3.5a1 1 0 00-1 1v6.5a1 1 0 001 1h9a1 1 0 001-1V7a1 1 0 00-1-1H12V4a4 4 0 10-8 0zm6 0v2H6V4a2 2 0 114 0z" />
          </svg>
          <span
            style={{
              fontFamily: "'SF Mono', 'Cascadia Code', monospace",
              fontSize: 18,
              color: theme.colors.textSecondary,
            }}
          >
            {displayUrl}
            {showCursor && (
              <span
                style={{
                  color: accent.primary,
                  opacity: Math.sin(frame * 0.25) > 0 ? 1 : 0,
                }}
              >
                |
              </span>
            )}
          </span>
        </div>
      </div>

      {/* Content viewport */}
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {children}

        {/* Shimmer loading bars */}
        {shimmerOpacity > 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: theme.colors.bg,
              opacity: shimmerOpacity,
              padding: "30px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {[0.85, 0.6, 0.95, 0.5, 0.75].map((w, i) => (
              <div
                key={i}
                style={{
                  width: `${w * 100}%`,
                  height: i === 0 ? 28 : 18,
                  borderRadius: 6,
                  background: `linear-gradient(90deg, ${theme.colors.bgCard} 0%, ${theme.colors.border} ${((frame * 3 + i * 30) % 100)}%, ${theme.colors.bgCard} 100%)`,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
