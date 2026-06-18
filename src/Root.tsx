import React from "react";
import { Composition } from "remotion";
import { z } from "zod";
import { GithubTrending } from "./GithubTrending";
import {
  VIDEO_WIDTH,
  VIDEO_HEIGHT,
  VIDEO_FPS,
  TOTAL_FRAMES,
} from "./styles/theme";

const schema = z.object({
  themeId: z.enum(["cybertech", "neobrutal", "retroterm", "aurora", "ocean", "sakura"]),
});

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="GithubTrending"
        component={GithubTrending}
        schema={schema}
        durationInFrames={TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeId: "neobrutal" as const }}
      />
    </>
  );
};
