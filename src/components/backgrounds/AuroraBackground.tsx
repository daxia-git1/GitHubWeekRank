import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const AuroraBackground: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: "#08021a" }}>
      {/* Deep space base gradient */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 40% 30%, rgba(100, 20, 120, 0.2) 0%, transparent 60%), " +
            "radial-gradient(ellipse at 70% 70%, rgba(20, 50, 120, 0.15) 0%, transparent 55%), " +
            "linear-gradient(170deg, #0f0528 0%, #08021a 50%, #050116 100%)",
        }}
      />

      {/* Aurora bands - flowing colored light */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          <filter id="au-blur-lg">
            <feGaussianBlur stdDeviation="40" />
          </filter>
          <filter id="au-blur-md">
            <feGaussianBlur stdDeviation="25" />
          </filter>
        </defs>

        {/* Pink aurora band */}
        <ellipse
          cx={540 + Math.sin(frame * 0.006) * 120}
          cy={400 + Math.cos(frame * 0.004) * 60}
          rx={600 + Math.sin(frame * 0.003) * 80}
          ry={100 + Math.sin(frame * 0.005) * 30}
          fill="rgba(255, 107, 157, 0.12)"
          filter="url(#au-blur-lg)"
          transform={`rotate(${-10 + Math.sin(frame * 0.003) * 5} 540 400)`}
        />

        {/* Purple aurora band */}
        <ellipse
          cx={540 + Math.cos(frame * 0.005) * 100}
          cy={650 + Math.sin(frame * 0.004) * 50}
          rx={550 + Math.cos(frame * 0.004) * 70}
          ry={80 + Math.cos(frame * 0.006) * 25}
          fill="rgba(196, 113, 245, 0.10)"
          filter="url(#au-blur-lg)"
          transform={`rotate(${5 + Math.cos(frame * 0.004) * 4} 540 650)`}
        />

        {/* Cyan/teal aurora band */}
        <ellipse
          cx={540 + Math.sin(frame * 0.004 + 2) * 90}
          cy={900 + Math.cos(frame * 0.005) * 40}
          rx={500 + Math.sin(frame * 0.005 + 1) * 60}
          ry={70 + Math.sin(frame * 0.007) * 20}
          fill="rgba(18, 255, 247, 0.07)"
          filter="url(#au-blur-lg)"
          transform={`rotate(${-3 + Math.sin(frame * 0.005) * 3} 540 900)`}
        />

        {/* Orange warmth at bottom */}
        <ellipse
          cx={540 + Math.cos(frame * 0.003) * 80}
          cy={1500 + Math.sin(frame * 0.004) * 30}
          rx={700}
          ry={200}
          fill="rgba(255, 154, 86, 0.06)"
          filter="url(#au-blur-lg)"
        />
      </svg>

      {/* Soft glowing orbs */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          <filter id="au-orb">
            <feGaussianBlur stdDeviation="20" />
          </filter>
        </defs>
        {[
          { x: 200, y: 300, r: 50, color: "255, 107, 157", sp: 0.005, ph: 0 },
          { x: 800, y: 500, r: 40, color: "196, 113, 245", sp: 0.006, ph: 1 },
          { x: 350, y: 850, r: 55, color: "18, 255, 247", sp: 0.004, ph: 2 },
          { x: 750, y: 1200, r: 45, color: "255, 154, 86", sp: 0.005, ph: 3 },
          { x: 150, y: 1500, r: 35, color: "196, 113, 245", sp: 0.007, ph: 4 },
          { x: 900, y: 1700, r: 50, color: "255, 107, 157", sp: 0.004, ph: 5 },
          { x: 500, y: 1100, r: 30, color: "103, 184, 255", sp: 0.006, ph: 6 },
        ].map((orb, i) => {
          const pulse = 0.08 + Math.sin(frame * 0.02 + orb.ph * 2) * 0.03;
          return (
            <circle
              key={i}
              cx={orb.x + Math.sin(frame * orb.sp + orb.ph) * 20}
              cy={orb.y + Math.cos(frame * orb.sp + orb.ph + 1) * 15}
              r={orb.r}
              fill={`rgba(${orb.color}, ${pulse})`}
              filter="url(#au-orb)"
            />
          );
        })}
      </svg>

      {/* Tiny stars */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {[
          { x: 100, y: 80 }, { x: 300, y: 150 }, { x: 520, y: 60 },
          { x: 780, y: 120 }, { x: 950, y: 200 }, { x: 180, y: 450 },
          { x: 650, y: 380 }, { x: 880, y: 520 }, { x: 420, y: 600 },
          { x: 70, y: 750 }, { x: 990, y: 830 }, { x: 280, y: 1000 },
          { x: 600, y: 1050 }, { x: 830, y: 1150 }, { x: 150, y: 1300 },
          { x: 700, y: 1400 }, { x: 450, y: 1550 }, { x: 920, y: 1600 },
          { x: 250, y: 1750 }, { x: 560, y: 1850 },
        ].map((s, i) => {
          const twinkle = 0.2 + Math.sin(frame * 0.04 + i * 1.7) * 0.15;
          return (
            <circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={1.2}
              fill={`rgba(255, 255, 255, ${twinkle})`}
            />
          );
        })}
      </svg>

      {/* Warm light leak overlay */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `linear-gradient(160deg, rgba(196, 113, 245, ${(0.04 + Math.sin(frame * 0.008) * 0.02).toFixed(3)}) 0%, transparent 35%, transparent 65%, rgba(255, 107, 157, ${(0.03 + Math.cos(frame * 0.008) * 0.015).toFixed(3)}) 100%)`,
        }}
      />

      {/* Soft vignette */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 30%, rgba(8, 2, 26, 0.5) 75%, rgba(5, 1, 22, 0.85) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
