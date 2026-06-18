export interface RankAccent {
  primary: string;
  glow: string;
  bg: string;
}

export interface ThemeColors {
  bg: string;
  bgLight: string;
  bgCard: string;
  border: string;
  borderWidth: number;
  text: string;
  textSecondary: string;
  blue: string;
  green: string;
  purple: string;
  orange: string;
  red: string;
  yellow: string;
  star: string;
}

export interface ThemeEffects {
  particles: boolean;
  scanLines: boolean;
  glows: boolean;
  neonBorders: boolean;
  shockwaveRings: boolean;
  screenShake: boolean;
  textGradients: boolean;
  glassMorphism: boolean;
  typewriterCursor: boolean;
}

export interface ThemeSurfaces {
  cardBg: string;
  cardBorder: string;
  cardBorderWidth: number;
  cardBorderRadius: number;
  cardShadow: string;

  overlayBg: string;
  overlayCardBg: string;

  browserChromeBg: string;
  browserAddressBarBg: string;
  browserShadow: string;

  badgeInnerBg: string;

  ctaInnerBg: string;
  ctaTextStyle: "gradient" | "solid";
  ctaTextColor: string;

  subtitleBg: string;
  subtitleBorder: string;

  tagBg: string;
  tagBorder: string;
}

export interface ThemeTypography {
  headingFamily: string;
  bodyFamily: string;
  monoFamily: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  colors: ThemeColors;
  rankColors: string[];
  rankAccents: RankAccent[];
  effects: ThemeEffects;
  surfaces: ThemeSurfaces;
  typography: ThemeTypography;
}
