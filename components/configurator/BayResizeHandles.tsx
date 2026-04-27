"use client";

import { Html } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useConfigurator } from "@/lib/ConfiguratorContext";
import { BAY_WIDTH_MIN, BAY_WIDTH_MAX } from "../types/configurator";
import { useRef } from "react";
import * as THREE from "three";

/**
 * Hover-visible drag handles between frames. Pointer-drag converts pixel delta
 * to cm via the canvas's pixels-per-world-unit at y=height/2, and dispatches
 * RESIZE_BAY for the bay whose right frame is being dragged. Min/max clamping
 * is enforced in the reducer.
 */
export default function BayResizeHandles() {
  const { state, dispatch, product } = useConfigurator();
  const { gl, camera, size } = useThree();
  const { bayWidths } = state;
  const dragRef = useRef<{ bayIndex: number; startX: number; startWidth: number } | null>(null);

  const widthSum = bayWidths.reduce((s, w) => s + w, 0);
  const totalW = widthSum + (bayWidths.length + 1) * product.frameThickness;
  const offsetX = -totalW / 2;
  const yMid = product.height / 2 + (product.hasFeet ? 1.2 : 0);

  // Frame X positions in unit-local space; we want handles at every internal frame
  // (seam between bay i and bay i+1). The dragged bay is bay i (its right edge moves).
  const frameXs: number[] = [0];
  for (let i = 0; i < bayWidths.length; i++) {
    frameXs.push(frameXs[i] + product.frameThickness + bayWidths[i]);
  }

  // Estimate pixels per cm at the rack's depth-plane: camera distance to origin × tan(fov/2).
  // Approximation good enough for interactive resize at default orbit angles.
  const fov = (camera as THREE.PerspectiveCamera).isPerspectiveCamera
    ? ((camera as THREE.PerspectiveCamera).fov * Math.PI) / 180
    : Math.PI / 6;
  const dist = camera.position.length();
  const worldPerPixel = (2 * dist * Math.tan(fov / 2)) / size.height;
  const cmPerPixel = worldPerPixel; // world units in this scene are cm

  const handlePointerDown = (bayIndex: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = { bayIndex, startX: e.clientX, startWidth: bayWidths[bayIndex] };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const newWidth = dragRef.current.startWidth + dx * cmPerPixel;
    dispatch({
      type: "RESIZE_BAY",
      payload: { index: dragRef.current.bayIndex, width: newWidth },
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current) {
      try {
        (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        /* noop */
      }
      dragRef.current = null;
    }
  };

  // Suppress dev warning about unused gl
  void gl;

  return (
    <>
      {bayWidths.map((_, bayIndex) => {
        const seamX = offsetX + frameXs[bayIndex + 1];
        const atMin = bayWidths[bayIndex] <= BAY_WIDTH_MIN + 0.5;
        const atMax = bayWidths[bayIndex] >= BAY_WIDTH_MAX - 0.5;
        return (
          <Html
            key={`resize-${bayIndex}`}
            position={[seamX, yMid - product.height / 4, 0]}
            center
            zIndexRange={[80, 0]}
          >
            <div
              role="separator"
              aria-orientation="vertical"
              aria-valuemin={BAY_WIDTH_MIN}
              aria-valuemax={BAY_WIDTH_MAX}
              aria-valuenow={Math.round(bayWidths[bayIndex])}
              onPointerDown={handlePointerDown(bayIndex)}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="opacity-0 hover:opacity-100 transition-opacity cursor-ew-resize select-none"
              style={{
                width: 14,
                height: 56,
                background: "rgba(255,255,255,0.85)",
                border: "1px solid #d6d3d1",
                borderRadius: 3,
                touchAction: "none",
              }}
              title={`Resize bay (${atMin ? "min" : atMax ? "max" : "drag"})`}
            >
              <div className="w-full h-full flex items-center justify-center text-stone-400">
                <svg width="6" height="20" viewBox="0 0 6 20">
                  <path d="M2 2v16M4 2v16" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </div>
            </div>
          </Html>
        );
      })}
    </>
  );
}
