import "./index.css";
import { Composition } from "remotion";
import { TerminalAnimation } from "./TerminalAnimation";
import { MainComposition, VIDEO_CONFIG } from "./MainComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 终端动画 */}
      <Composition
        id="TerminalAnimation"
        component={TerminalAnimation}
        durationInFrames={900}
        fps={60}
        width={1920}
        height={1080}
      />

      {/* 主宣传视频 */}
      <Composition
        id="MainVideo"
        component={MainComposition}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
