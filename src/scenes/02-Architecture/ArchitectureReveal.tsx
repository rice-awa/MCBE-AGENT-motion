import { useVideoConfig, useCurrentFrame, spring, interpolate } from "remotion";
import { GridBackground } from "../../components/GridBackground";
import { AnimatedTitle } from "../../components/AnimatedTitle";

// 字体设置 - 等宽字体
const FONT_FAMILY = "'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Consolas, monospace";

// 场景时长: 150帧 (5秒)
const SCENE_DURATION = 150;

// 架构节点定义
interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  delay: number;
}

// 连接定义
interface Connection {
  from: string;
  to: string;
  delay: number;
  label?: string;
}

const nodes: Node[] = [
  { id: "mc", label: "Minecraft\nClient", x: 0.12, y: 0.5, delay: 0 },
  { id: "ws", label: "WebSocket\nHandler", x: 0.35, y: 0.5, delay: 5 },
  { id: "queue", label: "Message\nBroker", x: 0.58, y: 0.5, delay: 10 },
  { id: "worker1", label: "Agent\nWorker 1", x: 0.85, y: 0.28, delay: 20 },
  { id: "worker2", label: "Agent\nWorker 2", x: 0.85, y: 0.72, delay: 25 },
];

const connections: Connection[] = [
  { from: "mc", to: "ws", delay: 30, label: "WebSocket" },
  { from: "ws", to: "queue", delay: 40, label: "async.Queue" },
  { from: "queue", to: "worker1", delay: 50 },
  { from: "queue", to: "worker2", delay: 55 },
];

export const ArchitectureReveal: React.FC = () => {
  const { width, height, fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // 关键词闪现
  const keywords = [
    { text: "Async", start: 90, x: 0.2, y: 0.88 },
    { text: "Non-blocking", start: 100, x: 0.5, y: 0.88 },
    { text: "Scalable", start: 110, x: 0.8, y: 0.88 },
  ];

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
      <GridBackground opacity={0.03} gridSize={50} />

      {/* 标题 */}
      <div style={{ marginBottom: 80 }}>
        <AnimatedTitle
          text="Architecture"
          startFrame={0}
          style={{
            fontSize: "64px",
            color: "#FFFFFF",
            background: "linear-gradient(180deg, #FFFFFF 0%, #666666 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        />
      </div>

      {/* 架构图容器 */}
      <div
        style={{
          position: "relative",
          width: width * 0.92,
          height: height * 0.55,
        }}
      >
        {/* 连接线 */}
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          {connections.map((conn, index) => {
            const fromNode = nodes.find((n) => n.id === conn.from);
            const toNode = nodes.find((n) => n.id === conn.to);
            if (!fromNode || !toNode) return null;

            const lineSpring = spring({
              frame: frame - conn.delay,
              fps,
              config: { damping: 15, stiffness: 80 },
            });

            const drawProgress = interpolate(lineSpring, [0, 1], [0, 1]);

            const x1 = fromNode.x * width * 0.92;
            const y1 = fromNode.y * height * 0.55;
            const x2 = x1 + (toNode.x * width * 0.92 - x1) * drawProgress;
            const y2 = y1 + (toNode.y * height * 0.55 - y1) * drawProgress;

            return (
              <g key={index}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#444444"
                  strokeWidth="3"
                />
                {/* 流光效果 */}
                {drawProgress > 0.5 && (
                  <circle
                    cx={x2}
                    cy={y2}
                    r={6}
                    fill="#F5A623"
                    opacity={interpolate(
                      lineSpring,
                      [0.5, 1],
                      [1, 0]
                    )}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* 节点 */}
        {nodes.map((node) => {
          const nodeSpring = spring({
            frame: frame - node.delay,
            fps,
            config: { damping: 12, stiffness: 100 },
          });

          const scale = interpolate(nodeSpring, [0, 1], [0.5, 1]);
          const opacity = interpolate(nodeSpring, [0, 1], [0, 1]);
          const y = interpolate(nodeSpring, [0, 1], [30, 0]);

          return (
            <div
              key={node.id}
              style={{
                position: "absolute",
                left: node.x * width * 0.92,
                top: node.y * height * 0.55 + y,
                transform: `translate(-50%, -50%) scale(${scale})`,
                opacity,
                width: 180,
                height: 100,
                backgroundColor: "#0A0A0A",
                border: "2px solid #333333",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "16px",
                boxShadow: "0 0 40px rgba(255, 255, 255, 0.05)",
              }}
            >
              <span
                style={{
                  color: "#FFFFFF",
                  fontSize: "16px",
                  fontFamily: FONT_FAMILY,
                  textAlign: "center",
                  whiteSpace: "pre-line",
                  lineHeight: 1.5,
                }}
              >
                {node.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* 关键词闪现 */}
      {keywords.map((kw, index) => {
        const kwSpring = spring({
          frame: frame - kw.start,
          fps,
          config: { damping: 10, stiffness: 150 },
        });

        const scale = interpolate(kwSpring, [0, 1], [0.8, 1]);
        const opacity = interpolate(kwSpring, [0, 0.5, 1], [0, 1, 0.7]);

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: kw.x * width,
              top: kw.y * height,
              transform: `translate(-50%, -50%) scale(${scale})`,
              opacity,
              color: "#FFFFFF",
              fontSize: "26px",
              fontFamily: FONT_FAMILY,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textShadow: "0 0 30px rgba(245, 166, 35, 0.5)",
            }}
          >
            {kw.text}
          </div>
        );
      })}
    </div>
  );
};

export { SCENE_DURATION as ArchitectureDuration };
