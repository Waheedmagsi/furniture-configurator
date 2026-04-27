"use client";

import { useConfigurator } from "@/lib/ConfiguratorContext";
import { FRAME_COLORS, BRAND_RED } from "../types/configurator";
import { computeStructurePrice } from "@/lib/configuratorUtils";
import { COMPONENT_DEFS as DEFS } from "../types/productData";

interface ShoppingListModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ShoppingListModal({ open, onClose }: ShoppingListModalProps) {
  const { state, shoppingList, pricing } = useConfigurator();

  if (!open) return null;

  const frameLabel =
    FRAME_COLORS.find((f) => f.id === state.frameColor)?.label ?? state.frameColor;
  const structurePrice = computeStructurePrice(state.numBays);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 print:bg-transparent print:p-0"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-md shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto print:max-h-none print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-light text-stone-700">Shopping list</h2>
            <p className="text-xs text-stone-400 mt-0.5">
              Bring this list to your Mobles 114 distributor.
            </p>
          </div>
          <div className="flex items-center gap-3 print:hidden">
            <button
              onClick={() => window.print()}
              className="px-3 py-1.5 text-xs uppercase tracking-wider text-stone-600 border border-stone-300 rounded-sm hover:bg-stone-50"
            >
              Print
            </button>
            <button
              onClick={onClose}
              aria-label="Close"
              className="text-stone-400 hover:text-stone-700 text-xl leading-none"
            >
              ×
            </button>
          </div>
        </div>

        <div className="px-6 py-5 space-y-4">
          <div className="text-sm">
            <div className="flex justify-between text-stone-600">
              <span>
                Structure — {state.numBays} bay{state.numBays > 1 ? "s" : ""},{" "}
                {state.numBays + 1} frames, {frameLabel}, depth {state.depth}cm
              </span>
              <span>{structurePrice} €</span>
            </div>
            <div className="text-xs text-stone-400 mt-0.5">
              Bay widths: {state.bayWidths.map((w) => `${Math.round(w)}cm`).join(" · ")}
            </div>
          </div>

          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-widest text-stone-400 border-b border-stone-200">
                <th className="text-left py-2">Reference</th>
                <th className="text-left py-2">Item</th>
                <th className="text-left py-2">Finish</th>
                <th className="text-right py-2">Qty</th>
                <th className="text-right py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {shoppingList.map((item, i) => {
                const def = DEFS[item.category];
                const reference = item.colorId === "tiraLed" ? "—" : def?.reference ?? "—";
                const isPackaged = def?.packageSize && def.packageSize > 1;
                return (
                  <tr key={i} className="border-b border-stone-100">
                    <td className="py-2 text-stone-500 font-mono text-xs">{reference}</td>
                    <td className="py-2 text-stone-700">
                      {item.label}
                      {def?.labelEs && (
                        <span className="text-stone-400"> / {def.labelEs}</span>
                      )}
                      {isPackaged && (
                        <div className="text-xs text-stone-400">
                          Comes in packages of {def!.packageSize} units
                        </div>
                      )}
                    </td>
                    <td className="py-2 text-stone-500">{item.colorLabel}</td>
                    <td className="py-2 text-right text-stone-700">{item.quantity}</td>
                    <td className="py-2 text-right text-stone-700">{item.totalPrice} €</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="pt-3 space-y-1 text-sm border-t border-stone-200">
            <div className="flex justify-between text-stone-500">
              <span>Subtotal</span>
              <span>{pricing.subtotal} €</span>
            </div>
            <div className="flex justify-between text-stone-400 text-xs">
              <span>VAT (21%)</span>
              <span>{pricing.vat} €</span>
            </div>
            <div className="flex justify-between font-medium text-base pt-1" style={{ color: BRAND_RED }}>
              <span>Total</span>
              <span>{pricing.total} €</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
