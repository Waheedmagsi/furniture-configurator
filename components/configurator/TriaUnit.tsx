"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { ProductDef, PlacedComponent } from "../types/configurator";
import { COMPONENT_DEFS } from "../types/productData";
import ShelfMesh from "./3d/ShelfMesh";
import CabinetMesh from "./3d/CabinetMesh";
import DrawerMesh from "./3d/DrawerMesh";
import TableMesh from "./3d/TableMesh";
import TableTopMesh from "./3d/TableTopMesh";
import GridshelfMesh from "./3d/GridshelfMesh";
import PanelMesh from "./3d/PanelMesh";
import SloppingShelfMesh from "./3d/SloppingShelfMesh";
import TableShelfMesh from "./3d/TableShelfMesh";
import ClothesHangerBarMesh from "./3d/ClothesHangerBarMesh";
import DropZone from "./3d/DropZone";

function darkenColor(hex: string, amount: number): string {
  const c = new THREE.Color(hex);
  c.multiplyScalar(1 - amount);
  return `#${c.getHexString()}`;
}

interface TriaUnitProps {
  product: ProductDef;
  bayWidths: number[];
  frameColor: string;
  placedComponents: PlacedComponent[];
  isPlacementMode: boolean;
  placementSlotHeight: number;
  availableSlots?: { bayIndex: number; slotIndex: number }[];
  selectedComponentId: string | null;
  onSlotClick?: (bayIndex: number, slotIndex: number) => void;
  onComponentClick?: (id: string) => void;
}

function LadderFrame({
  height,
  depth,
  color,
  rungCount,
}: {
  height: number;
  depth: number;
  color: string;
  rungCount: number;
}) {
  const rungSpacing = height / (rungCount - 1);
  const postSize = 1.2;
  const rungSize = 0.8;
  const halfDepth = depth / 2 - postSize / 2;

  return (
    <group>
      <mesh position={[0, height / 2, halfDepth]} castShadow>
        <boxGeometry args={[postSize, height, postSize]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0, height / 2, -halfDepth]} castShadow>
        <boxGeometry args={[postSize, height, postSize]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
      </mesh>
      {Array.from({ length: rungCount }).map((_, i) => (
        <mesh key={i} position={[0, i * rungSpacing, 0]} castShadow>
          <boxGeometry args={[rungSize, rungSize, depth - postSize * 2]} />
          <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function BayCrossBraces({
  bayWidth,
  depth,
  height,
  color,
  rungCount,
}: {
  bayWidth: number;
  depth: number;
  height: number;
  color: string;
  rungCount: number;
}) {
  const braceColor = darkenColor(color, 0.1);
  const rungSpacing = height / (rungCount - 1);
  const rodSize = 0.6;
  const halfDepth = depth / 2 - 0.6;

  const braces = [];
  for (let i = 0; i < rungCount - 1; i++) {
    const yBottom = i * rungSpacing;
    const yTop = (i + 1) * rungSpacing;
    const spanY = yTop - yBottom;
    const diag = Math.sqrt(spanY ** 2 + bayWidth ** 2);
    const angle = Math.atan2(spanY, bayWidth);
    const cy = (yBottom + yTop) / 2;

    braces.push(
      <group key={i}>
        <mesh position={[bayWidth / 2, cy, -halfDepth]} rotation={[0, 0, angle]} castShadow>
          <boxGeometry args={[diag, rodSize, rodSize]} />
          <meshStandardMaterial color={braceColor} roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh position={[bayWidth / 2, cy, -halfDepth]} rotation={[0, 0, -angle]} castShadow>
          <boxGeometry args={[diag, rodSize, rodSize]} />
          <meshStandardMaterial color={braceColor} roughness={0.4} metalness={0.2} />
        </mesh>
      </group>
    );
  }

  return <group>{braces}</group>;
}

function ConnectingRails({
  bayWidth,
  depth,
  height,
  color,
}: {
  bayWidth: number;
  depth: number;
  height: number;
  color: string;
}) {
  const railSize = 0.8;
  const halfDepth = depth / 2 - 0.6;

  return (
    <group>
      <mesh position={[bayWidth / 2, 0, halfDepth]} castShadow>
        <boxGeometry args={[bayWidth, railSize, railSize]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[bayWidth / 2, 0, -halfDepth]} castShadow>
        <boxGeometry args={[bayWidth, railSize, railSize]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[bayWidth / 2, height, halfDepth]} castShadow>
        <boxGeometry args={[bayWidth, railSize, railSize]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[bayWidth / 2, height, -halfDepth]} castShadow>
        <boxGeometry args={[bayWidth, railSize, railSize]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
      </mesh>
    </group>
  );
}

function Foot({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={[position[0], 0.6, position[2]]}>
      <cylinderGeometry args={[0.8, 1, 1.2, 8]} />
      <meshStandardMaterial color="#222" roughness={0.8} metalness={0.1} />
    </mesh>
  );
}

function PlacedComponentMesh({
  comp,
  width,
  depth,
  productHeight,
  rungCount,
  isSelected,
  onClick,
}: {
  comp: PlacedComponent;
  width: number;
  depth: number;
  productHeight: number;
  rungCount: number;
  isSelected: boolean;
  onClick: () => void;
}) {
  const def = COMPONENT_DEFS[comp.category];
  if (!def) return null;

  const rungSpacing = productHeight / (rungCount - 1);
  const y = comp.slotIndex * rungSpacing;
  const colorOpt = def.colors.find((c) => c.id === comp.colorId);
  const hex = colorOpt?.hex ?? "#888";
  const isWood = colorOpt?.material === "wood";

  switch (comp.category) {
    case "shelf":
      return <ShelfMesh width={width} depth={depth} y={y} color={hex} isWood={isWood} tiraLed={comp.tiraLed} onClick={onClick} highlight={isSelected} />;
    case "cabinet":
      return <CabinetMesh width={width} depth={depth} y={y} color={hex} isWood={isWood} tiraLed={comp.tiraLed} onClick={onClick} highlight={isSelected} />;
    case "drawer":
      return <DrawerMesh width={width} depth={depth} y={y} color={hex} onClick={onClick} highlight={isSelected} />;
    case "table":
      return <TableMesh width={width} depth={depth} y={y} color={hex} onClick={onClick} highlight={isSelected} />;
    case "tabletop":
      return <TableTopMesh width={width} depth={depth} y={y} color={hex} isWood={isWood} onClick={onClick} highlight={isSelected} />;
    case "gridshelf":
      return <GridshelfMesh width={width} depth={depth} y={y} color={hex} isChromed={comp.colorId === "chromed"} onClick={onClick} highlight={isSelected} />;
    case "sloppingShelf":
      return <SloppingShelfMesh width={width} depth={depth} y={y} color={hex} onClick={onClick} highlight={isSelected} />;
    case "tableShelf":
      return <TableShelfMesh width={width} depth={depth} y={y} color={hex} isWood={isWood} onClick={onClick} highlight={isSelected} />;
    case "clothesHangerBar":
      return <ClothesHangerBarMesh width={width} depth={depth} y={y} color={hex} isChromed={comp.colorId === "chromed"} onClick={onClick} highlight={isSelected} />;
    default:
      return null;
  }
}

export default function TriaUnit({
  product,
  bayWidths,
  frameColor,
  placedComponents,
  isPlacementMode,
  availableSlots,
  selectedComponentId,
  onSlotClick,
  onComponentClick,
}: TriaUnitProps) {
  const { height, depth, rungCount, frameThickness } = product;
  const halfDepth = depth / 2 - 0.6;
  const rungSpacing = height / (rungCount - 1);

  const widthSum = bayWidths.reduce((s, w) => s + w, 0);
  const totalW = widthSum + (bayWidths.length + 1) * frameThickness;
  const offsetX = -totalW / 2;

  // Cumulative left-edge X for each frame (frame i is the start of bay i, frame numBays is the rightmost frame)
  const frameXs = useMemo(() => {
    const xs: number[] = [0];
    for (let i = 0; i < bayWidths.length; i++) {
      xs.push(xs[i] + frameThickness + bayWidths[i]);
    }
    return xs;
  }, [bayWidths, frameThickness]);

  const panels = placedComponents.filter((c) => c.category === "panel");
  const nonPanels = placedComponents.filter((c) => c.category !== "panel");

  const slotsByBay = useMemo(() => {
    if (!availableSlots) return new Map<number, number[]>();
    const map = new Map<number, number[]>();
    for (const s of availableSlots) {
      const arr = map.get(s.bayIndex) ?? [];
      arr.push(s.slotIndex);
      map.set(s.bayIndex, arr);
    }
    return map;
  }, [availableSlots]);

  return (
    <group position={[offsetX, product.hasFeet ? 1.2 : 0, 0]}>
      {/* Frames */}
      {frameXs.map((x, i) => (
        <group key={`frame-${i}`} position={[x, 0, 0]}>
          <LadderFrame height={height} depth={depth} color={frameColor} rungCount={rungCount} />
          {product.hasFeet && (
            <>
              <Foot position={[0, 0, halfDepth]} />
              <Foot position={[0, 0, -halfDepth]} />
            </>
          )}
        </group>
      ))}

      {/* Bays */}
      {bayWidths.map((bayWidth, i) => {
        const bayX = frameXs[i] + frameThickness;
        const bayComps = nonPanels.filter((c) => c.bayIndex === i);
        const bayPanel = panels.find((c) => c.bayIndex === i);
        const baySlots = slotsByBay.get(i) ?? [];

        return (
          <group key={`bay-${i}`} position={[bayX, 0, 0]}>
            <ConnectingRails bayWidth={bayWidth} depth={depth} height={height} color={frameColor} />
            <BayCrossBraces bayWidth={bayWidth} depth={depth} height={height} color={frameColor} rungCount={rungCount} />

            {bayPanel && (
              <PanelMesh
                width={bayWidth}
                depth={depth}
                height={height}
                color={COMPONENT_DEFS.panel.colors.find((c) => c.id === bayPanel.colorId)?.hex ?? "#C4A46C"}
                isMirror={bayPanel.colorId.startsWith("mirror")}
                onClick={onComponentClick ? () => onComponentClick(bayPanel.id) : undefined}
                highlight={selectedComponentId === bayPanel.id}
              />
            )}

            {bayComps.map((comp) => (
              <PlacedComponentMesh
                key={comp.id}
                comp={comp}
                width={bayWidth}
                depth={depth}
                productHeight={height}
                rungCount={rungCount}
                isSelected={selectedComponentId === comp.id}
                onClick={() => onComponentClick?.(comp.id)}
              />
            ))}

            {isPlacementMode &&
              onSlotClick &&
              baySlots.map((slotIdx) => (
                <DropZone
                  key={`drop-${i}-${slotIdx}`}
                  width={bayWidth}
                  depth={depth}
                  y={slotIdx * rungSpacing}
                  slotIndex={slotIdx}
                  bayIndex={i}
                  onClick={onSlotClick}
                />
              ))}
          </group>
        );
      })}
    </group>
  );
}
