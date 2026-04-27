"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { ReactNode } from "react";
import TriaUnit from "./TriaUnit";
import { ProductDef, PlacedComponent, totalWidth, CANVAS_BG } from "../types/configurator";

interface TriaCanvasProps {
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
  onMissed?: () => void;
  children?: ReactNode;
}

export default function TriaCanvas({
  product,
  bayWidths,
  frameColor,
  placedComponents,
  isPlacementMode,
  placementSlotHeight,
  availableSlots,
  selectedComponentId,
  onSlotClick,
  onComponentClick,
  onMissed,
  children,
}: TriaCanvasProps) {
  const tw = totalWidth(product, bayWidths);
  const maxDim = Math.max(tw, product.height);
  const dist = maxDim * 1.1;

  return (
    <Canvas
      shadows
      camera={{
        position: [dist * 0.6, product.height * 0.55, dist * 0.7],
        fov: 30,
        near: 1,
        far: 2000,
      }}
      gl={{ antialias: true }}
      style={{ background: CANVAS_BG }}
      onPointerMissed={onMissed}
    >
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[80, 120, 100]}
        intensity={1.0}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-200}
        shadow-camera-right={200}
        shadow-camera-top={250}
        shadow-camera-bottom={-10}
        shadow-camera-near={1}
        shadow-camera-far={400}
      />
      <directionalLight position={[-40, 60, -30]} intensity={0.3} />
      <Environment preset="apartment" />
      <TriaUnit
        product={product}
        bayWidths={bayWidths}
        frameColor={frameColor}
        placedComponents={placedComponents}
        isPlacementMode={isPlacementMode}
        placementSlotHeight={placementSlotHeight}
        availableSlots={availableSlots}
        selectedComponentId={selectedComponentId}
        onSlotClick={onSlotClick}
        onComponentClick={onComponentClick}
      />
      {children}
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
        <planeGeometry args={[800, 800]} />
        <meshStandardMaterial color="#DCD6CC" roughness={0.95} metalness={0} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 150, -product.depth / 2 - 5]} receiveShadow>
        <planeGeometry args={[800, 400]} />
        <meshStandardMaterial color="#E2DCD2" roughness={0.95} metalness={0} />
      </mesh>
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        target={[0, product.height * 0.45, 0]}
        minDistance={80}
        maxDistance={500}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}
