"use client";

interface CabinetMeshProps {
  width: number;
  depth: number;
  y: number;
  color: string;
  isWood?: boolean;
  tiraLed?: boolean;
  onClick?: () => void;
  highlight?: boolean;
}

export default function CabinetMesh({
  width,
  depth,
  y,
  color,
  isWood,
  tiraLed,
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
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width - 2, h, depth - 4]} />
        <meshStandardMaterial
          color={actualColor}
          roughness={isWood ? 0.7 : 0.4}
          metalness={isWood ? 0.0 : 0.1}
        />
      </mesh>
      <mesh position={[0, 0, (depth - 4) / 2 + 0.3]} castShadow>
        <boxGeometry args={[width - 3, h - 1, 0.6]} />
        <meshStandardMaterial
          color={actualColor}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[width / 2 - 8, 0, (depth - 4) / 2 + 0.8]} castShadow>
        <boxGeometry args={[8, 0.6, 0.6]} />
        <meshStandardMaterial color="#888" roughness={0.3} metalness={0.5} />
      </mesh>
      {tiraLed && (
        <mesh position={[0, -h / 2 - 0.1, (depth - 4) / 2 - 0.5]}>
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
