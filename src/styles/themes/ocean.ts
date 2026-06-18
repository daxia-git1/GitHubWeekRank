import { ThemeConfig } from "./types";

export const oceanTheme: ThemeConfig = {
  id: "ocean",
  name: "Ocean Deep",
  colors: {
    bg: "#040d21",
    bgLight: "#071a33",
    bgCard: "#0a1f3d",
    border: "rgba(14, 165, 233, 0.2)",
    borderWidth: 1,
    text: "#e0f2fe",
    textSecondary: "#7dd3fc",
    blue: "#0ea5e9",
    green: "#2dd4bf",
    purple: "#818cf8",
    orange: "#fb923c",
    red: "#f87171",
    yellow: "#fbbf24",
    star: "#fbbf24",
  },
  rankColors: [
    "#fbbf24",
    "#cbd5e1",
    "#d4884a",
    "#0ea5e9",
    "#22d3ee",
    "#2dd4bf",
    "#0ea5e9",
    "#22d3ee",
    "#2dd4bf",
    "#818cf8",
  ],
  rankAccents: [
    { primary: "#fbbf24", glow: "#fbbf2450", bg: "#fbbf2412" },
    { primary: "#cbd5e1", glow: "#cbd5e150", bg: "#cbd5e112" },
    { primary: "#d4884a", glow: "#d4884a50", bg: "#d4884a12" },
    { primary: "#0ea5e9", glow: "#0ea5e950", bg: "#0ea5e912" },
    { primary: "#22d3ee", glow: "#22d3ee50", bg: "#22d3ee12" },
    { primary: "#2dd4bf", glow: "#2dd4bf50", bg: "#2dd4bf12" },
    { primary: "#0ea5e9", glow: "#0ea5e950", bg: "#0ea5e912" },
    { primary: "#22d3ee", glow: "#22d3ee50", bg: "#22d3ee12" },
    { primary: "#2dd4bf", glow: "#2dd4bf50", bg: "#2dd4bf12" },
    { primary: "#818cf8", glow: "#818cf850", bg: "#818cf812" },
  ],
  effects: {
    particles: false,
    scanLines: false,
    glows: true,
    neonBorders: false,
    shockwaveRings: false,
    screenShake: false,
    textGradients: true,
    glassMorphism: true,
    typewriterCursor: true,
  },
  surfaces: {
    cardBg: "rgba(4, 13, 33, 0.75)",
    cardBorder: "rgba(14, 165, 233, 0.15)",
    cardBorderWidth: 1,
    cardBorderRadius: 16,
    cardShadow:
      "0 8px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(14, 165, 233, 0.06)",

    overlayBg: "rgba(4, 13, 33, 0.7)",
    overlayCardBg: "rgba(7, 26, 51, 0.92)",

    browserChromeBg: "#0a1f3d",
    browserAddressBarBg: "#040d21",
    browserShadow:
      "0 25px 80px rgba(0, 0, 0, 0.5), 0 0 40px rgba(14, 165, 233, 0.08)",

    badgeInnerBg: "#04101e",

    ctaInnerBg: "rgba(14, 165, 233, 0.15)",
    ctaTextStyle: "gradient",
    ctaTextColor: "#e0f2fe",

    subtitleBg: "rgba(4, 13, 33, 0.85)",
    subtitleBorder: "1px solid rgba(14, 165, 233, 0.12)",

    tagBg: "rgba(14, 165, 233, 0.08)",
    tagBorder: "1px solid rgba(14, 165, 233, 0.15)",
  },
  typography: {
    headingFamily: "'Inter', sans-serif",
    bodyFamily: "'Noto Sans SC', sans-serif",
    monoFamily: "'SF Mono', 'Cascadia Code', monospace",
  },
};
