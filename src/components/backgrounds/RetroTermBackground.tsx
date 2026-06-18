import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const RetroTermBackground: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: "#010101" }}>
      {/* Base green-tinted gradient */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(0, 40, 0, 0.25) 0%, transparent 70%), " +
            "linear-gradient(180deg, #020502 0%, #010301 50%, #000200 100%)",
        }}
      />

      {/* CRT scanlines */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.15) 2px, rgba(0, 0, 0, 0.15) 4px)",
          backgroundSize: "100% 4px",
        }}
      />

      {/* Falling matrix characters */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {Array.from({ length: 18 }, (_, col) => {
          const x = 30 + col * 60;
          const speed = 0.3 + (col % 5) * 0.08;
          const chars = "01{}()<>;:=/+*#$%&";
          return Array.from({ length: 12 }, (_, row) => {
            const baseY = row * 170 - 100;
            const y = ((baseY + frame * speed * (1 + col * 0.05)) % 2100 + 2100) % 2100 - 100;
            const charIdx = (col * 7 + row * 3 + Math.floor(frame * 0.02)) % chars.length;
            const opacity =
              0.03 + Math.sin(frame * 0.03 + col * 0.7 + row * 1.1) * 0.02;
            return (
              <text
                key={`${col}-${row}`}
                x={x}
                y={y}
                fill="#00ff41"
                fontSize={14}
                fontFamily="'SF Mono', 'Cascadia Code', monospace"
                opacity={opacity}
              >
                {chars[charIdx]}
              </text>
            );
          });
        })}
      </svg>

      {/* Bright falling streaks */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          <filter id="rt-glow">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        {[
          { x: 150, speed: 1.2, len: 80, ph: 0 },
          { x: 420, speed: 0.9, len: 120, ph: 200 },
          { x: 680, speed: 1.5, len: 60, ph: 500 },
          { x: 900, speed: 1.1, len: 100, ph: 350 },
          { x: 300, speed: 0.8, len: 90, ph: 700 },
          { x: 780, speed: 1.3, len: 70, ph: 150 },
        ].map((s, i) => {
          const y = ((frame * s.speed + s.ph) % 2100) - 100;
          return (
            <line
              key={i}
              x1={s.x}
              y1={y}
              x2={s.x}
              y2={y + s.len}
              stroke="#00ff41"
              strokeWidth={2}
              opacity={0.12}
              filter="url(#rt-glow)"
            />
          );
        })}
      </svg>

      {/* Horizontal scan bar - slow moving bright line */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: ((frame * 1.5) % 2000) - 40,
          width: "100%",
          height: 80,
          background:
            "linear-gradient(180deg, transparent, rgba(0, 255, 65, 0.03), transparent)",
          pointerEvents: "none",
        }}
      />

      {/* Screen flicker */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: "rgba(0, 255, 65, 0.008)",
          opacity: 0.5 + Math.sin(frame * 0.15) * 0.3 + Math.sin(frame * 0.37) * 0.2,
        }}
      />

      {/* CRT curvature vignette */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0, 0, 0, 0.6) 85%, rgba(0, 0, 0, 0.95) 100%)",
        }}
      />

      {/* Edge glow - green tint on borders */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          boxShadow: "inset 0 0 150px rgba(0, 255, 65, 0.04)",
        }}
      />
    </AbsoluteFill>
  );
};
