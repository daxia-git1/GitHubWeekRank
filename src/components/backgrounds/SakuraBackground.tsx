import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useTheme } from "../../styles/ThemeContext";

export const SakuraBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { theme } = useTheme();

  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      {/* Soft pink radial glow */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(249, 168, 201, 0.12) 0%, transparent 60%), " +
            "radial-gradient(ellipse at 80% 70%, rgba(181, 106, 255, 0.06) 0%, transparent 50%)",
        }}
      />

      {/* Delicate dot pattern */}
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.04 }}>
        {Array.from({ length: 32 }, (_, row) =>
          Array.from({ length: 18 }, (_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={col * 62 + 15}
              cy={row * 62 + 15}
              r={1}
              fill="#E91E7B"
            />
          ))
        )}
      </svg>

      {/* Falling sakura petals */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {[
          { x: 120, size: 14, speed: 0.4, drift: 30, ph: 0, rot: 2 },
          { x: 300, size: 10, speed: 0.35, drift: 25, ph: 400, rot: 3 },
          { x: 480, size: 16, speed: 0.45, drift: 35, ph: 200, rot: 1.5 },
          { x: 650, size: 12, speed: 0.38, drift: 28, ph: 600, rot: 2.5 },
          { x: 820, size: 11, speed: 0.42, drift: 32, ph: 100, rot: 1.8 },
          { x: 950, size: 15, speed: 0.36, drift: 22, ph: 500, rot: 3.2 },
          { x: 200, size: 9, speed: 0.5, drift: 20, ph: 300, rot: 2.2 },
          { x: 550, size: 13, speed: 0.33, drift: 38, ph: 700, rot: 1.2 },
          { x: 730, size: 10, speed: 0.47, drift: 26, ph: 150, rot: 2.8 },
          { x: 400, size: 14, speed: 0.39, drift: 30, ph: 550, rot: 1.6 },
          { x: 70, size: 11, speed: 0.44, drift: 24, ph: 350, rot: 3.5 },
          { x: 1000, size: 12, speed: 0.41, drift: 29, ph: 250, rot: 2.1 },
        ].map((petal, i) => {
          const y = ((frame * petal.speed + petal.ph) % 2200) - 150;
          const x = petal.x + Math.sin(frame * 0.012 + petal.ph * 0.01) * petal.drift;
          const rotation = frame * petal.rot + petal.ph;
          const opacity = 0.15 + Math.sin(frame * 0.02 + i) * 0.05;
          return (
            <g key={i} transform={`translate(${x}, ${y}) rotate(${rotation})`}>
              <ellipse
                rx={petal.size}
                ry={petal.size * 0.6}
                fill={i % 3 === 0 ? "#FFB7D0" : i % 3 === 1 ? "#FFC8DD" : "#F9A8C9"}
                opacity={opacity}
              />
              <ellipse
                rx={petal.size * 0.7}
                ry={petal.size * 0.45}
                fill={i % 2 === 0 ? "#FFD6E5" : "#FFCAD4"}
                opacity={opacity * 0.7}
                transform="rotate(30)"
              />
            </g>
          );
        })}
      </svg>

      {/* Decorative branch-like curved lines */}
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.04 }}>
        <path
          d={`M -20 300 Q 200 ${280 + Math.sin(frame * 0.005) * 10} 350 350 Q 500 420 550 380`}
          fill="none"
          stroke="#E91E7B"
          strokeWidth={1.5}
        />
        <path
          d={`M 1100 1200 Q 880 ${1180 + Math.cos(frame * 0.004) * 8} 730 1250 Q 580 1320 530 1280`}
          fill="none"
          stroke="#B56AFF"
          strokeWidth={1.5}
        />
      </svg>

      {/* Soft horizontal dividers */}
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.03 }}>
        {Array.from({ length: 6 }, (_, i) => {
          const y = 250 + i * 280;
          return (
            <line
              key={i}
              x1={80}
              y1={y}
              x2={1000}
              y2={y}
              stroke="#E91E7B"
              strokeWidth={0.5}
              strokeDasharray="4 16"
            />
          );
        })}
      </svg>

      {/* Warm pink gradient at edges */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `linear-gradient(180deg, rgba(249, 168, 201, ${(0.06 + Math.sin(frame * 0.008) * 0.02).toFixed(3)}) 0%, transparent 15%, transparent 85%, rgba(181, 106, 255, ${(0.04 + Math.cos(frame * 0.008) * 0.015).toFixed(3)}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
