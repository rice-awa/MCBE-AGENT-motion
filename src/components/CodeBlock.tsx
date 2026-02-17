import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

// 字体设置 - 等宽字体
const FONT_FAMILY = "'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Consolas, monospace";

interface CodeBlockProps {
  code: string;
  startFrame: number;
  className?: string;
  style?: React.CSSProperties;
  linesPerSecond?: number;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  startFrame,
  className,
  style,
  linesPerSecond = 3,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lines = code.split("\n");
  const lineInterval = fps / linesPerSecond;

  return (
    <div
      className={className}
      style={{
        fontFamily: FONT_FAMILY,
        fontSize: "16px",
        lineHeight: 1.7,
        backgroundColor: "#0A0A0A",
        border: "1px solid #333333",
        borderRadius: "12px",
        padding: "28px",
        overflow: "hidden",
        ...style,
      }}
    >
      {lines.map((line, index) => {
        const lineStart = startFrame + index * lineInterval;
        const lineSpring = spring({
          frame: frame - lineStart,
          fps,
          config: { damping: 20, stiffness: 150 },
        });

        const opacity = interpolate(lineSpring, [0, 1], [0, 1]);
        const x = interpolate(lineSpring, [0, 1], [-30, 0]);

        return (
          <div
            key={index}
            style={{
              opacity,
              transform: `translateX(${x}px)`,
              color: "#888888",
              whiteSpace: "pre",
              marginBottom: "4px",
            }}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};
