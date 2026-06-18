import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const OceanBackground: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: "#020a1a" }}>
      {/* Deep ocean gradient */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(14, 165, 233, 0.08) 0%, transparent 50%), " +
            "radial-gradient(ellipse at 30% 60%, rgba(45, 212, 191, 0.05) 0%, transparent 50%), " +
            "linear-gradient(180deg, #061428 0%, #040d21 30%, #020816 70%, #01060f 100%)",
        }}
      />

      {/* Underwater caustic light patterns */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          <filter id="oc-caustic">
            <feGaussianBlur stdDeviation="30" />
          </filter>
        </defs>
        {[
          { x: 300, y: 200, rx: 200, ry: 80, ph: 0 },
          { x: 700, y: 500, rx: 180, ry: 70, ph: 1.5 },
          { x: 400, y: 900, rx: 220, ry: 90, ph: 3 },
          { x: 600, y: 1300, rx: 190, ry: 75, ph: 4.5 },
          { x: 250, y: 1600, rx: 210, ry: 85, ph: 2 },
        ].map((c, i) => {
          const shift = Math.sin(frame * 0.004 + c.ph) * 60;
          const scale = 1 + Math.sin(frame * 0.006 + c.ph) * 0.2;
          return (
            <ellipse
              key={i}
              cx={c.x + shift}
              cy={c.y}
              rx={c.rx * scale}
              ry={c.ry * scale}
              fill="rgba(14, 165, 233, 0.03)"
              filter="url(#oc-caustic)"
              transform={`rotate(${Math.sin(frame * 0.003 + c.ph) * 15} ${c.x + shift} ${c.y})`}
            />
          );
        })}
      </svg>

      {/* Rising bubbles */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          <filter id="oc-bubble">
            <feGaussianBlur stdDeviation="1.5" />
          </filter>
        </defs>
        {[
          { x: 150, r: 6, speed: 0.5, ph: 0, wobble: 8 },
          { x: 350, r: 4, speed: 0.4, ph: 300, wobble: 12 },
          { x: 520, r: 8, speed: 0.35, ph: 600, wobble: 6 },
          { x: 700, r: 5, speed: 0.55, ph: 150, wobble: 10 },
          { x: 880, r: 7, speed: 0.45, ph: 450, wobble: 9 },
          { x: 250, r: 3, speed: 0.6, ph: 800, wobble: 14 },
          { x: 600, r: 5, speed: 0.38, ph: 550, wobble: 7 },
          { x: 450, r: 4, speed: 0.52, ph: 200, wobble: 11 },
          { x: 800, r: 6, speed: 0.42, ph: 700, wobble: 8 },
          { x: 100, r: 3, speed: 0.48, ph: 400, wobble: 13 },
          { x: 950, r: 5, speed: 0.37, ph: 100, wobble: 9 },
        ].map((b, i) => {
          const y = ((2000 - frame * b.speed - b.ph) % 2200 + 2200) % 2200 - 100;
          const wobX = b.x + Math.sin(frame * 0.015 + b.ph * 0.01) * b.wobble;
          return (
            <circle
              key={i}
              cx={wobX}
              cy={y}
              r={b.r}
              fill="none"
              stroke="rgba(14, 165, 233, 0.12)"
              strokeWidth={0.8}
              filter="url(#oc-bubble)"
            />
          );
        })}
      </svg>

      {/* Gentle wave patterns */}
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.025 }}>
        {Array.from({ length: 6 }, (_, i) => {
          const baseY = 200 + i * 300;
          const points = Array.from({ length: 20 }, (_, j) => {
            const x = j * 60 - 30;
            const y =
              baseY +
              Math.sin(x * 0.008 + frame * 0.01 + i * 1.5) * 30 +
              Math.sin(x * 0.004 + frame * 0.006) * 15;
            return `${x},${y}`;
          }).join(" ");
          return (
            <polyline
              key={i}
              points={points}
              fill="none"
              stroke="#0ea5e9"
              strokeWidth={1}
            />
          );
        })}
      </svg>

      {/* Deep light rays from top */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "60%",
          top: 0,
          background:
            "linear-gradient(180deg, rgba(14, 165, 233, 0.04) 0%, transparent 100%)",
          opacity: 0.6 + Math.sin(frame * 0.008) * 0.15,
        }}
      />

      {/* Subtle color shifts */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `linear-gradient(90deg, rgba(45, 212, 191, ${(0.02 + Math.sin(frame * 0.007) * 0.01).toFixed(3)}) 0%, transparent 20%, transparent 80%, rgba(14, 165, 233, ${(0.02 + Math.cos(frame * 0.009) * 0.01).toFixed(3)}) 100%)`,
        }}
      />

      {/* Depth vignette */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 30%, transparent 25%, rgba(2, 8, 22, 0.4) 65%, rgba(1, 4, 12, 0.85) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
