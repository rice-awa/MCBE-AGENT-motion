import { useVideoConfig, interpolate, useCurrentFrame, random } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useRef, useMemo } from "react";
import * as THREE from "three";

const terminalContent = [
  "🔍 Analyzing codebase...",
  "✓ Found 12 files",
  "✓ Identified 3 potential issues",
  "",
  "📋 Task Summary:",
  "- Fix authentication bug",
  "- Optimize database queries",
  "- Add unit tests",
  "",
  "✨ Ready to start",
];

const TerminalModel = () => {
  const groupRef = useRef<THREE.Group>(null);

  const currentFrame = useCurrentFrame();

  const introEnd = 30;
  const outroStart = 90;

  const rotationY = interpolate(
    currentFrame,
    [introEnd, outroStart],
    [0, Math.PI * 2]
  );

  // Terminal body material
  const bodyMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1e1e1e",
        metalness: 0.3,
        roughness: 0.7,
      }),
    []
  );

  // Screen material with glow
  const screenMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#0d1117",
      }),
    []
  );

  return (
    <group ref={groupRef} rotation={[0, rotationY, 0]}>
      {/* Terminal body */}
      <mesh position={[0, 0, 0]} material={bodyMaterial}>
        <boxGeometry args={[6, 4, 0.5]} />
      </mesh>

      {/* Screen */}
      <mesh position={[0, 0.2, 0.26]} material={screenMaterial}>
        <planeGeometry args={[5.5, 3.2]} />
      </mesh>

      {/* Screen border top */}
      <mesh position={[0, 2, 0.26]} material={bodyMaterial}>
        <boxGeometry args={[5.6, 0.3, 0.05]} />
      </mesh>

      {/* Terminal base */}
      <mesh position={[0, -2.2, 0]} material={bodyMaterial}>
        <boxGeometry args={[6.2, 0.4, 0.6]} />
      </mesh>

      {/* Terminal stand neck */}
      <mesh position={[0, -2.6, 0]} material={bodyMaterial}>
        <boxGeometry args={[1.5, 0.6, 0.4]} />
      </mesh>

      {/* Terminal stand base */}
      <mesh position={[0, -3, 0]} material={bodyMaterial}>
        <boxGeometry args={[3, 0.2, 0.8]} />
      </mesh>
    </group>
  );
};

const Particles = () => {
  const currentFrame = useCurrentFrame();

  const particleCount = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (random(`particle-x-${i}`) - 0.5) * 30;
      pos[i * 3 + 1] = (random(`particle-y-${i}`) - 0.5) * 30;
      pos[i * 3 + 2] = (random(`particle-z-${i}`) - 0.5) * 30 - 10;
    }
    return pos;
  }, []);

  const rotationY = currentFrame * 0.002;

  return (
    <points rotation={[0, rotationY, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.1} color="#4a9eff" transparent opacity={0.6} />
    </points>
  );
};

const TerminalScreen = () => {
  const currentFrame = useCurrentFrame();
  const introEnd = 30;

  const visibleLines = Math.min(
    Math.floor(((currentFrame - introEnd) / 10) * terminalContent.length) + 1,
    terminalContent.length
  );

  return (
    <group position={[0, 0.2, 0.27]}>
      {terminalContent.slice(0, visibleLines).map((line, index) => {
        const yPos = 1.2 - index * 0.35;
        const showDelay = introEnd + index * 10;
        const opacity = currentFrame > showDelay ? 1 : 0;

        return (
          <TextLine
            key={index}
            text={line}
            position={[0, yPos, 0]}
            opacity={opacity}
          />
        );
      })}
    </group>
  );
};

const TextLine = ({ text, position, opacity }: { text: string; position: [number, number, number]; opacity: number }) => {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d")!;
    canvas.width = 1024;
    canvas.height = 64;

    context.fillStyle = "#0d1117";
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.font = "bold 32px monospace";
    context.fillStyle = "#58a6ff";
    context.textAlign = "left";
    context.textBaseline = "middle";
    context.fillText(text, 20, canvas.height / 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text]);

  if (opacity <= 0) return null;

  return (
    <mesh position={position}>
      <planeGeometry args={[5, 0.3]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

export const MyComposition = () => {
  const { width, height } = useVideoConfig();
  const currentFrame = useCurrentFrame();

  const introEnd = 30;
  const outroStart = 90;
  const totalFrames = 120;

  // Camera animation
  const cameraZ = interpolate(
    currentFrame,
    [0, introEnd, outroStart, totalFrames],
    [15, 8, 8, 15]
  );

  const cameraY = interpolate(
    currentFrame,
    [0, introEnd, outroStart, totalFrames],
    [4, 0, 0, 3]
  );

  return (
    <div
      style={{
        width,
        height,
        background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #0f0f1a 100%)",
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0, cameraY, cameraZ], fov: 50 }}
        style={{
          background: "transparent",
        }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#4a9eff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff6b6b" />

        <group>
          <TerminalModel />
          <TerminalScreen />
        </group>

        <Particles />
      </ThreeCanvas>
    </div>
  );
};
