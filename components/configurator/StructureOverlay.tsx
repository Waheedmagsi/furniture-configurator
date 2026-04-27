"use client";

import { useConfigurator } from "@/lib/ConfiguratorContext";
import {
  FRAME_COLORS,
  DepthOption,
  BRAND_RED,
} from "../types/configurator";
import ColorSwatch from "./ColorSwatch";

export default function StructureOverlay() {
  const { state, dispatch, product } = useConfigurator();

  return (
    <>
      {/* Left sidebar panel */}
      <div className="absolute left-0 top-0 bottom-14 w-72 bg-white/90 backdrop-blur-sm border-r border-stone-200 z-10 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Frame Color */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-400 mb-3">
              Frame Color
            </label>
            <div className="flex gap-2">
              {FRAME_COLORS.map((fc) => (
                <ColorSwatch
                  key={fc.id}
                  color={fc.hex}
                  name={fc.label}
                  active={state.frameColor === fc.id}
                  onClick={() =>
                    dispatch({ type: "SET_FRAME_COLOR", payload: fc.id })
                  }
                />
              ))}
            </div>
            <p className="text-xs text-stone-400 mt-2">
              {FRAME_COLORS.find((f) => f.id === state.frameColor)?.label}
              {FRAME_COLORS.find((f) => f.id === state.frameColor)?.ral &&
                ` (${FRAME_COLORS.find((f) => f.id === state.frameColor)!.ral})`}
            </p>
          </div>

          {/* Depth Selector */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-400 mb-3">
              Depth
            </label>
            <div className="flex gap-2">
              {([24, 36] as DepthOption[]).map((d) => {
                const isActive = state.depth === d;
                const isDisabled =
                  state.productType === "wall" && d === 36;
                return (
                  <button
                    key={d}
                    onClick={() =>
                      !isDisabled &&
                      dispatch({ type: "SET_DEPTH", payload: d })
                    }
                    disabled={isDisabled}
                    className={`flex-1 py-2.5 px-3 text-sm rounded-sm border transition-all ${
                      isDisabled
                        ? "opacity-30 cursor-not-allowed"
                        : "cursor-pointer"
                    }`}
                    style={{
                      backgroundColor: isActive ? BRAND_RED : "transparent",
                      color: isActive ? "#fff" : "#78716c",
                      borderColor: isActive ? BRAND_RED : "#d6d3d1",
                    }}
                  >
                    <div className="font-medium">{d} cm</div>
                    <div className="text-xs mt-0.5" style={{ color: isActive ? "rgba(255,255,255,0.7)" : "#a8a29e" }}>
                      {d === 24 ? "Shelves only" : "Shelves + complements"}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bay Count */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-400 mb-3">
              Bays
            </label>
            <div className="flex items-center gap-4">
              <button
                onClick={() =>
                  dispatch({
                    type: "SET_NUM_BAYS",
                    payload: state.numBays - 1,
                  })
                }
                disabled={state.numBays <= 1}
                className="w-10 h-10 rounded-full border-2 border-stone-300 flex items-center justify-center text-stone-400 hover:border-stone-500 hover:text-stone-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              <span className="text-lg text-stone-700 tabular-nums w-8 text-center">
                {state.numBays}
              </span>
              <button
                onClick={() =>
                  dispatch({
                    type: "SET_NUM_BAYS",
                    payload: state.numBays + 1,
                  })
                }
                disabled={state.numBays >= product.maxBays}
                className="w-10 h-10 rounded-full border-2 border-stone-300 flex items-center justify-center text-stone-400 hover:border-stone-500 hover:text-stone-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
          </div>

          {/* Height (read-only) */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-400 mb-2">
              Height
            </label>
            <p className="text-sm text-stone-600">
              H{product.height} cm
            </p>
          </div>

          {/* Product Info */}
          <div className="pt-4 border-t border-stone-200">
            <p className="text-xs text-stone-400 leading-relaxed">
              {product.description}
              {product.requiresWallFix && (
                <span className="block mt-2 text-amber-600">
                  Wall fixing point required for H{product.height}
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Width labels floating over 3D canvas */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 flex items-center gap-8 z-10 pointer-events-none">
        {Array.from({ length: state.numBays }).map((_, i) => (
          <div
            key={i}
            className="text-sm text-stone-400 tracking-wide text-center"
            style={{ width: `${product.bayWidth}px` }}
          >
            <div className="border-b border-stone-300 pb-1 mx-4">
              {product.bayWidth}cm
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
