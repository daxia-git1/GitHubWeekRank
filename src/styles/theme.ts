import { audioDurations } from "../data/audioDurations";

export const getEntranceDirection = (rank: number): number =>
  rank % 2 === 0 ? 1 : -1;

export const fontSize = {
  hero: 120,
  title: 88,
  rankNumber: 160,
  projectName: 68,
  starCount: 60,
  description: 46,
  label: 40,
  small: 34,
};

export const spacing = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 40,
  xl: 60,
  xxl: 80,
};

export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FPS = 30;

export const INTRO_FRAMES = audioDurations["intro"];
export const OUTRO_FRAMES = audioDurations["outro"];

export const getProjectFrames = (rank: number) =>
  audioDurations[`project-${rank}`] ?? 600;

export const TOTAL_FRAMES =
  INTRO_FRAMES +
  Array.from({ length: 10 }, (_, i) => getProjectFrames(i + 1)).reduce(
    (a, b) => a + b,
    0
  ) +
  OUTRO_FRAMES;
