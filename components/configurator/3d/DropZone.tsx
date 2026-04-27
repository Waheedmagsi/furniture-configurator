"use client";

interface DropZoneProps {
  width: number;
  depth: number;
  y: number;
  slotIndex: number;
  bayIndex: number;
  onClick: (bayIndex: number, slotIndex: number) => void;
  highlighted?: boolean;
}

export default function DropZone({
  width,
  depth,
  y,
  slotIndex,
  bayIndex,
  onClick,
  highlighted,
}: DropZoneProps) {
  return (
    <mesh
      position={[width / 2, y + 1, 0]}
      userData={{ bayIndex, slotIndex }}
      onClick={(e) => {
        e.stopPropagation();
        onClick(bayIndex, slotIndex);
      }}
    >
      <boxGeometry args={[width - 4, 2, depth - 6]} />
      <meshStandardMaterial
        color={highlighted ? "#22aaff" : "#4488ff"}
        transparent
        opacity={highlighted ? 0.5 : 0.25}
        depthWrite={false}
      />
    </mesh>
  );
}
