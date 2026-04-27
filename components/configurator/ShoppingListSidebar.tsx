"use client";

import { useState } from "react";
import { useConfigurator } from "@/lib/ConfiguratorContext";
import { FRAME_COLORS, BRAND_RED } from "../types/configurator";
import { computeStructurePrice } from "@/lib/configuratorUtils";

interface ShoppingListSidebarProps {
  onShoppingList?: () => void;
  onAskInfo?: () => void;
}

export default function ShoppingListSidebar({
  onShoppingList,
  onAskInfo,
}: ShoppingListSidebarProps) {
  const { state, shoppingList, pricing } = useConfigurator();
  const [isExpanded, setIsExpanded] = useState(true);

  const frameLabel =
    FRAME_COLORS.find((f) => f.id === state.frameColor)?.label ?? state.frameColor;
  const structurePrice = computeStructurePrice(state.numBays);

  return (
    <div className="absolute right-0 top-0 bottom-14 w-72 bg-white/90 backdrop-blur-sm border-l border-stone-200 z-10 overflow-y-auto">
      <div className="p-5">
        {/* Header */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full mb-4"
        >
          <h2 className="text-xs uppercase tracking-widest text-stone-400">
            Shopping List
          </h2>
          <span className="text-xs text-stone-400">
            {isExpanded ? "▾" : "▸"}
          </span>
        </button>

        {isExpanded && (
          <div className="space-y-3 text-sm">
            {/* Structure */}
            <div className="flex justify-between text-stone-500">
              <div>
                <span className="text-stone-600">Structure</span>
                <span className="block text-xs text-stone-400">
                  {state.numBays} bay{state.numBays > 1 ? "s" : ""} ·{" "}
                  {state.numBays + 1} frames · {frameLabel}
                </span>
              </div>
              <span className="text-stone-700 whitespace-nowrap">
                {structurePrice} €
              </span>
            </div>

            {/* Placed components */}
            {shoppingList.length > 0 && (
              <div className="border-t border-stone-100 pt-2 space-y-2">
                {shoppingList.map((item, i) => (
                  <div key={i} className="flex justify-between text-stone-500">
                    <div>
                      <span className="text-stone-600">
                        {item.quantity}× {item.label}
                      </span>
                      <span className="block text-xs text-stone-400">
                        {item.colorLabel}
                      </span>
                    </div>
                    <span className="text-stone-700 whitespace-nowrap">
                      {item.totalPrice} €
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Totals */}
            <div className="border-t border-stone-200 pt-3 space-y-1.5">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal</span>
                <span className="text-stone-700">{pricing.subtotal} €</span>
              </div>
              <div className="flex justify-between text-stone-400 text-xs">
                <span>VAT (21%)</span>
                <span>{pricing.vat} €</span>
              </div>
              <div className="flex justify-between text-stone-800 font-medium text-base pt-1">
                <span>Total</span>
                <span style={{ color: BRAND_RED }}>{pricing.total} €</span>
              </div>
            </div>

            {/* Actions */}
            <div className="border-t border-stone-200 pt-4 space-y-2">
              <button
                onClick={() => {
                  const url = new URL(window.location.href);
                  url.searchParams.set(
                    "config",
                    btoa(JSON.stringify(state))
                  );
                  navigator.clipboard.writeText(url.toString());
                }}
                className="w-full py-2 text-xs tracking-wider uppercase text-stone-500 border border-stone-300 rounded-sm hover:bg-stone-50 transition-colors"
              >
                Save & Copy Link
              </button>
              <button
                onClick={onShoppingList}
                className="w-full py-2 text-xs tracking-wider uppercase text-stone-500 border border-stone-300 rounded-sm hover:bg-stone-50 transition-colors"
              >
                Shopping list
              </button>
              <button
                onClick={onAskInfo}
                className="w-full py-2 text-xs tracking-wider uppercase text-stone-500 border border-stone-300 rounded-sm hover:bg-stone-50 transition-colors"
              >
                Ask for Information
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
