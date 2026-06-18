import { ThemeConfig } from "./types";
import { cyberTechTheme } from "./cybertech";
import { neoBrutalTheme } from "./neobrutal";
import { retroTermTheme } from "./retroterm";
import { auroraTheme } from "./aurora";
import { oceanTheme } from "./ocean";
import { sakuraTheme } from "./sakura";

export const themes: Record<string, ThemeConfig> = {
  cybertech: cyberTechTheme,
  neobrutal: neoBrutalTheme,
  retroterm: retroTermTheme,
  aurora: auroraTheme,
  ocean: oceanTheme,
  sakura: sakuraTheme,
};

export type { ThemeConfig, RankAccent } from "./types";
