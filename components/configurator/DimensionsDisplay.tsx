"use client";

import { useConfigurator } from "@/lib/ConfiguratorContext";
import { totalWidth, BRAND_RED } from "../types/configurator";

export default function DimensionsDisplay() {
  const { state, product, pricing } = useConfigurator();
  const tw = totalWidth(product, state.bayWidths);

  return (
    <div className="text-right">
      <div className="text-lg text-stone-500 tracking-wide">
        W{tw} <span className="text-stone-400">×</span> H{product.height}{" "}
        <span className="text-stone-400">×</span> D{state.depth}
      </div>
      <div className="text-3xl font-light mt-1" style={{ color: BRAND_RED }}>
        {pricing.subtotal} €{" "}
        <span className="text-sm text-stone-400 font-normal">(+VAT)</span>
      </div>
    </div>
  );
}
