"use client";

interface TableMeshProps {
  width: number;
  depth: number;
  y: number;
  color: string;
  onClick?: () => void;
  highlight?: boolean;
}

export default function TableMesh({
  width,
  depth,
  y,
  color,
  onClick,
  highlight,
}: TableMeshProps) {
  const tableDepth = 55;
  const thickness = 2;
  const actualColor = highlight ? "#88ccff" : color;
  // Table extends forward past the shelf frame
  const forwardOffset = (tableDepth - depth) / 2;

  return (
    <group
      position={[width / 2, y + thickness / 2, forwardOffset]}
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      {/* Table surface */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width - 2, thickness, tableDepth]} />
        <meshStandardMaterial color={actualColor} roughness={0.4} metalness={0.1} />
      </mesh>
      {/* Left bracket */}
      <mesh position={[-(width / 2 - 3), -5, -forwardOffset]} castShadow>
        <boxGeometry args={[1, 10, depth - 4]} />
        <meshStandardMaterial color={actualColor} roughness={0.4} metalness={0.1} />
      </mesh>
      {/* Right bracket */}
      <mesh position={[width / 2 - 3, -5, -forwardOffset]} castShadow>
        <boxGeometry args={[1, 10, depth - 4]} />
        <meshStandardMaterial color={actualColor} roughness={0.4} metalness={0.1} />
      </mesh>
    </group>
  );
}
