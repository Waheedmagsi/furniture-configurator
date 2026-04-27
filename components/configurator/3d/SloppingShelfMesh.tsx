"use client";

interface SloppingShelfMeshProps {
  width: number;
  depth: number;
  y: number;
  color: string;
  onClick?: () => void;
  highlight?: boolean;
}

export default function SloppingShelfMesh({
  width,
  depth,
  y,
  color,
  onClick,
  highlight,
}: SloppingShelfMeshProps) {
  const tilt = -0.18; // ~10deg toward viewer
  const actualColor = highlight ? "#88ccff" : color;

  return (
    <group
      position={[width / 2, y + 5, 0]}
      rotation={[tilt, 0, 0]}
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width - 1, 1.5, depth - 3]} />
        <meshStandardMaterial color={actualColor} roughness={0.5} metalness={0.05} />
      </mesh>
      {/* Front lip to keep items from sliding off */}
      <mesh position={[0, 1.5, depth / 2 - 2]} castShadow>
        <boxGeometry args={[width - 1, 2.5, 0.6]} />
        <meshStandardMaterial color={actualColor} roughness={0.5} metalness={0.05} />
      </mesh>
    </group>
  );
}
