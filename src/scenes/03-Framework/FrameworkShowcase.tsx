import { useVideoConfig, useCurrentFrame, spring, interpolate } from "remotion";
import { GridBackground } from "../../components/GridBackground";
import { CodeBlock } from "../../components/CodeBlock";
import { AnimatedTitle } from "../../components/AnimatedTitle";
import { TypewriterText } from "../../components/TypewriterText";

// 字体设置 - 等宽字体
const FONT_FAMILY = "'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Consolas, monospace";

// 场景时长: 510帧 (17秒)
const SCENE_DURATION = 510;

// LLM提供商
const providers = [
  { name: "DeepSeek", symbol: "◆", delay: 0 },
  { name: "OpenAI", symbol: "●", delay: 10 },
  { name: "Anthropic", symbol: "■", delay: 20 },
  { name: "Ollama", symbol: "▲", delay: 30 },
];

// 代码示例
const codeExample = `@chat_agent.tool
async def run_minecraft_command(
    ctx: RunContext,
    command: str
) -> str:
    """Agent can execute MC commands"""
    await ctx.deps.run_command(command)
    return f"Executed: /{command}"`;

// 配置文件示例
const configExample = `# LLM Providers
DEEPSEEK_API_KEY=sk-xxx
OPENAI_API_KEY=sk-xxx
ANTHROPIC_API_KEY=sk-xxx

# Default Provider
DEFAULT_PROVIDER=deepseek

# Worker Config
LLM_WORKER_COUNT=2`;

export const FrameworkShowcase: React.FC = () => {
  const { width, height, fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // 分段
  const pydanticStart = 0;
  const providersStart = 150; // 5秒后
  const configStart = 330; // 11秒后

  // PydanticAI Logo动画
  const logoSpring = spring({
    frame: frame - pydanticStart,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const logoScale = interpolate(logoSpring, [0, 1], [0.5, 1]);
  const logoOpacity = interpolate(logoSpring, [0, 1], [0, 1]);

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
      <GridBackground opacity={0.03} gridSize={50} />

      {/* === PydanticAI 部分 === */}
      {frame < providersStart && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Logo */}
          <div
            style={{
              transform: `scale(${logoScale})`,
              opacity: logoOpacity,
              marginBottom: 50,
            }}
          >
            <div
              style={{
                width: 160,
                height: 160,
                backgroundColor: "#FFFFFF",
                borderRadius: "28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "72px",
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                color: "#000000",
                boxShadow: "0 0 80px rgba(255, 255, 255, 0.2)",
              }}
            >
              P
            </div>
          </div>

          {/* 标题 */}
          <div style={{ marginBottom: 30 }}>
            <AnimatedTitle
              text="PydanticAI"
              startFrame={pydanticStart + 30}
              style={{
                fontSize: "56px",
                color: "#FFFFFF",
              }}
            />
          </div>

          {/* 副标题 */}
          <div style={{ marginBottom: 60 }}>
            <TypewriterText
              text="Type-Safe AI Agent Framework"
              startFrame={pydanticStart + 60}
              charsPerSecond={14}
              style={{
                fontSize: "24px",
                color: "#888888",
              }}
            />
          </div>

          {/* 代码示例 */}
          <div style={{ width: width * 0.65 }}>
            <CodeBlock
              code={codeExample}
              startFrame={pydanticStart + 90}
              linesPerSecond={2}
            />
          </div>
        </div>
      )}

      {/* === 多LLM提供商部分 === */}
      {frame >= providersStart && frame < configStart && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* 标题 */}
          <div style={{ marginBottom: 70 }}>
            <AnimatedTitle
              text="Multi-Provider"
              startFrame={providersStart}
              style={{
                fontSize: "56px",
                color: "#FFFFFF",
              }}
            />
          </div>

          {/* 提供商网格 */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 260px)",
              gap: 50,
            }}
          >
            {providers.map((provider, index) => {
              const providerSpring = spring({
                frame: frame - providersStart - provider.delay,
                fps,
                config: { damping: 12, stiffness: 100 },
              });

              const scale = interpolate(providerSpring, [0, 1], [0.5, 1]);
              const opacity = interpolate(providerSpring, [0, 1], [0, 1]);
              const y = interpolate(providerSpring, [0, 1], [40, 0]);

              return (
                <div
                  key={index}
                  style={{
                    width: 260,
                    height: 180,
                    backgroundColor: "#0A0A0A",
                    border: "2px solid #333333",
                    borderRadius: "16px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `translateY(${y}px) scale(${scale})`,
                    opacity,
                  }}
                >
                  <div
                    style={{
                      fontSize: "48px",
                      color: "#FFFFFF",
                      marginBottom: 16,
                      fontFamily: FONT_FAMILY,
                    }}
                  >
                    {provider.symbol}
                  </div>
                  <div
                    style={{
                      fontSize: "22px",
                      color: "#888888",
                      fontFamily: FONT_FAMILY,
                      fontWeight: 500,
                    }}
                  >
                    {provider.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* === 配置演示部分 === */}
      {frame >= configStart && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* 标题 */}
          <div style={{ marginBottom: 50 }}>
            <AnimatedTitle
              text="Easy Configuration"
              startFrame={configStart}
              style={{
                fontSize: "48px",
                color: "#FFFFFF",
              }}
            />
          </div>

          {/* 配置文件 */}
          <div style={{ width: width * 0.55 }}>
            <CodeBlock
              code={configExample}
              startFrame={configStart + 30}
              linesPerSecond={3}
            />
          </div>

          {/* 提示文字 */}
          <div style={{ marginTop: 50 }}>
            <TypewriterText
              text="One-click provider switching"
              startFrame={configStart + 120}
              charsPerSecond={14}
              style={{
                fontSize: "22px",
                color: "#F5A623",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export { SCENE_DURATION as FrameworkDuration };