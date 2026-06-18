import React from "react";
import { useTheme } from "../styles/ThemeContext";
import { CyberTechBackground } from "./backgrounds/CyberTechBackground";
import { NeoBrutalBackground } from "./backgrounds/NeoBrutalBackground";
import { RetroTermBackground } from "./backgrounds/RetroTermBackground";
import { AuroraBackground } from "./backgrounds/AuroraBackground";
import { OceanBackground } from "./backgrounds/OceanBackground";
import { SakuraBackground } from "./backgrounds/SakuraBackground";

export const Background: React.FC = () => {
  const { theme } = useTheme();

  switch (theme.id) {
    case "neobrutal":
      return <NeoBrutalBackground />;
    case "retroterm":
      return <RetroTermBackground />;
    case "aurora":
      return <AuroraBackground />;
    case "ocean":
      return <OceanBackground />;
    case "sakura":
      return <SakuraBackground />;
    case "cybertech":
    default:
      return <CyberTechBackground />;
  }
};
