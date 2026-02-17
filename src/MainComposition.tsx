import { Composition, Sequence } from "remotion";
import {
  IntroSequence,
  IntroDuration,
  ArchitectureReveal,
  ArchitectureDuration,
  FrameworkShowcase,
  FrameworkDuration,
  MinecraftShowcase,
  GameplayDuration,
  OutroCard,
  OutroDuration,
} from "./scenes";

// 视频配置
export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 30,
  // 总时长计算
  durationInFrames:
    IntroDuration +
    ArchitectureDuration +
    FrameworkDuration +
    GameplayDuration +
    OutroDuration,
};

// 各场景起始帧
const SCENE_STARTS = {
  intro: 0,
  architecture: IntroDuration,
  framework: IntroDuration + ArchitectureDuration,
  gameplay: IntroDuration + ArchitectureDuration + FrameworkDuration,
  outro:
    IntroDuration +
    ArchitectureDuration +
    FrameworkDuration +
    GameplayDuration,
};

export const MainComposition: React.FC = () => {
  return (
    <>
      {/* Scene 01: Intro (0-510帧) */}
      <Sequence
        from={SCENE_STARTS.intro}
        durationInFrames={IntroDuration}
        premountFor={30}
        name="01-Intro"
      >
        <IntroSequence />
      </Sequence>

      {/* Scene 02: Architecture (510-660帧) */}
      <Sequence
        from={SCENE_STARTS.architecture}
        durationInFrames={ArchitectureDuration}
        premountFor={30}
        name="02-Architecture"
      >
        <ArchitectureReveal />
      </Sequence>

      {/* Scene 03: Framework (660-1170帧) */}
      <Sequence
        from={SCENE_STARTS.framework}
        durationInFrames={FrameworkDuration}
        premountFor={30}
        name="03-Framework"
      >
        <FrameworkShowcase />
      </Sequence>

      {/* Scene 04: Gameplay (1170-2730帧) */}
      <Sequence
        from={SCENE_STARTS.gameplay}
        durationInFrames={GameplayDuration}
        premountFor={30}
        name="04-Gameplay"
      >
        <MinecraftShowcase />
      </Sequence>

      {/* Scene 05: Outro (2730-2790帧) */}
      <Sequence
        from={SCENE_STARTS.outro}
        durationInFrames={OutroDuration}
        premountFor={30}
        name="05-Outro"
      >
        <OutroCard />
      </Sequence>
    </>
  );
};

// 导出Composition配置用于注册
export const MainCompositionConfig = {
  id: "MainVideo",
  component: MainComposition,
  ...VIDEO_CONFIG,
};
