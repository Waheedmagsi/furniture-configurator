"use client";

interface ClothesHangerBarMeshProps {
  width: number;
  depth: number;
  y: number;
  color: string;
  isChromed?: boolean;
  onClick?: () => void;
  highlight?: boolean;
}

export default function ClothesHangerBarMesh({
  width,
  depth,
  y,
  color,
  isChromed,
  onClick,
  highlight,
}: ClothesHangerBarMeshProps) {
  const actualColor = highlight ? "#88ccff" : color;
  const radius = 0.7;
  const bracketDepth = Math.max(2, depth - 8);

  return (
    <group
      position={[width / 2, y - 2, 0]}
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      {/* End brackets */}
      <mesh position={[-(width - 4) / 2, 0, 0]} castShadow>
        <boxGeometry args={[1.5, 4, bracketDepth]} />
        <meshStandardMaterial color={actualColor} roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[(width - 4) / 2, 0, 0]} castShadow>
        <boxGeometry args={[1.5, 4, bracketDepth]} />
        <meshStandardMaterial color={actualColor} roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Bar */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[radius, radius, width - 4, 16]} />
        <meshStandardMaterial
          color={actualColor}
          roughness={isChromed ? 0.15 : 0.4}
          metalness={isChromed ? 0.95 : 0.3}
        />
      </mesh>
    </group>
  );
}
