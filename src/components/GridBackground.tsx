import React from "react";

interface GridBackgroundProps {
  opacity?: number;
  gridSize?: number;
  lineColor?: string;
}

export const GridBackground: React.FC<GridBackgroundProps> = ({
  opacity = 0.05,
  gridSize = 40,
  lineColor = "#333333",
}) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          linear-gradient(to right, ${lineColor} 1px, transparent 1px),
          linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)
        `,
        backgroundSize: `${gridSize}px ${gridSize}px`,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};
