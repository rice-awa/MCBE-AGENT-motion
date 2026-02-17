import { useVideoConfig, useCurrentFrame, spring, interpolate } from "remotion";
import { GridBackground } from "../../components/GridBackground";
import { AnimatedTitle } from "../../components/AnimatedTitle";
import { TypewriterText } from "../../components/TypewriterText";

// 字体设置 - 等宽字体
const FONT_FAMILY = "'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Consolas, monospace";

// 场景时长: 1560帧 (52秒)
const SCENE_DURATION = 1560;

// 游戏聊天消息
const chatMessages = [
  { sender: "Player", text: "AGENT: Build me a house", color: "#FFFFFF" },
  { sender: "Agent", text: "I'll help you build a house! Let me start by checking the area...", color: "#F5A623" },
  { sender: "System", text: "[Tool] get_blocks at (100, 64, 200)", color: "#888888" },
  { sender: "Agent", text: "Area is clear. Starting construction...", color: "#F5A623" },
  { sender: "System", text: "[Tool] place_block oak_plank at (100, 65, 200)", color: "#888888" },
  { sender: "System", text: "[Tool] place_block oak_plank at (101, 65, 200)", color: "#888888" },
  { sender: "System", text: "[Tool] place_block oak_plank at (102, 65, 200)", color: "#888888" },
  { sender: "Agent", text: "House foundation complete! Adding walls...", color: "#F5A623" },
];

// 工具调用流程
const toolCalls = [
  { icon: "🤔", text: "Agent thinking...", delay: 0 },
  { icon: "🔧", text: "get_blocks", delay: 30 },
  { icon: "📍", text: "Position: (100, 64, 200)", delay: 45 },
  { icon: "🔧", text: "place_block", delay: 90 },
  { icon: "✅", text: "Placed: oak_plank", delay: 105 },
];

// 功能图标
const features = [
  { icon: "◆", label: "WebSocket", delay: 0 },
  { icon: "●", label: "Streaming", delay: 5 },
  { icon: "■", label: "Tools", delay: 10 },
  { icon: "▲", label: "Termux", delay: 15 },
  { icon: "◈", label: "Async", delay: 20 },
  { icon: "◇", label: "Multi-LLM", delay: 25 },
  { icon: "○", label: "Pydantic", delay: 30 },
  { icon: "□", label: "MC Commands", delay: 35 },
];

export const MinecraftShowcase: React.FC = () => {
  const { width, height, fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // 分段
  const gameplayStart = 0;
  const toolsStart = 330;
  const streamingStart = 630;
  const termuxStart = 1080;
  const summaryStart = 1380;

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

      {/* === 游戏交互演示 === */}
      {frame < toolsStart && (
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
              text="Minecraft Integration"
              startFrame={gameplayStart}
              style={{ fontSize: "56px", color: "#FFFFFF" }}
            />
          </div>

          {/* 游戏界面模拟 */}
          <div
            style={{
              width: width * 0.75,
              height: height * 0.65,
              background: "linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)",
              borderRadius: "12px",
              border: "2px solid #333333",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* 模拟游戏画面 */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `
                  linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #0f0f1a 100%)
                `,
                opacity: 0.5,
              }}
            />

            {/* 准星 */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 20,
                height: 20,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 9,
                  left: 0,
                  width: 20,
                  height: 2,
                  backgroundColor: "rgba(255, 255, 255, 0.8)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 9,
                  width: 2,
                  height: 20,
                  backgroundColor: "rgba(255, 255, 255, 0.8)",
                }}
              />
            </div>

            {/* 聊天框 */}
            <div
              style={{
                position: "absolute",
                bottom: 30,
                left: "50%",
                transform: "translateX(-50%)",
                width: "85%",
                maxHeight: "55%",
                backgroundColor: "rgba(0, 0, 0, 0.75)",
                borderRadius: "8px",
                padding: "20px 24px",
                border: "1px solid #333333",
              }}
            >
              {chatMessages.map((msg, index) => {
                const msgStart = gameplayStart + 30 + index * 40;
                const msgSpring = spring({
                  frame: frame - msgStart,
                  fps,
                  config: { damping: 15, stiffness: 120 },
                });

                const opacity = interpolate(msgSpring, [0, 1], [0, 1]);
                const y = interpolate(msgSpring, [0, 1], [15, 0]);

                return (
                  <div
                    key={index}
                    style={{
                      opacity,
                      transform: `translateY(${y}px)`,
                      marginBottom: 12,
                      fontFamily: FONT_FAMILY,
                      fontSize: "18px",
                      textShadow: "1px 1px 0 #000000",
                    }}
                  >
                    <span style={{ color: msg.color }}>
                      {msg.sender !== "System" && (
                        <span style={{ color: "#AAAAAA" }}>&lt;{msg.sender}&gt; </span>
                      )}
                      {msg.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* === 工具调用展示 === */}
      {frame >= toolsStart && frame < streamingStart && (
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
              text="Tool Calling"
              startFrame={toolsStart}
              style={{ fontSize: "56px", color: "#FFFFFF" }}
            />
          </div>

          {/* 分屏布局 */}
          <div
            style={{
              display: "flex",
              gap: 80,
              alignItems: "flex-start",
            }}
          >
            {/* 左侧: 游戏画面 */}
            <div
              style={{
                width: 520,
                height: 360,
                background: "linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)",
                borderRadius: "12px",
                border: "2px solid #333333",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  color: "#666666",
                  fontSize: "18px",
                  fontFamily: FONT_FAMILY,
                }}
              >
                Minecraft Gameplay
              </div>
            </div>

            {/* 右侧: 工具调用面板 */}
            <div
              style={{
                width: 480,
                backgroundColor: "#0A0A0A",
                border: "2px solid #333333",
                borderRadius: "12px",
                padding: "28px",
              }}
            >
              <div
                style={{
                  fontSize: "18px",
                  color: "#888888",
                  marginBottom: 20,
                  fontFamily: FONT_FAMILY,
                  borderBottom: "1px solid #333333",
                  paddingBottom: 16,
                }}
              >
                Agent Thinking Process
              </div>

              {toolCalls.map((tool, index) => {
                const toolSpring = spring({
                  frame: frame - toolsStart - tool.delay,
                  fps,
                  config: { damping: 12, stiffness: 100 },
                });

                const opacity = interpolate(toolSpring, [0, 1], [0, 1]);
                const x = interpolate(toolSpring, [0, 1], [-30, 0]);

                return (
                  <div
                    key={index}
                    style={{
                      opacity,
                      transform: `translateX(${x}px)`,
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      marginBottom: 20,
                      fontFamily: FONT_FAMILY,
                      fontSize: "18px",
                    }}
                  >
                    <span style={{ fontSize: "22px" }}>{tool.icon}</span>
                    <span style={{ color: "#FFFFFF" }}>{tool.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* === 流式响应演示 === */}
      {frame >= streamingStart && frame < termuxStart && (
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
          <div style={{ marginBottom: 60 }}>
            <AnimatedTitle
              text="Streaming Response"
              startFrame={streamingStart}
              style={{ fontSize: "56px", color: "#FFFFFF" }}
            />
          </div>

          {/* 流式文字展示 */}
          <div
            style={{
              width: width * 0.65,
              backgroundColor: "#0A0A0A",
              border: "2px solid #333333",
              borderRadius: "16px",
              padding: "40px",
            }}
          >
            <TypewriterText
              text="I'll help you build a house! First, let me check the area around your location to make sure we have enough space. Then I'll start placing the foundation blocks..."
              startFrame={streamingStart + 30}
              charsPerSecond={25}
              style={{
                fontSize: "24px",
                color: "#F5A623",
                lineHeight: 1.9,
              }}
            />

            {/* 进度指示器 */}
            <div
              style={{
                marginTop: 30,
                height: 3,
                backgroundColor: "#222222",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: "60%",
                  backgroundColor: "#F5A623",
                  borderRadius: 2,
                }}
              />
            </div>
          </div>

          {/* 特性说明 */}
          <div
            style={{
              marginTop: 50,
              display: "flex",
              gap: 50,
            }}
          >
            {["Real-time", "Non-blocking", "Sentence-based"].map((feature, index) => {
              const featSpring = spring({
                frame: frame - streamingStart - 120 - index * 15,
                fps,
                config: { damping: 12, stiffness: 100 },
              });

              const opacity = interpolate(featSpring, [0, 1], [0, 1]);
              const y = interpolate(featSpring, [0, 1], [25, 0]);

              return (
                <div
                  key={index}
                  style={{
                    opacity,
                    transform: `translateY(${y}px)`,
                    color: "#888888",
                    fontSize: "18px",
                    fontFamily: FONT_FAMILY,
                    padding: "12px 20px",
                    border: "1px solid #333333",
                    borderRadius: "6px",
                  }}
                >
                  {feature}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* === Termux支持演示 === */}
      {frame >= termuxStart && frame < summaryStart && (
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
          <div style={{ marginBottom: 60 }}>
            <AnimatedTitle
              text="Run Anywhere"
              startFrame={termuxStart}
              style={{ fontSize: "56px", color: "#FFFFFF" }}
            />
          </div>

          {/* 手机Mockup */}
          <div
            style={{
              width: 340,
              height: 620,
              backgroundColor: "#111111",
              border: "5px solid #333333",
              borderRadius: "40px",
              padding: "14px",
              position: "relative",
            }}
          >
            {/* 屏幕 */}
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#000000",
                borderRadius: "28px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* 状态栏 */}
              <div
                style={{
                  height: 30,
                  backgroundColor: "#1a1a1a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  color: "#FFFFFF",
                  fontFamily: FONT_FAMILY,
                }}
              >
                Termux
              </div>

              {/* 终端内容 */}
              <div
                style={{
                  flex: 1,
                  padding: 16,
                  fontFamily: FONT_FAMILY,
                  fontSize: "12px",
                  color: "#FFFFFF",
                }}
              >
                <TypewriterText
                  text="$ python cli.py serve
[INFO] Starting server...
[INFO] WebSocket ready on 0.0.0.0:8080
[INFO] Agent workers: 2"
                  startFrame={termuxStart + 30}
                  charsPerSecond={20}
                  style={{
                    fontSize: "12px",
                    lineHeight: 1.8,
                  }}
                />
              </div>
            </div>
          </div>

          {/* 说明文字 */}
          <div style={{ marginTop: 40 }}>
            <TypewriterText
              text="Android • Background • Full Features"
              startFrame={termuxStart + 120}
              charsPerSecond={14}
              style={{
                fontSize: "20px",
                color: "#888888",
                letterSpacing: "0.08em",
              }}
            />
          </div>
        </div>
      )}

      {/* === 功能总结 === */}
      {frame >= summaryStart && (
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
          {/* 中心Logo */}
          <div
            style={{
              width: 140,
              height: 140,
              backgroundColor: "#FFFFFF",
              borderRadius: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "60px",
              fontWeight: 700,
              fontFamily: FONT_FAMILY,
              color: "#000000",
              marginBottom: 80,
              boxShadow: "0 0 80px rgba(255, 255, 255, 0.3)",
            }}
          >
            M
          </div>

          {/* 环绕的功能图标 */}
          <div
            style={{
              position: "relative",
              width: 600,
              height: 600,
            }}
          >
            {features.map((feature, index) => {
              const angle = (index / features.length) * 2 * Math.PI - Math.PI / 2;
              const radius = 220;
              const x = Math.cos(angle) * radius + 300;
              const y = Math.sin(angle) * radius + 300;

              const featSpring = spring({
                frame: frame - summaryStart - feature.delay,
                fps,
                config: { damping: 12, stiffness: 100 },
              });

              const scale = interpolate(featSpring, [0, 1], [0, 1]);
              const opacity = interpolate(featSpring, [0, 1], [0, 1]);

              return (
                <div
                  key={index}
                  style={{
                    position: "absolute",
                    left: x - 60,
                    top: y - 50,
                    width: 120,
                    height: 100,
                    backgroundColor: "#0A0A0A",
                    border: "2px solid #333333",
                    borderRadius: "12px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `scale(${scale})`,
                    opacity,
                  }}
                >
                  <div
                    style={{
                      fontSize: "32px",
                      color: "#FFFFFF",
                      marginBottom: 8,
                    }}
                  >
                    {feature.icon}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#888888",
                      fontFamily: FONT_FAMILY,
                    }}
                  >
                    {feature.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export { SCENE_DURATION as GameplayDuration };