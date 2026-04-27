"use client";

import { useState } from "react";
import { useConfigurator } from "@/lib/ConfiguratorContext";
import { FRAME_COLORS, BRAND_RED } from "../types/configurator";
import { computeStructurePrice } from "@/lib/configuratorUtils";

export default function FinishStep() {
  const { state, product, shoppingList, pricing } = useConfigurator();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    city: "",
    profile: "particular",
    message: "",
    newsletter: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const frameLabel =
    FRAME_COLORS.find((f) => f.id === state.frameColor)?.label ?? "";
  const structurePrice = computeStructurePrice(state.numBays);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="absolute left-0 top-0 bottom-14 w-96 bg-white/95 backdrop-blur-sm border-r border-stone-200 z-10 overflow-y-auto">
      <div className="p-6 space-y-6">
        <h2 className="text-lg font-light text-stone-700">Summary</h2>

        {/* Configuration summary */}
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

        {/* Shopping list */}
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

        {/* Contact form */}
        <div className="border-t border-stone-200 pt-4">
          <h3 className="text-xs uppercase tracking-widest text-stone-400 mb-4">
            Request Quote
          </h3>

          {submitted ? (
            <div className="text-sm text-stone-600 py-4">
              Thank you! We will contact you shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, name: e.target.value }))
                }
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-sm bg-white focus:outline-none focus:border-stone-500"
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, email: e.target.value }))
                }
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-sm bg-white focus:outline-none focus:border-stone-500"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Country"
                  value={formData.country}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, country: e.target.value }))
                  }
                  className="flex-1 px-3 py-2 text-sm border border-stone-300 rounded-sm bg-white focus:outline-none focus:border-stone-500"
                />
                <input
                  type="text"
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, city: e.target.value }))
                  }
                  className="flex-1 px-3 py-2 text-sm border border-stone-300 rounded-sm bg-white focus:outline-none focus:border-stone-500"
                />
              </div>
              <select
                value={formData.profile}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, profile: e.target.value }))
                }
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-sm bg-white focus:outline-none focus:border-stone-500 text-stone-600"
              >
                <option value="particular">Particular</option>
                <option value="architect">Architect</option>
                <option value="interiorDesigner">Interior Designer</option>
                <option value="contractDistributor">Contract Distributor</option>
                <option value="homeDistributor">Home Distributor</option>
              </select>
              <textarea
                placeholder="Comments (optional)"
                value={formData.message}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, message: e.target.value }))
                }
                rows={3}
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-sm bg-white focus:outline-none focus:border-stone-500 resize-none"
              />
              <label className="flex items-center gap-2 text-xs text-stone-500">
                <input
                  type="checkbox"
                  checked={formData.newsletter}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, newsletter: e.target.checked }))
                  }
                  className="accent-stone-700"
                />
                Subscribe to newsletter
              </label>
              <button
                type="submit"
                className="w-full py-3 text-xs tracking-wider uppercase text-white rounded-sm"
                style={{ backgroundColor: BRAND_RED }}
              >
                Request Quote
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
