"use client";

import { useState } from "react";
import { useConfigurator } from "@/lib/ConfiguratorContext";
import { ComponentCategory, ComponentDef, BRAND_RED } from "../types/configurator";
import { COMPONENT_DEFS, COMPONENT_CATEGORIES, getComponentPrice } from "../types/productData";
import ColorSwatch from "./ColorSwatch";

const CATEGORY_ICONS: Record<ComponentCategory, string> = {
  shelf: "━",
  cabinet: "▢",
  drawer: "▤",
  table: "⊏",
  tabletop: "▬",
  gridshelf: "⊞",
  panel: "▮",
  sloppingShelf: "╱",
  tableShelf: "▭",
  clothesHangerBar: "╾",
};

export default function ElementsSidebar() {
  const { state, product, placementMode, setPlacementMode } =
    useConfigurator();
  const [expandedCategory, setExpandedCategory] = useState<string | null>("shelf");
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});

  const handleCategoryClick = (cat: string) => {
    setExpandedCategory(expandedCategory === cat ? null : cat);
    setPlacementMode(null);
  };

  const getSelectedColor = (def: ComponentDef): string => {
    return selectedColors[def.id] ?? def.colors[0]?.id ?? "";
  };

  const handleColorSelect = (defId: string, colorId: string) => {
    setSelectedColors((prev) => ({ ...prev, [defId]: colorId }));
    // If in placement mode for this component, update the color
    if (placementMode?.def.id === defId) {
      setPlacementMode({ def: placementMode.def, colorId });
    }
  };

  const handlePlace = (def: ComponentDef) => {
    const colorId = getSelectedColor(def);
    if (placementMode?.def.id === def.id) {
      // Toggle off
      setPlacementMode(null);
    } else {
      setPlacementMode({ def, colorId });
    }
  };

  return (
    <div className="absolute left-0 top-0 bottom-14 w-72 bg-white/90 backdrop-blur-sm border-r border-stone-200 z-10 overflow-y-auto">
      <div className="p-4">
        <h2 className="text-xs uppercase tracking-widest text-stone-400 mb-4 px-2">
          Components
        </h2>

        {placementMode && (
          <div className="mb-4 px-2 py-2 bg-blue-50 border border-blue-200 rounded text-xs text-blue-700">
            Click a highlighted slot on the shelf to place{" "}
            <strong>{placementMode.def.label}</strong>
            <button
              className="ml-2 underline"
              onClick={() => setPlacementMode(null)}
            >
              Cancel
            </button>
          </div>
        )}

        <div className="space-y-1">
          {COMPONENT_CATEGORIES.map((catId) => {
            const def = COMPONENT_DEFS[catId];
            if (!def) return null;

            const isExpanded = expandedCategory === catId;
            const isDisabled =
              (def.requiresDepth36 && state.depth < 36) ||
              (def.requiresWallFix && !product.requiresWallFix);
            const isPlacing = placementMode?.def.id === def.id;
            const selectedColor = getSelectedColor(def);
            const price = getComponentPrice(def, selectedColor);

            return (
              <div
                key={catId}
                className={`rounded-sm border transition-all ${
                  isDisabled
                    ? "opacity-40 border-transparent"
                    : isExpanded
                    ? "border-stone-200 bg-white"
                    : "border-transparent hover:bg-white/60"
                }`}
              >
                {/* Category header */}
                <button
                  onClick={() => !isDisabled && handleCategoryClick(catId)}
                  disabled={isDisabled}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-left"
                >
                  <span className="text-lg w-6 text-center text-stone-400">
                    {CATEGORY_ICONS[catId as ComponentCategory]}
                  </span>
                  <div className="flex-1">
                    <span className="text-sm text-stone-600">
                      {def.label}
                      {def.labelEs && (
                        <span className="text-stone-400"> / {def.labelEs}</span>
                      )}
                    </span>
                    {isDisabled && (
                      <span className="block text-xs text-stone-400">
                        {def.requiresDepth36
                          ? "Requires 36cm depth"
                          : "Requires wall fixing"}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-stone-400">
                    {isExpanded ? "▾" : "▸"}
                  </span>
                </button>

                {/* Expanded details */}
                {isExpanded && !isDisabled && (
                  <div className="px-3 pb-3 space-y-3">
                    {/* Dimensions */}
                    <p className="text-xs text-stone-400">
                      {def.category === "panel"
                        ? `W${def.width} cm (back panel)`
                        : `L${def.width} × D${def.depth} ${def.height > 2 ? `× H${def.height}` : ""} cm`}
                    </p>

                    {/* Color picker */}
                    <div>
                      <div className="flex flex-wrap gap-1.5">
                        {def.colors.map((c) => (
                          <ColorSwatch
                            key={c.id}
                            color={c.hex}
                            name={c.label}
                            active={selectedColor === c.id}
                            onClick={() => handleColorSelect(def.id, c.id)}
                            size="sm"
                          />
                        ))}
                      </div>
                      <p className="text-xs text-stone-400 mt-1.5">
                        {def.colors.find((c) => c.id === selectedColor)?.label}
                      </p>
                    </div>

                    {/* Price and place button — draggable for HTML5 drag-and-drop, click for keyboard a11y */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium" style={{ color: BRAND_RED }}>
                        {price} €
                      </span>
                      <button
                        onClick={() => handlePlace(def)}
                        draggable
                        onDragStart={(e) => {
                          setPlacementMode({ def, colorId: selectedColor });
                          e.dataTransfer.effectAllowed = "copy";
                          e.dataTransfer.setData("text/plain", def.id);
                        }}
                        onDragEnd={() => {
                          // If drop fired, ConfiguratorApp clears placementMode.
                          // If user dragged outside the canvas (no drop), also clear.
                          // Use a microtask so a successful drop's setPlacementMode(null) runs first.
                          queueMicrotask(() => {
                            // No-op: ConfiguratorApp owns the post-drop state.
                          });
                        }}
                        className="px-3 py-1.5 text-xs uppercase tracking-wider rounded-sm transition-colors cursor-grab active:cursor-grabbing"
                        style={{
                          backgroundColor: isPlacing ? "#333" : BRAND_RED,
                          color: "#fff",
                        }}
                      >
                        {isPlacing ? "Cancel" : "Drag or click"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
