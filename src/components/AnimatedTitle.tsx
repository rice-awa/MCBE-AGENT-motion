import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

// 字体设置 - 等宽字体
const FONT_FAMILY = "'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Consolas, monospace";

interface AnimatedTitleProps {
  text: string;
  startFrame: number;
  className?: string;
  style?: React.CSSProperties;
  delayPerChar?: number;
}

export const AnimatedTitle: React.FC<AnimatedTitleProps> = ({
  text,
  startFrame,
  className,
  style,
  delayPerChar = 2,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0.02em",
        fontFamily: FONT_FAMILY,
        ...style,
      }}
    >
      {text.split("").map((char, index) => {
        const charStart = startFrame + index * delayPerChar;
        const charSpring = spring({
          frame: frame - charStart,
          fps,
          config: { damping: 12, stiffness: 200 },
        });

        const y = interpolate(charSpring, [0, 1], [40, 0]);
        const opacity = interpolate(charSpring, [0, 0.5, 1], [0, 1, 1]);
        const scale = interpolate(charSpring, [0, 1], [0.8, 1]);

        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              transform: `translateY(${y}px) scale(${scale})`,
              opacity,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </div>
  );
};