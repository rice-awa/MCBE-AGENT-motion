import "./index.css";
import { Composition } from "remotion";
import { TerminalAnimation } from "./TerminalAnimation";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TerminalAnimation"
        component={TerminalAnimation}
        durationInFrames={540}
        fps={60}
        width={1920}
        height={1080}
      />
    </>
  );
};
