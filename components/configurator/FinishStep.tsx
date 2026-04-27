"use client";

import { useConfigurator } from "@/lib/ConfiguratorContext";
import { FRAME_COLORS, BRAND_RED } from "../types/configurator";
import { computeStructurePrice } from "@/lib/configuratorUtils";

interface FinishStepProps {
  onAskInfo: () => void;
}

export default function FinishStep({ onAskInfo }: FinishStepProps) {
  const { state, product, shoppingList, pricing } = useConfigurator();

  const frameLabel =
    FRAME_COLORS.find((f) => f.id === state.frameColor)?.label ?? "";
  const structurePrice = computeStructurePrice(state.numBays);

  return (
    <div className="absolute left-0 top-0 bottom-14 w-96 bg-white/95 backdrop-blur-sm border-r border-stone-200 z-10 overflow-y-auto">
      <div className="p-6 space-y-6">
        <h2 className="text-lg font-light text-stone-700">Summary</h2>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-stone-500">
            <span>Product</span>
            <span className="text-stone-700">{product.label}</span>
          </div>
          <div className="flex justify-between text-stone-500">
            <span>Frame Color</span>
            <span className="text-stone-700">{frameLabel}</span>
          </div>
          <div className="flex justify-between text-stone-500">
            <span>Bays</span>
            <span className="text-stone-700">{state.numBays}</span>
          </div>
          <div className="flex justify-between text-stone-500">
            <span>Depth</span>
            <span className="text-stone-700">{state.depth} cm</span>
          </div>
        </div>

        <div className="border-t border-stone-200 pt-4 space-y-2 text-sm">
          <h3 className="text-xs uppercase tracking-widest text-stone-400 mb-2">
            Components
          </h3>
          <div className="flex justify-between text-stone-500">
            <span>Structure ({state.numBays} bays)</span>
            <span className="text-stone-700">{structurePrice} €</span>
          </div>
          {shoppingList.map((item, i) => (
            <div key={i} className="flex justify-between text-stone-500">
              <span>
                {item.quantity}× {item.label} ({item.colorLabel})
              </span>
              <span className="text-stone-700">{item.totalPrice} €</span>
            </div>
          ))}
          <div className="border-t border-stone-200 pt-2 mt-2 space-y-1">
            <div className="flex justify-between text-stone-500">
              <span>Subtotal</span>
              <span>{pricing.subtotal} €</span>
            </div>
            <div className="flex justify-between text-stone-400 text-xs">
              <span>VAT (21%)</span>
              <span>{pricing.vat} €</span>
            </div>
            <div
              className="flex justify-between font-medium text-base pt-1"
              style={{ color: BRAND_RED }}
            >
              <span>Total</span>
              <span>{pricing.total} €</span>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-200 pt-4">
          <button
            onClick={onAskInfo}
            className="w-full py-3 text-xs tracking-wider uppercase text-white rounded-sm"
            style={{ backgroundColor: BRAND_RED }}
          >
            Request Quote
          </button>
          <p className="text-xs text-stone-400 mt-3 leading-relaxed">
            Send your design to Mobles 114. A representative will follow up
            with delivery and price details for your region.
          </p>
        </div>
      </div>
    </div>
  );
}
