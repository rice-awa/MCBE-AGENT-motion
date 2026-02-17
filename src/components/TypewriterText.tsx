import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

// 字体设置 - 等宽字体
const FONT_FAMILY = "'Fira Code', 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Consolas, monospace";

interface TypewriterTextProps {
  text: string;
  startFrame: number;
  charsPerSecond?: number;
  className?: string;
  style?: React.CSSProperties;
  showCursor?: boolean;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  startFrame,
  charsPerSecond = 15,
  className,
  style,
  showCursor = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const charInterval = fps / charsPerSecond;
  const charsToShow = Math.max(
    0,
    Math.min(text.length, Math.floor((frame - startFrame) / charInterval))
  );

  const visibleText = text.slice(0, charsToShow);
  const isTyping = frame >= startFrame && charsToShow < text.length;
  const isDone = charsToShow >= text.length;

  // 光标闪烁动画 - 使用spring实现更平滑的效果
  const cursorSpring = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 10, stiffness: 100 },
  });

  const cursorOpacity = isTyping
    ? 1
    : isDone
    ? interpolate(cursorSpring, [0, 1], [1, 0.3])
    : 0;

  return (
    <span className={className} style={{ fontFamily: FONT_FAMILY, ...style }}>
      {visibleText}
      {showCursor && (
        <span
          style={{
            display: "inline-block",
            width: "4px",
            height: "1.1em",
            backgroundColor: "#F5A623", // 琥珀色光标
            marginLeft: "3px",
            opacity: cursorOpacity,
            verticalAlign: "text-bottom",
          }}
        />
      )}
    </span>
  );
};