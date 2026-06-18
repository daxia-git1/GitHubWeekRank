import React from "react";
import { Sequence, Audio, staticFile } from "remotion";
import {
  INTRO_FRAMES,
  OUTRO_FRAMES,
  getProjectFrames,
} from "./styles/theme";
import { ThemeProvider } from "./styles/ThemeContext";
import { projects, TRENDING_DATE } from "./data/trending";
import { Intro } from "./components/Intro";
import { ProjectCard } from "./components/ProjectCard";
import { Outro } from "./components/Outro";

interface GithubTrendingProps {
  themeId?: string;
}

export const GithubTrending: React.FC<GithubTrendingProps> = ({
  themeId = "cybertech",
}) => {
  const reversedProjects = [...projects].reverse();

  let cursor = INTRO_FRAMES;

  return (
    <ThemeProvider themeId={themeId}>
      {/* Intro */}
      <Sequence from={0} durationInFrames={INTRO_FRAMES} name="Intro">
        <Intro />
        <Audio src={staticFile(`${TRENDING_DATE}/audio/intro.mp3`)} />
      </Sequence>

      {/* Project cards */}
      {reversedProjects.map((project) => {
        const dur = getProjectFrames(project.rank);
        const from = cursor;
        cursor += dur;
        return (
          <Sequence
            key={project.rank}
            from={from}
            durationInFrames={dur}
            name={`#${project.rank} ${project.repo}`}
          >
            <ProjectCard project={project} />
            <Audio src={staticFile(`${TRENDING_DATE}/audio/project-${project.rank}.mp3`)} />
          </Sequence>
        );
      })}

      {/* Outro */}
      <Sequence
        from={cursor}
        durationInFrames={OUTRO_FRAMES}
        name="Outro"
      >
        <Outro />
        <Audio src={staticFile(`${TRENDING_DATE}/audio/outro.mp3`)} />
      </Sequence>
    </ThemeProvider>
  );
};
