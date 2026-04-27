"use client";

interface TableTopMeshProps {
  width: number;
  depth: number;
  y: number;
  color: string;
  isWood?: boolean;
  onClick?: () => void;
  highlight?: boolean;
}

export default function TableTopMesh({
  width,
  depth,
  y,
  color,
  isWood,
  onClick,
  highlight,
}: TableTopMeshProps) {
  const tableDepth = 55;
  const thickness = 2;
  const actualColor = highlight ? "#88ccff" : color;
  const forwardOffset = (tableDepth - depth) / 2;

  return (
    <mesh
      position={[width / 2, y + thickness / 2, forwardOffset]}
      castShadow
      receiveShadow
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      <boxGeometry args={[width - 2, thickness, tableDepth]} />
      <meshStandardMaterial
        color={actualColor}
        roughness={isWood ? 0.7 : 0.4}
        metalness={isWood ? 0.0 : 0.1}
      />
    </mesh>
  );
}
