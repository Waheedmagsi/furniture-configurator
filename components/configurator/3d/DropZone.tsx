"use client";

interface DropZoneProps {
  width: number;
  depth: number;
  y: number;
  slotIndex: number;
  bayIndex: number;
  onClick: (bayIndex: number, slotIndex: number) => void;
}

export default function DropZone({
  width,
  depth,
  y,
  slotIndex,
  bayIndex,
  onClick,
}: DropZoneProps) {
  return (
    <mesh
      position={[width / 2, y + 1, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onClick(bayIndex, slotIndex);
      }}
    >
      <boxGeometry args={[width - 4, 2, depth - 6]} />
      <meshStandardMaterial
        color="#4488ff"
        transparent
        opacity={0.25}
        depthWrite={false}
      />
    </mesh>
  );
}
