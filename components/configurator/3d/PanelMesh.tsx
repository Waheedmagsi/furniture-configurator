"use client";

interface PanelMeshProps {
  width: number;
  depth: number;
  height: number;
  color: string;
  isMirror?: boolean;
  onClick?: () => void;
  highlight?: boolean;
}

export default function PanelMesh({
  width,
  depth,
  height,
  color,
  isMirror,
  onClick,
  highlight,
}: PanelMeshProps) {
  const actualColor = highlight ? "#88ccff" : color;
  const halfDepth = depth / 2 - 1.5;

  return (
    <mesh
      position={[width / 2, height / 2, -halfDepth]}
      castShadow
      receiveShadow
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      <boxGeometry args={[width - 2, height - 2, 1.5]} />
      <meshStandardMaterial
        color={actualColor}
        roughness={isMirror ? 0.05 : 0.6}
        metalness={isMirror ? 0.9 : 0.0}
        envMapIntensity={isMirror ? 1.5 : 0.5}
      />
    </mesh>
  );
}
