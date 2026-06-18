import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const CyberTechBackground: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: "#050508" }}>
      {/* Dark base gradient - cool tones */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(20, 40, 100, 0.15) 0%, transparent 60%), " +
            "radial-gradient(ellipse at 70% 80%, rgba(60, 20, 80, 0.12) 0%, transparent 55%), " +
            "linear-gradient(170deg, #08080e 0%, #050508 40%, #030306 100%)",
        }}
      />

      {/* Light leak - cool diagonal */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, rgba(30, 80, 120, 0.04) 0%, transparent 40%, transparent 60%, rgba(60, 30, 100, 0.03) 100%)",
          opacity: 0.7 + Math.sin(frame * 0.008) * 0.15,
        }}
      />

      {/* Bokeh circles - cool palette */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          <filter id="bk-sm">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <filter id="bk-md">
            <feGaussianBlur stdDeviation="18" />
          </filter>
          <filter id="bk-lg">
            <feGaussianBlur stdDeviation="28" />
          </filter>
        </defs>

        {/* Large cool bokeh */}
        <circle
          cx={180 + Math.sin(frame * 0.005) * 15}
          cy={350 + Math.cos(frame * 0.004) * 20}
          r={90}
          fill="rgba(40, 100, 200, 0.06)"
          filter="url(#bk-lg)"
        />
        <circle
          cx={850 + Math.sin(frame * 0.006 + 1) * 12}
          cy={600 + Math.cos(frame * 0.005 + 2) * 18}
          r={70}
          fill="rgba(120, 60, 200, 0.05)"
          filter="url(#bk-lg)"
        />
        <circle
          cx={500 + Math.sin(frame * 0.004 + 3) * 20}
          cy={1500 + Math.cos(frame * 0.003) * 15}
          r={100}
          fill="rgba(40, 180, 200, 0.05)"
          filter="url(#bk-lg)"
        />

        {/* Medium bokeh */}
        {[
          { x: 120, y: 800, r: 35, a: 0.15, sp: 0.007, ph: 0 },
          { x: 900, y: 200, r: 40, a: 0.12, sp: 0.006, ph: 1.5 },
          { x: 700, y: 1100, r: 30, a: 0.10, sp: 0.008, ph: 3 },
          { x: 300, y: 1400, r: 45, a: 0.13, sp: 0.005, ph: 2 },
          { x: 950, y: 1700, r: 38, a: 0.11, sp: 0.007, ph: 4 },
          { x: 150, y: 1200, r: 28, a: 0.12, sp: 0.006, ph: 5 },
          { x: 600, y: 400, r: 32, a: 0.14, sp: 0.009, ph: 1 },
        ].map((b, i) => (
          <circle
            key={`m${i}`}
            cx={b.x + Math.sin(frame * b.sp + b.ph) * 10}
            cy={b.y + Math.cos(frame * b.sp + b.ph + 1) * 12}
            r={b.r}
            fill={`rgba(${i % 3 === 0 ? "88, 166, 255" : i % 3 === 1 ? "188, 140, 255" : "86, 212, 221"}, ${b.a * 0.5})`}
            filter="url(#bk-md)"
          />
        ))}

        {/* Small bright spots */}
        {[
          { x: 250, y: 150, r: 12, ph: 0 },
          { x: 800, y: 450, r: 8, ph: 1 },
          { x: 100, y: 600, r: 10, ph: 2 },
          { x: 950, y: 900, r: 14, ph: 3 },
          { x: 400, y: 1050, r: 9, ph: 4 },
          { x: 700, y: 1350, r: 11, ph: 5 },
          { x: 200, y: 1650, r: 13, ph: 6 },
          { x: 850, y: 1800, r: 10, ph: 7 },
          { x: 500, y: 700, r: 7, ph: 8 },
          { x: 650, y: 1600, r: 15, ph: 9 },
          { x: 350, y: 950, r: 6, ph: 10 },
          { x: 750, y: 250, r: 8, ph: 11 },
        ].map((b, i) => {
          const twinkle =
            0.25 +
            Math.sin(frame * 0.04 + b.ph * 2.3) * 0.18 +
            Math.sin(frame * 0.07 + b.ph) * 0.12;
          return (
            <circle
              key={`s${i}`}
              cx={b.x + Math.sin(frame * 0.01 + b.ph) * 5}
              cy={b.y + Math.cos(frame * 0.008 + b.ph) * 5}
              r={b.r}
              fill={`rgba(140, 180, 255, ${twinkle})`}
              filter="url(#bk-sm)"
            />
          );
        })}
      </svg>

      {/* Grid lines - slow upward scroll */}
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.04 }}>
        {Array.from({ length: 25 }, (_, i) => {
          const baseY = i * 80;
          const y = ((baseY - frame * 0.3) % 2000 + 2000) % 2000;
          return (
            <line
              key={i}
              x1={0}
              y1={y}
              x2={1080}
              y2={y}
              stroke="#58a6ff"
              strokeWidth={1}
            />
          );
        })}
      </svg>

      {/* Floating code symbols */}
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.03 }}>
        {["{ }", "< >", "/ *", "0x", "( )", ": :"].map((sym, i) => {
          const x = 100 + ((i * 170) % 980);
          const baseY = 200 + i * 280;
          const y = ((baseY - frame * 0.2 - i * 50) % 2200 + 2200) % 2200;
          return (
            <text
              key={i}
              x={x}
              y={y}
              fill="#58a6ff"
              fontSize={18}
              fontFamily="'SF Mono', 'Cascadia Code', monospace"
              opacity={0.5 + Math.sin(frame * 0.02 + i) * 0.3}
            >
              {sym}
            </text>
          );
        })}
      </svg>

      {/* Edge glow - left blue, right purple */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `linear-gradient(90deg, rgba(88,166,255,${(0.06 + Math.sin(frame * 0.01) * 0.02).toFixed(3)}) 0%, transparent 15%, transparent 85%, rgba(188,140,255,${(0.06 + Math.cos(frame * 0.01) * 0.02).toFixed(3)}) 100%)`,
        }}
      />

      {/* Film grain */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "150px 150px",
          opacity: 0.035,
          mixBlendMode: "overlay",
        }}
      />

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 25%, rgba(0, 0, 0, 0.5) 75%, rgba(0, 0, 0, 0.9) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
