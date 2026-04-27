"use client";

interface TableShelfMeshProps {
  width: number;
  depth: number;
  y: number;
  color: string;
  isWood?: boolean;
  onClick?: () => void;
  highlight?: boolean;
}

export default function TableShelfMesh({
  width,
  depth,
  y,
  color,
  isWood,
  onClick,
  highlight,
}: TableShelfMeshProps) {
  const actualColor = highlight ? "#88ccff" : color;
  // Wider/deeper plank that extends slightly past the bay frame, like a table-extension shelf
  const overhang = 8;

  return (
    <group
      position={[width / 2, y, 0]}
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width + overhang, 2, depth + 6]} />
        <meshStandardMaterial
          color={actualColor}
          roughness={isWood ? 0.7 : 0.5}
          metalness={isWood ? 0.0 : 0.05}
        />
      </mesh>
    </group>
  );
}
