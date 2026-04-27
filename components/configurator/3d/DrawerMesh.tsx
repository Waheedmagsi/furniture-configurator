"use client";

interface DrawerMeshProps {
  width: number;
  depth: number;
  y: number;
  color: string;
  onClick?: () => void;
  highlight?: boolean;
}

export default function DrawerMesh({
  width,
  depth,
  y,
  color,
  onClick,
  highlight,
}: DrawerMeshProps) {
  const h = 12;
  const actualColor = highlight ? "#88ccff" : color;

  return (
    <group
      position={[width / 2, y + h / 2, 0]}
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      {/* Drawer box */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width - 2, h, depth - 4]} />
        <meshStandardMaterial color={actualColor} roughness={0.4} metalness={0.1} />
      </mesh>
      {/* Pull handle */}
      <mesh position={[0, 0, (depth - 4) / 2 + 0.5]} castShadow>
        <boxGeometry args={[20, 1, 0.8]} />
        <meshStandardMaterial color="#888" roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  );
}
