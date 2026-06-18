import { ThemeConfig } from "./types";

export const cyberTechTheme: ThemeConfig = {
  id: "cybertech",
  name: "CyberTech",
  colors: {
    bg: "#0d1117",
    bgLight: "#161b22",
    bgCard: "#1c2128",
    border: "#30363d",
    borderWidth: 1,
    text: "#f0f6fc",
    textSecondary: "#8b949e",
    blue: "#58a6ff",
    green: "#3fb950",
    purple: "#bc8cff",
    orange: "#f0883e",
    red: "#f85149",
    yellow: "#e3b341",
    star: "#e3b341",
  },
  rankColors: [
    "#ffd700",
    "#c0c0c0",
    "#cd7f32",
    "#58a6ff",
    "#58a6ff",
    "#58a6ff",
    "#58a6ff",
    "#58a6ff",
    "#58a6ff",
    "#58a6ff",
  ],
  rankAccents: [
    { primary: "#ffd700", glow: "#ffd70060", bg: "#ffd70015" },
    { primary: "#c0c0c0", glow: "#c0c0c060", bg: "#c0c0c015" },
    { primary: "#cd7f32", glow: "#cd7f3260", bg: "#cd7f3215" },
    { primary: "#58a6ff", glow: "#58a6ff60", bg: "#58a6ff15" },
    { primary: "#bc8cff", glow: "#bc8cff60", bg: "#bc8cff15" },
    { primary: "#56d4dd", glow: "#56d4dd60", bg: "#56d4dd15" },
    { primary: "#58a6ff", glow: "#58a6ff60", bg: "#58a6ff15" },
    { primary: "#bc8cff", glow: "#bc8cff60", bg: "#bc8cff15" },
    { primary: "#56d4dd", glow: "#56d4dd60", bg: "#56d4dd15" },
    { primary: "#3fb950", glow: "#3fb95060", bg: "#3fb95015" },
  ],
  effects: {
    particles: true,
    scanLines: true,
    glows: true,
    neonBorders: true,
    shockwaveRings: true,
    screenShake: true,
    textGradients: true,
    glassMorphism: true,
    typewriterCursor: true,
  },
  surfaces: {
    cardBg: "rgba(13, 17, 23, 0.75)",
    cardBorder: "rgba(255, 255, 255, 0.1)",
    cardBorderWidth: 1,
    cardBorderRadius: 14,
    cardShadow:
      "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)",

    overlayBg: "rgba(0, 0, 0, 0.6)",
    overlayCardBg: "rgba(10, 14, 23, 0.92)",

    browserChromeBg: "#1c2128",
    browserAddressBarBg: "#0d1117",
    browserShadow:
      "0 25px 80px rgba(0,0,0,0.6), 0 8px 30px rgba(0,0,0,0.4)",

    badgeInnerBg: "#0a0e17",

    ctaInnerBg: "rgba(10, 14, 23, 0.9)",
    ctaTextStyle: "gradient",
    ctaTextColor: "#f0f6fc",

    subtitleBg: "rgba(0, 0, 0, 0.75)",
    subtitleBorder: "1px solid rgba(255,255,255,0.08)",

    tagBg: "rgba(88, 166, 255, 0.08)",
    tagBorder: "1px solid #58a6ff30",
  },
  typography: {
    headingFamily: "'Inter', sans-serif",
    bodyFamily: "'Noto Sans SC', sans-serif",
    monoFamily: "'SF Mono', 'Cascadia Code', monospace",
  },
};
