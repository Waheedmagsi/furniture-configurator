"use client";

import { useMemo, useCallback, useEffect } from "react";
import {
  ProductType,
  Step,
  PRODUCTS,
  BRAND_RED,
  getFrameColorHex,
} from "../types/configurator";
import { COMPONENT_DEFS } from "../types/productData";
import { getAvailableSlots } from "@/lib/configuratorUtils";
import { ConfiguratorProvider, useConfigurator } from "@/lib/ConfiguratorContext";
import TriaCanvas from "./TriaCanvas";
import StepTabs from "./StepTabs";
import StructureOverlay from "./StructureOverlay";
import ElementsSidebar from "./ElementsSidebar";
import FinishStep from "./FinishStep";
import DimensionsDisplay from "./DimensionsDisplay";
import ShoppingListSidebar from "./ShoppingListSidebar";

const PRODUCT_ORDER: ProductType[] = ["wall", "floor", "freestanding"];

function ConfiguratorInner() {
  const {
    state,
    dispatch,
    product,
    placementMode,
    setPlacementMode,
    selectedComponentId,
    setSelectedComponentId,
  } = useConfigurator();

  const frameColorHex = getFrameColorHex(state.frameColor);

  const handleProductChange = (type: ProductType) => {
    dispatch({ type: "SET_PRODUCT_TYPE", payload: type });
  };

  const handleStepChange = (step: Step) => {
    dispatch({ type: "SET_STEP", payload: step });
    setPlacementMode(null);
    setSelectedComponentId(null);
  };

  // Compute available slots for placement mode
  const availableSlots = useMemo(() => {
    if (!placementMode) return undefined;
    const def = placementMode.def;
    const slots: { bayIndex: number; slotIndex: number }[] = [];
    for (let b = 0; b < state.numBays; b++) {
      const available = getAvailableSlots(
        b,
        product,
        state.placedComponents,
        def.slotHeight
      );
      for (const s of available) {
        slots.push({ bayIndex: b, slotIndex: s });
      }
    }
    return slots;
  }, [placementMode, state.numBays, state.placedComponents, product]);

  const handleSlotClick = useCallback(
    (bayIndex: number, slotIndex: number) => {
      if (!placementMode) return;
      dispatch({
        type: "PLACE_COMPONENT",
        payload: {
          category: placementMode.def.category,
          bayIndex,
          slotIndex,
          colorId: placementMode.colorId,
        },
      });
      // Stay in placement mode to allow placing multiple of the same component
    },
    [placementMode, dispatch]
  );

  const handleComponentClick = useCallback(
    (id: string) => {
      setSelectedComponentId(selectedComponentId === id ? null : id);
    },
    [selectedComponentId, setSelectedComponentId]
  );

  const handleCanvasMissed = useCallback(() => {
    setSelectedComponentId(null);
    if (placementMode) setPlacementMode(null);
  }, [placementMode, setPlacementMode, setSelectedComponentId]);

  // Escape key to cancel placement
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPlacementMode(null);
        setSelectedComponentId(null);
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        if (selectedComponentId) {
          dispatch({ type: "REMOVE_COMPONENT", payload: selectedComponentId });
          setSelectedComponentId(null);
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedComponentId, dispatch, setPlacementMode, setSelectedComponentId]);

  return (
    <div className="h-screen relative overflow-hidden">
      {/* 3D Canvas - full background */}
      <div className="absolute inset-0">
        <TriaCanvas
          product={product}
          numBays={state.numBays}
          frameColor={frameColorHex}
          placedComponents={state.placedComponents}
          isPlacementMode={!!placementMode}
          placementSlotHeight={placementMode?.def.slotHeight ?? 1}
          availableSlots={availableSlots}
          selectedComponentId={selectedComponentId}
          onSlotClick={handleSlotClick}
          onComponentClick={handleComponentClick}
          onMissed={handleCanvasMissed}
        />
      </div>

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 flex items-start justify-between p-5 z-10">
        {/* Left: product type selector */}
        <div
          className="flex items-center gap-1 bg-white/70 backdrop-blur-sm border border-stone-200 rounded p-1"
          style={{ marginLeft: state.step !== "finish" ? "18rem" : "24rem" }}
        >
          {PRODUCT_ORDER.map((type) => {
            const isActive = state.productType === type;
            return (
              <button
                key={type}
                onClick={() => handleProductChange(type)}
                className="px-3 py-1.5 text-xs tracking-wide rounded transition-colors"
                style={{
                  backgroundColor: isActive ? BRAND_RED : "transparent",
                  color: isActive ? "#fff" : "#8A8580",
                }}
              >
                {PRODUCTS[type].subtitle}
              </button>
            );
          })}
        </div>

        {/* Right: dimensions + add to project */}
        <div
          className="flex items-start gap-6"
          style={{ marginRight: "18rem" }}
        >
          <DimensionsDisplay />
          <button
            className="px-4 py-2.5 text-xs tracking-wider uppercase text-white rounded-sm whitespace-nowrap"
            style={{ backgroundColor: BRAND_RED }}
          >
            Add to project
          </button>
        </div>
      </div>

      {/* Selected component controls */}
      {selectedComponentId && state.step === "elements" && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 bg-white/90 backdrop-blur-sm border border-stone-200 rounded-lg px-4 py-2 flex items-center gap-3">
          <span className="text-xs text-stone-500">
            {(() => {
              const comp = state.placedComponents.find(
                (c) => c.id === selectedComponentId
              );
              if (!comp) return "";
              const def = COMPONENT_DEFS[comp.category];
              const color = def?.colors.find((c) => c.id === comp.colorId);
              return `${def?.label} · ${color?.label}`;
            })()}
          </span>
          <button
            onClick={() => {
              dispatch({
                type: "REMOVE_COMPONENT",
                payload: selectedComponentId,
              });
              setSelectedComponentId(null);
            }}
            className="px-3 py-1 text-xs uppercase tracking-wider text-white rounded-sm"
            style={{ backgroundColor: BRAND_RED }}
          >
            Remove
          </button>
        </div>
      )}

      {/* Step-specific left sidebar */}
      {state.step === "structure" && <StructureOverlay />}
      {state.step === "elements" && <ElementsSidebar />}
      {state.step === "finish" && <FinishStep />}

      {/* Right sidebar - shopping list (always visible) */}
      <ShoppingListSidebar />

      {/* Step tabs at bottom */}
      <StepTabs currentStep={state.step} onStepChange={handleStepChange} />
    </div>
  );
}

export default function ConfiguratorApp() {
  return (
    <ConfiguratorProvider>
      <ConfiguratorInner />
    </ConfiguratorProvider>
  );
}
