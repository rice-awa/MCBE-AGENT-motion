import { useVideoConfig, useCurrentFrame, spring, interpolate } from "remotion";
import { GridBackground } from "../../components/GridBackground";
import { AnimatedTitle } from "../../components/AnimatedTitle";
import { TypewriterText } from "../../components/TypewriterText";
import { GlowEffect } from "../../components/GlowEffect";

// 字体设置 - 等宽字体
const FONT_FAMILY = "'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Consolas, monospace";

// 场景时长: 60帧 (2秒)
const SCENE_DURATION = 60;

// 粒子定义
const particles = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  x: Math.random(),
  y: Math.random(),
  size: 3 + Math.random() * 5,
  speed: 0.5 + Math.random() * 1,
  delay: Math.random() * 30,
}));

export const OutroCard: React.FC = () => {
  const { width, height, fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // Logo入场
  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const logoScale = interpolate(logoSpring, [0, 1], [0.5, 1]);
  const logoOpacity = interpolate(logoSpring, [0, 1], [0, 1]);

  // GitHub链接
  const linkStart = 30;

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: "#000000",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <GridBackground opacity={0.02} gridSize={60} />

      {/* 粒子效果 */}
      {particles.map((particle) => {
        const particleSpring = spring({
          frame: frame - particle.delay,
          fps,
          config: { damping: 10, stiffness: 50 },
        });

        const y = interpolate(
          particleSpring,
          [0, 1],
          [height * particle.y, height * particle.y - 120 * particle.speed]
        );
        const opacity = interpolate(
          particleSpring,
          [0, 0.5, 1],
          [0, 0.8, 0]
        );

        return (
          <div
            key={particle.id}
            style={{
              position: "absolute",
              left: particle.x * width,
              top: y,
              width: particle.size,
              height: particle.size,
              backgroundColor: "#FFFFFF",
              opacity,
              transform: "translate(-50%, -50%)",
            }}
          />
        );
      })}

      {/* 主卡片容器 */}
      <div
        style={{
          padding: "80px 100px",
          backgroundColor: "#0A0A0A",
          border: "2px solid #333333",
          borderRadius: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxShadow: "0 0 100px rgba(0, 0, 0, 0.5)",
        }}
      >
        {/* Logo */}
        <GlowEffect startFrame={0} intensity={50}>
          <div
            style={{
              width: 140,
              height: 140,
              backgroundColor: "#FFFFFF",
              borderRadius: "28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "64px",
              fontWeight: 700,
              fontFamily: FONT_FAMILY,
              color: "#000000",
              transform: `scale(${logoScale})`,
              opacity: logoOpacity,
              marginBottom: 40,
            }}
          >
            M
          </div>
        </GlowEffect>

        {/* 项目名称 */}
        <div style={{ marginBottom: 24 }}>
          <AnimatedTitle
            text="MCBE GPT Agent"
            startFrame={10}
            style={{
              fontSize: "48px",
              color: "#FFFFFF",
            }}
          />
        </div>

        {/* 版本号 */}
        <div
          style={{
            fontSize: "18px",
            color: "#666666",
            fontFamily: FONT_FAMILY,
            marginBottom: 50,
            letterSpacing: "0.1em",
          }}
        >
          v2.0
        </div>

        {/* GitHub链接 */}
        <div
          style={{
            padding: "16px 32px",
            backgroundColor: "#111111",
            border: "1px solid #333333",
            borderRadius: "10px",
          }}
        >
          <TypewriterText
            text="github.com/rice-awa/MCBE-AI-Agent"
            startFrame={linkStart}
            charsPerSecond={18}
            style={{
              fontSize: "18px",
              color: "#F5A623",
            }}
          />
        </div>

        {/* CTA文字 */}
        {frame >= linkStart + 30 && (
          <div
            style={{
              marginTop: 30,
              fontSize: "14px",
              color: "#888888",
              fontFamily: FONT_FAMILY,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            <TypewriterText
              text="Star us on GitHub"
              startFrame={linkStart + 30}
              charsPerSecond={12}
              showCursor={false}
              style={{
                fontSize: "14px",
                color: "#888888",
              }}
            />
          </div>
        )}
      </div>

      {/* 标签 */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          display: "flex",
          gap: 20,
        }}
      >
        {["#Minecraft", "#AI", "#PydanticAI", "#LLM"].map((tag, index) => {
          const tagSpring = spring({
            frame: frame - 40 - index * 5,
            fps,
            config: { damping: 10, stiffness: 100 },
          });

          const opacity = interpolate(tagSpring, [0, 1], [0, 1]);
          const y = interpolate(tagSpring, [0, 1], [25, 0]);

          return (
            <div
              key={index}
              style={{
                padding: "8px 16px",
                backgroundColor: "#111111",
                border: "1px solid #222222",
                borderRadius: "6px",
                fontSize: "14px",
                color: "#555555",
                fontFamily: FONT_FAMILY,
                opacity,
                transform: `translateY(${y}px)`,
              }}
            >
              {tag}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { SCENE_DURATION as OutroDuration };