"use client";

import { useMemo } from "react";

interface GridshelfMeshProps {
  width: number;
  depth?: number;
  y: number;
  color: string;
  isChromed?: boolean;
  onClick?: () => void;
  highlight?: boolean;
}

export default function GridshelfMesh({
  width,
  y,
  color,
  isChromed,
  onClick,
  highlight,
}: GridshelfMeshProps) {
  const gridDepth = 27;
  const wireRadius = 0.2;
  const actualColor = highlight ? "#88ccff" : color;

  const wires = useMemo(() => {
    const items: { pos: [number, number, number]; rot: [number, number, number]; len: number }[] = [];
    // Cross wires (depth direction)
    const crossCount = Math.floor(width / 5);
    for (let i = 0; i <= crossCount; i++) {
      const x = (i / crossCount) * (width - 4) - (width - 4) / 2;
      items.push({ pos: [x, 0, 0], rot: [Math.PI / 2, 0, 0], len: gridDepth - 2 });
    }
    // Longitudinal wires (width direction)
    const longCount = Math.floor(gridDepth / 5);
    for (let i = 0; i <= longCount; i++) {
      const z = (i / longCount) * (gridDepth - 2) - (gridDepth - 2) / 2;
      items.push({ pos: [0, 0, z], rot: [0, 0, Math.PI / 2], len: width - 4 });
    }
    return items;
  }, [width]);

  return (
    <group
      position={[width / 2, y + 0.5, 0]}
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      {/* Frame border */}
      <mesh castShadow>
        <boxGeometry args={[width - 2, 0.8, gridDepth]} />
        <meshStandardMaterial
          color={actualColor}
          roughness={isChromed ? 0.15 : 0.4}
          metalness={isChromed ? 0.8 : 0.2}
          transparent
          opacity={0.3}
        />
      </mesh>
      {/* Wire grid */}
      {wires.map((w, i) => (
        <mesh key={i} position={w.pos} rotation={w.rot} castShadow>
          <cylinderGeometry args={[wireRadius, wireRadius, w.len, 4]} />
          <meshStandardMaterial
            color={actualColor}
            roughness={isChromed ? 0.15 : 0.4}
            metalness={isChromed ? 0.8 : 0.2}
          />
        </mesh>
      ))}
    </group>
  );
}
