"use client";

import { Html } from "@react-three/drei";
import { useConfigurator } from "@/lib/ConfiguratorContext";

/**
 * On-canvas circular ⊕ buttons (left/right of the unit) for adding bays,
 * plus a small 🗑 above each bay for removing it. Lives inside <Canvas>
 * — drei's <Html> handles screen-space anchoring as the camera orbits.
 */
export default function BayControls() {
  const { state, dispatch, product } = useConfigurator();
  const { bayWidths } = state;

  const widthSum = bayWidths.reduce((s, w) => s + w, 0);
  const totalW = widthSum + (bayWidths.length + 1) * product.frameThickness;
  const offsetX = -totalW / 2;
  const yMid = product.height / 2 + (product.hasFeet ? 1.2 : 0);

  const canAdd = state.numBays < product.maxBays;
  const canRemove = state.numBays > 1;

  // Frame X positions used for "above bay center" placement
  const frameXs: number[] = [0];
  for (let i = 0; i < bayWidths.length; i++) {
    frameXs.push(frameXs[i] + product.frameThickness + bayWidths[i]);
  }

  const leftX = offsetX - 12;
  const rightX = offsetX + totalW + 12;
  const topY = product.height + (product.hasFeet ? 1.2 : 0) + 8;

  return (
    <>
      <Html position={[leftX, yMid, 0]} center zIndexRange={[100, 0]}>
        <button
          type="button"
          onClick={() => dispatch({ type: "SET_NUM_BAYS", payload: state.numBays + 1 })}
          disabled={!canAdd}
          aria-label="Add bay to the left"
          className="w-10 h-10 rounded-full bg-white border-2 border-stone-300 flex items-center justify-center text-stone-500 hover:border-stone-600 hover:text-stone-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </Html>
      <Html position={[rightX, yMid, 0]} center zIndexRange={[100, 0]}>
        <button
          type="button"
          onClick={() => dispatch({ type: "SET_NUM_BAYS", payload: state.numBays + 1 })}
          disabled={!canAdd}
          aria-label="Add bay to the right"
          className="w-10 h-10 rounded-full bg-white border-2 border-stone-300 flex items-center justify-center text-stone-500 hover:border-stone-600 hover:text-stone-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </Html>

      {canRemove &&
        bayWidths.map((_, i) => {
          const bayCenterX = offsetX + frameXs[i] + product.frameThickness + bayWidths[i] / 2;
          return (
            <Html
              key={`del-${i}`}
              position={[bayCenterX, topY, 0]}
              center
              zIndexRange={[100, 0]}
            >
              <button
                type="button"
                onClick={() => dispatch({ type: "REMOVE_BAY", payload: i })}
                aria-label={`Remove bay ${i + 1}`}
                className="w-7 h-7 rounded-full bg-white border border-stone-300 flex items-center justify-center text-stone-400 hover:border-red-400 hover:text-red-500 transition-colors shadow-sm"
              >
                <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
                  <path d="M5 6h10M8 6V4h4v2M7 6l1 10h4l1-10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </Html>
          );
        })}
    </>
  );
}
