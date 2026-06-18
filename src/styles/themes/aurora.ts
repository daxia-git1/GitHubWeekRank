import { ThemeConfig } from "./types";

export const auroraTheme: ThemeConfig = {
  id: "aurora",
  name: "Aurora",
  colors: {
    bg: "#0f0528",
    bgLight: "#150835",
    bgCard: "#1a0c3e",
    border: "rgba(255, 255, 255, 0.12)",
    borderWidth: 1,
    text: "#f8f0ff",
    textSecondary: "#b8a0d4",
    blue: "#67b8ff",
    green: "#4ade80",
    purple: "#c471f5",
    orange: "#ff9a56",
    red: "#ff6b9d",
    yellow: "#fbbf24",
    star: "#fbbf24",
  },
  rankColors: [
    "#fbbf24",
    "#e0e0e0",
    "#d4884a",
    "#ff6b9d",
    "#c471f5",
    "#12fff7",
    "#ff9a56",
    "#67b8ff",
    "#4ade80",
    "#ff6b9d",
  ],
  rankAccents: [
    { primary: "#fbbf24", glow: "#fbbf2460", bg: "#fbbf2415" },
    { primary: "#e0e0e0", glow: "#e0e0e060", bg: "#e0e0e015" },
    { primary: "#d4884a", glow: "#d4884a60", bg: "#d4884a15" },
    { primary: "#ff6b9d", glow: "#ff6b9d60", bg: "#ff6b9d18" },
    { primary: "#c471f5", glow: "#c471f560", bg: "#c471f518" },
    { primary: "#12fff7", glow: "#12fff760", bg: "#12fff718" },
    { primary: "#ff9a56", glow: "#ff9a5660", bg: "#ff9a5618" },
    { primary: "#67b8ff", glow: "#67b8ff60", bg: "#67b8ff18" },
    { primary: "#4ade80", glow: "#4ade8060", bg: "#4ade8018" },
    { primary: "#ff6b9d", glow: "#ff6b9d60", bg: "#ff6b9d18" },
  ],
  effects: {
    particles: true,
    scanLines: false,
    glows: true,
    neonBorders: false,
    shockwaveRings: true,
    screenShake: true,
    textGradients: true,
    glassMorphism: true,
    typewriterCursor: true,
  },
  surfaces: {
    cardBg: "rgba(20, 10, 50, 0.7)",
    cardBorder: "rgba(255, 255, 255, 0.1)",
    cardBorderWidth: 1,
    cardBorderRadius: 20,
    cardShadow:
      "0 12px 40px rgba(196, 113, 245, 0.15), 0 4px 16px rgba(0, 0, 0, 0.3)",

    overlayBg: "rgba(15, 5, 40, 0.7)",
    overlayCardBg: "rgba(20, 10, 50, 0.92)",

    browserChromeBg: "#1a0c3e",
    browserAddressBarBg: "#0f0528",
    browserShadow:
      "0 25px 80px rgba(196, 113, 245, 0.2), 0 8px 30px rgba(0, 0, 0, 0.4)",

    badgeInnerBg: "#0f0528",

    ctaInnerBg: "rgba(196, 113, 245, 0.2)",
    ctaTextStyle: "gradient",
    ctaTextColor: "#f8f0ff",

    subtitleBg: "rgba(15, 5, 40, 0.8)",
    subtitleBorder: "1px solid rgba(196, 113, 245, 0.15)",

    tagBg: "rgba(196, 113, 245, 0.1)",
    tagBorder: "1px solid rgba(196, 113, 245, 0.2)",
  },
  typography: {
    headingFamily: "'Inter', sans-serif",
    bodyFamily: "'Noto Sans SC', sans-serif",
    monoFamily: "'SF Mono', 'Cascadia Code', monospace",
  },
};
