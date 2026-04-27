"use client";

interface ShelfMeshProps {
  width: number;
  depth: number;
  y: number;
  color: string;
  isWood?: boolean;
  onClick?: () => void;
  highlight?: boolean;
}

export default function ShelfMesh({
  width,
  depth,
  y,
  color,
  isWood,
  onClick,
  highlight,
}: ShelfMeshProps) {
  return (
    <mesh
      position={[width / 2, y, 0]}
      castShadow
      receiveShadow
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      <boxGeometry args={[width - 1, 1.5, depth - 3]} />
      <meshStandardMaterial
        color={highlight ? "#88ccff" : color}
        roughness={isWood ? 0.7 : 0.5}
        metalness={isWood ? 0.0 : 0.05}
      />
    </mesh>
  );
}
