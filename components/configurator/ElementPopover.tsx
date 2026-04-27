"use client";

import { Html } from "@react-three/drei";
import { useConfigurator } from "@/lib/ConfiguratorContext";
import { COMPONENT_DEFS } from "../types/productData";
import { BRAND_RED } from "../types/configurator";
import ColorSwatch from "./ColorSwatch";

/**
 * Floating card anchored at the selected component, replacing the bottom-center
 * bar. Lives inside <Canvas> so drei's <Html> tracks its position as the
 * camera orbits.
 */
export default function ElementPopover() {
  const {
    state,
    dispatch,
    product,
    selectedComponentId,
    setSelectedComponentId,
  } = useConfigurator();

  if (!selectedComponentId) return null;
  const comp = state.placedComponents.find((c) => c.id === selectedComponentId);
  if (!comp) return null;
  const def = COMPONENT_DEFS[comp.category];
  if (!def) return null;

  const widthSum = state.bayWidths.reduce((s, w) => s + w, 0);
  const totalW = widthSum + (state.bayWidths.length + 1) * product.frameThickness;
  const offsetX = -totalW / 2;
  const frameXs: number[] = [0];
  for (let i = 0; i < state.bayWidths.length; i++) {
    frameXs.push(frameXs[i] + product.frameThickness + state.bayWidths[i]);
  }
  const bayWidth = state.bayWidths[comp.bayIndex] ?? product.bayWidth;
  const x = offsetX + frameXs[comp.bayIndex] + product.frameThickness + bayWidth / 2;
  const rungSpacing = product.height / (product.rungCount - 1);
  const y = (product.hasFeet ? 1.2 : 0) + comp.slotIndex * rungSpacing + 8;

  return (
    <Html position={[x, y, product.depth / 2]} center zIndexRange={[120, 0]} distanceFactor={0}>
      <div className="bg-white border border-stone-200 rounded-md shadow-lg p-4 w-72 -translate-y-2">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="text-sm text-stone-700 font-medium">
              {def.label}
              {def.labelEs && <span className="text-stone-400"> / {def.labelEs}</span>}
            </div>
            <div className="text-xs text-stone-400">
              Ref. {def.reference}
            </div>
          </div>
          <button
            onClick={() => {
              dispatch({ type: "REMOVE_COMPONENT", payload: comp.id });
              setSelectedComponentId(null);
            }}
            aria-label="Remove element"
            className="text-stone-400 hover:text-red-500 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M5 6h10M8 6V4h4v2M7 6l1 10h4l1-10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <div className="text-xs uppercase tracking-widest text-stone-400 mb-1.5">
              Finish
            </div>
            <div className="flex flex-wrap gap-1.5">
              {def.colors.map((c) => (
                <ColorSwatch
                  key={c.id}
                  color={c.hex}
                  name={c.label}
                  active={comp.colorId === c.id}
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_COMPONENT_COLOR",
                      payload: { id: comp.id, colorId: c.id },
                    })
                  }
                  size="sm"
                />
              ))}
            </div>
            <p className="text-xs text-stone-400 mt-1">
              {def.colors.find((c) => c.id === comp.colorId)?.label}
            </p>
          </div>

          {def.tiraLedSupported && (
            <label className="flex items-center justify-between gap-2 text-sm text-stone-600 cursor-pointer">
              <span className="flex flex-col">
                <span>Tira LED</span>
                <span className="text-xs text-stone-400">+30 € front-edge LED strip</span>
              </span>
              <input
                type="checkbox"
                checked={!!comp.tiraLed}
                onChange={() =>
                  dispatch({ type: "TOGGLE_TIRA_LED", payload: comp.id })
                }
                className="w-4 h-4 accent-stone-700"
                style={{ accentColor: BRAND_RED }}
              />
            </label>
          )}
        </div>
      </div>
    </Html>
  );
}
