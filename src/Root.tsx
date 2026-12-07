import React from "react";
import { Composition } from "remotion";
import { ClaudeEditing } from "./ClaudeEditing";

export const Root: React.FC = () => (
  <Composition
    id="ClaudeEditing"
    component={ClaudeEditing}
    width={1280}
    height={720}
    fps={30}
    durationInFrames={900}
    defaultProps={{ audio: true }}
  />
);
