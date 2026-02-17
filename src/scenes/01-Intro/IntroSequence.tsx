import { useVideoConfig, useCurrentFrame, spring, interpolate } from "remotion";
import { GridBackground } from "../../components/GridBackground";
import { AnimatedTitle } from "../../components/AnimatedTitle";
import { TypewriterText } from "../../components/TypewriterText";
import { GlowEffect } from "../../components/GlowEffect";

// 字体设置 - 等宽字体
const FONT_FAMILY = "'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Consolas, monospace";

// 场景时长: 510帧 (17秒)
const SCENE_DURATION = 510;

export const IntroSequence: React.FC = () => {
  const { width, height, fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // 01: 方块构建动画 (0-60帧) - 缩短方块时间
  const blockStart = 0;
  const blocks = [
    { x: 0.35, y: 0.25, delay: 0 },
    { x: 0.45, y: 0.25, delay: 3 },
    { x: 0.55, y: 0.25, delay: 6 },
    { x: 0.65, y: 0.25, delay: 9 },
    { x: 0.4, y: 0.42, delay: 12 },
    { x: 0.5, y: 0.42, delay: 15 },
    { x: 0.6, y: 0.42, delay: 18 },
  ];

  // 02: 标题出现 (60-150帧) - 提前标题出现时间
  const titleStart = 60;

  // 03: 副标题 (150-240帧) - 提前副标题时间
  const subtitleStart = 150;

  // 04: 架构预告 (240-510帧) - 调整架构预告时间
  const archStart = 240;

  // 架构线条动画
  const lines = [
    { x1: 0.15, y1: 0.7, x2: 0.35, y2: 0.7, delay: 0 },
    { x1: 0.35, y1: 0.7, x2: 0.55, y2: 0.55, delay: 10 },
    { x1: 0.35, y1: 0.7, x2: 0.55, y2: 0.85, delay: 15 },
    { x1: 0.55, y1: 0.55, x2: 0.85, y2: 0.55, delay: 25 },
    { x1: 0.55, y1: 0.85, x2: 0.85, y2: 0.85, delay: 30 },
  ];

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: "#000000",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <GridBackground opacity={0.03} gridSize={60} />

      {/* 方块构建动画 - 构建MCBE字母 */}
      {blocks.map((block, index) => {
        const blockSpring = spring({
          frame: frame - blockStart - block.delay,
          fps,
          config: { damping: 12, stiffness: 100 },
        });

        const scale = interpolate(blockSpring, [0, 1], [0, 1]);
        const opacity = interpolate(blockSpring, [0, 0.5, 1], [0, 0.8, 1]);
        const y = interpolate(blockSpring, [0, 1], [-80, 0]);

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: `${block.x * 100}%`,
              top: `${block.y * 100}%`,
              width: 120,
              height: 120,
              backgroundColor: "#FFFFFF",
              transform: `translate(-50%, -50%) translateY(${y}px) scale(${scale})`,
              opacity,
              border: "2px solid #333333",
              boxShadow: "0 0 40px rgba(255, 255, 255, 0.1)",
            }}
          />
        );
      })}

      {/* 主标题 */}
      {frame >= titleStart && (
        <div
          style={{
            position: "absolute",
            top: "58%",
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
          }}
        >
          <GlowEffect startFrame={titleStart} intensity={40}>
            <AnimatedTitle
              text="MCBE GPT Agent"
              startFrame={titleStart}
              delayPerChar={3}
              style={{
                fontSize: "96px",
                color: "#FFFFFF",
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                background: "linear-gradient(180deg, #FFFFFF 0%, #888888 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            />
          </GlowEffect>
        </div>
      )}

      {/* 副标题 */}
      {frame >= subtitleStart && (
        <div
          style={{
            position: "absolute",
            top: "72%",
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
          }}
        >
          <TypewriterText
            text="AI-Powered Minecraft Server"
            startFrame={subtitleStart}
            charsPerSecond={15}
            style={{
              fontSize: "32px",
              color: "#888888",
              fontFamily: FONT_FAMILY,
              fontWeight: 400,
              letterSpacing: "0.08em",
            }}
          />
        </div>
      )}

      {/* 架构预告 - 抽象线条网络 */}
      {frame >= archStart && (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          {lines.map((line, index) => {
            const lineSpring = spring({
              frame: frame - archStart - line.delay,
              fps,
              config: { damping: 15, stiffness: 80 },
            });

            const drawProgress = interpolate(lineSpring, [0, 1], [0, 1]);
            const x1 = line.x1 * width;
            const y1 = line.y1 * height;
            const x2 = line.x1 * width + (line.x2 - line.x1) * width * drawProgress;
            const y2 = line.y1 * height + (line.y2 - line.y1) * height * drawProgress;

            return (
              <line
                key={index}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#444444"
                strokeWidth="2"
              />
            );
          })}
        </svg>
      )}

      {/* 架构预告文字 */}
      {frame >= archStart + 60 && (
        <div
          style={{
            position: "absolute",
            bottom: "8%",
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
          }}
        >
          <TypewriterText
            text="Modern Async Architecture"
            startFrame={archStart + 60}
            charsPerSecond={18}
            style={{
              fontSize: "24px",
              color: "#555555",
              fontFamily: FONT_FAMILY,
              letterSpacing: "0.1em",
            }}
          />
        </div>
      )}
    </div>
  );
};

export { SCENE_DURATION as IntroDuration };