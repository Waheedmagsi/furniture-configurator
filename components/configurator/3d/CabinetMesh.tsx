"use client";

interface CabinetMeshProps {
  width: number;
  depth: number;
  y: number;
  color: string;
  isWood?: boolean;
  onClick?: () => void;
  highlight?: boolean;
}

export default function CabinetMesh({
  width,
  depth,
  y,
  color,
  isWood,
  onClick,
  highlight,
}: CabinetMeshProps) {
  const h = 37.5;
  const actualColor = highlight ? "#88ccff" : color;

  return (
    <group
      position={[width / 2, y + h / 2, 0]}
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      {/* Main box */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width - 2, h, depth - 4]} />
        <meshStandardMaterial
          color={actualColor}
          roughness={isWood ? 0.7 : 0.4}
          metalness={isWood ? 0.0 : 0.1}
        />
      </mesh>
      {/* Front door (slightly offset forward) */}
      <mesh position={[0, 0, (depth - 4) / 2 + 0.3]} castShadow>
        <boxGeometry args={[width - 3, h - 1, 0.6]} />
        <meshStandardMaterial
          color={actualColor}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      {/* Handle bar */}
      <mesh position={[width / 2 - 8, 0, (depth - 4) / 2 + 0.8]} castShadow>
        <boxGeometry args={[8, 0.6, 0.6]} />
        <meshStandardMaterial color="#888" roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  );
}
