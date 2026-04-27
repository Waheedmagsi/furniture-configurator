"use client";

import { useMemo, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ProductType,
  Step,
  DepthOption,
  PRODUCTS,
  BRAND_RED,
  getFrameColorHex,
} from "../types/configurator";
import { getAvailableSlots } from "@/lib/configuratorUtils";
import { ConfiguratorProvider, useConfigurator } from "@/lib/ConfiguratorContext";
import TriaCanvas from "./TriaCanvas";
import StepTabs from "./StepTabs";
import StructureOverlay from "./StructureOverlay";
import ElementsSidebar from "./ElementsSidebar";
import FinishStep from "./FinishStep";
import DimensionsDisplay from "./DimensionsDisplay";
import ShoppingListSidebar from "./ShoppingListSidebar";
import BrandHeader from "./BrandHeader";
import BayControls from "./BayControls";
import BayResizeHandles from "./BayResizeHandles";
import ElementPopover from "./ElementPopover";
import ShoppingListModal from "./ShoppingListModal";
import AskInfoModal from "./AskInfoModal";
import VideoTutorialModal from "./VideoTutorialModal";
import { CanvasProjector, type ProjectorBridge } from "./CanvasProjector";

const PRODUCT_ORDER: ProductType[] = ["wall", "floor", "freestanding"];
const VALID_PRODUCTS: ProductType[] = ["wall", "floor", "freestanding"];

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

  const searchParams = useSearchParams();
  const initialApplied = useRef(false);

  const projectorRef = useRef<ProjectorBridge | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement | null>(null);

  const [shoppingOpen, setShoppingOpen] = useState(false);
  const [askInfoOpen, setAskInfoOpen] = useState(false);
  const [tutorialOpen, setTutorialOpen] = useState(false);

  // Apply ?product=&depth= once on mount
  useEffect(() => {
    if (initialApplied.current) return;
    initialApplied.current = true;
    const productParam = searchParams.get("product");
    const depthParam = searchParams.get("depth");
    if (productParam && (VALID_PRODUCTS as string[]).includes(productParam)) {
      dispatch({ type: "SET_PRODUCT_TYPE", payload: productParam as ProductType });
    }
    if (depthParam === "24" || depthParam === "36") {
      dispatch({ type: "SET_DEPTH", payload: Number(depthParam) as DepthOption });
    }
  }, [searchParams, dispatch]);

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

  // HTML5 drag-and-drop: dragstart on a sidebar item sets placementMode (already
  // wired). The canvas wrapper accepts drops, raycasts to find the bay/slot, and
  // calls handleSlotClick. Click-to-place is preserved for keyboard a11y.
  const handleCanvasDragOver = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      if (!placementMode) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "copy";
    },
    [placementMode]
  );

  const handleCanvasDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      if (!placementMode) return;
      e.preventDefault();
      const hit = projectorRef.current?.pickSlot(e.clientX, e.clientY);
      if (hit) {
        dispatch({
          type: "PLACE_COMPONENT",
          payload: {
            category: placementMode.def.category,
            bayIndex: hit.bayIndex,
            slotIndex: hit.slotIndex,
            colorId: placementMode.colorId,
          },
        });
      }
      setPlacementMode(null);
    },
    [placementMode, dispatch, setPlacementMode]
  );

  return (
    <div className="h-screen relative overflow-hidden">
      {/* 3D Canvas - full background */}
      <div
        ref={canvasContainerRef}
        className="absolute inset-0"
        onDragOver={handleCanvasDragOver}
        onDrop={handleCanvasDrop}
      >
        <TriaCanvas
          product={product}
          bayWidths={state.bayWidths}
          frameColor={frameColorHex}
          placedComponents={state.placedComponents}
          isPlacementMode={!!placementMode}
          placementSlotHeight={placementMode?.def.slotHeight ?? 1}
          availableSlots={availableSlots}
          selectedComponentId={selectedComponentId}
          onSlotClick={handleSlotClick}
          onComponentClick={handleComponentClick}
          onMissed={handleCanvasMissed}
        >
          <CanvasProjector bridgeRef={projectorRef} />
          {state.step === "structure" && <BayControls />}
          {state.step === "structure" && <BayResizeHandles />}
          {state.step === "elements" && <ElementPopover />}
        </TriaCanvas>
      </div>

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 flex items-start justify-between gap-6 p-5 z-10">
        <div
          className="flex items-center gap-4"
          style={{ marginLeft: state.step !== "finish" ? "18rem" : "24rem" }}
        >
          <BrandHeader
            pageTitle={`Tria ${PRODUCTS[state.productType].label}`}
            onTutorialClick={() => setTutorialOpen(true)}
          />
          <div className="flex items-center gap-1 bg-white/70 backdrop-blur-sm border border-stone-200 rounded p-1">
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
        </div>

        <div
          className="flex items-start gap-6"
          style={{ marginRight: "18rem" }}
        >
          <DimensionsDisplay />
          <button
            onClick={() => setShoppingOpen(true)}
            className="px-4 py-2.5 text-xs tracking-wider uppercase text-white rounded-sm whitespace-nowrap"
            style={{ backgroundColor: BRAND_RED }}
          >
            Add to project
          </button>
        </div>
      </div>

      {/* Step-specific left sidebar */}
      {state.step === "structure" && <StructureOverlay />}
      {state.step === "elements" && <ElementsSidebar />}
      {state.step === "finish" && (
        <FinishStep onAskInfo={() => setAskInfoOpen(true)} />
      )}

      {/* Right sidebar - shopping list (always visible) */}
      <ShoppingListSidebar
        onShoppingList={() => setShoppingOpen(true)}
        onAskInfo={() => setAskInfoOpen(true)}
      />

      {/* Step tabs at bottom */}
      <StepTabs currentStep={state.step} onStepChange={handleStepChange} />

      {/* Modals */}
      <ShoppingListModal open={shoppingOpen} onClose={() => setShoppingOpen(false)} />
      <AskInfoModal open={askInfoOpen} onClose={() => setAskInfoOpen(false)} />
      <VideoTutorialModal open={tutorialOpen} onClose={() => setTutorialOpen(false)} />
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
