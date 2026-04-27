"use client";

import { useEffect, MutableRefObject } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

export interface SlotHit {
  bayIndex: number;
  slotIndex: number;
}

export interface ProjectorBridge {
  /** Given clientX/clientY in viewport space, raycast against drop-zone meshes and return the hit slot. */
  pickSlot: (clientX: number, clientY: number) => SlotHit | null;
  /** Convert a world-space point to screen-space (clientX, clientY) inside the canvas DOM rect. */
  worldToScreen: (point: THREE.Vector3 | [number, number, number]) => { x: number; y: number };
}

interface CanvasProjectorProps {
  bridgeRef: MutableRefObject<ProjectorBridge | null>;
}

export function CanvasProjector({ bridgeRef }: CanvasProjectorProps) {
  const { camera, scene, gl } = useThree();

  useEffect(() => {
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const tmp = new THREE.Vector3();

    const bridge: ProjectorBridge = {
      pickSlot: (clientX, clientY) => {
        const rect = gl.domElement.getBoundingClientRect();
        ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ndc, camera);
        const intersects = raycaster.intersectObjects(scene.children, true);
        for (const hit of intersects) {
          const ud = hit.object.userData;
          if (ud && typeof ud.bayIndex === "number" && typeof ud.slotIndex === "number") {
            return { bayIndex: ud.bayIndex, slotIndex: ud.slotIndex };
          }
        }
        return null;
      },
      worldToScreen: (p) => {
        if (Array.isArray(p)) tmp.set(p[0], p[1], p[2]);
        else tmp.copy(p);
        tmp.project(camera);
        const rect = gl.domElement.getBoundingClientRect();
        return {
          x: ((tmp.x + 1) / 2) * rect.width + rect.left,
          y: ((-tmp.y + 1) / 2) * rect.height + rect.top,
        };
      },
    };

    bridgeRef.current = bridge;
    return () => {
      if (bridgeRef.current === bridge) bridgeRef.current = null;
    };
  }, [camera, scene, gl, bridgeRef]);

  return null;
}
