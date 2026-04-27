"use client";

interface ShelfMeshProps {
  width: number;
  depth: number;
  y: number;
  color: string;
  isWood?: boolean;
  tiraLed?: boolean;
  onClick?: () => void;
  highlight?: boolean;
}

export default function ShelfMesh({
  width,
  depth,
  y,
  color,
  isWood,
  tiraLed,
  onClick,
  highlight,
}: ShelfMeshProps) {
  return (
    <group
      position={[width / 2, y, 0]}
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width - 1, 1.5, depth - 3]} />
        <meshStandardMaterial
          color={highlight ? "#88ccff" : color}
          roughness={isWood ? 0.7 : 0.5}
          metalness={isWood ? 0.0 : 0.05}
        />
      </mesh>
      {tiraLed && (
        <mesh position={[0, -0.85, depth / 2 - 2]}>
          <boxGeometry args={[width - 4, 0.2, 0.4]} />
          <meshStandardMaterial
            color="#fff8d4"
            emissive="#fff1a8"
            emissiveIntensity={1.6}
            roughness={0.4}
          />
        </mesh>
      )}
    </group>
  );
}
