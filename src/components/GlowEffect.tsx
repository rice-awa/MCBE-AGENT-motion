import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

interface GlowEffectProps {
  children: React.ReactNode;
  startFrame?: number;
  intensity?: number;
  color?: string;
  style?: React.CSSProperties;
}

export const GlowEffect: React.FC<GlowEffectProps> = ({
  children,
  startFrame = 0,
  intensity = 20,
  color = "#FFFFFF",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const glowSpring = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 15, stiffness: 100 },
    durationInFrames: fps,
  });

  const glowOpacity = interpolate(glowSpring, [0, 1], [0, 0.8]);
  const glowSize = interpolate(glowSpring, [0, 1], [0, intensity]);

  return (
    <div
      style={{
        position: "relative",
        ...style,
      }}
    >
      {/* 发光层 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: `blur(${glowSize}px)`,
          opacity: glowOpacity,
          backgroundColor: color,
          borderRadius: "inherit",
          transform: "scale(1.1)",
        }}
      />
      {/* 内容层 */}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
};
