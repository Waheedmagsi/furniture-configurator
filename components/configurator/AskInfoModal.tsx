"use client";

import { useState } from "react";
import { BRAND_RED } from "../types/configurator";

interface AskInfoModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AskInfoModal({ open, onClose }: AskInfoModalProps) {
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

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-md shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between">
          <h2 className="text-lg font-light text-stone-700">Ask for information</h2>
          <button
            onClick={handleClose}
            aria-label="Close"
            className="text-stone-400 hover:text-stone-700 text-xl leading-none"
          >
            ×
          </button>
        </div>

        <div className="px-6 py-5">
          {submitted ? (
            <div className="text-sm text-stone-600 py-6 text-center">
              Thank you! We&apos;ll be in touch shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                required
                value={formData.name}
                onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-sm bg-white focus:outline-none focus:border-stone-500"
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-sm bg-white focus:outline-none focus:border-stone-500"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Country"
                  value={formData.country}
                  onChange={(e) => setFormData((p) => ({ ...p, country: e.target.value }))}
                  className="flex-1 px-3 py-2 text-sm border border-stone-300 rounded-sm bg-white focus:outline-none focus:border-stone-500"
                />
                <input
                  type="text"
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) => setFormData((p) => ({ ...p, city: e.target.value }))}
                  className="flex-1 px-3 py-2 text-sm border border-stone-300 rounded-sm bg-white focus:outline-none focus:border-stone-500"
                />
              </div>
              <select
                value={formData.profile}
                onChange={(e) => setFormData((p) => ({ ...p, profile: e.target.value }))}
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
                onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-sm bg-white focus:outline-none focus:border-stone-500 resize-none"
              />
              <label className="flex items-center gap-2 text-xs text-stone-500">
                <input
                  type="checkbox"
                  checked={formData.newsletter}
                  onChange={(e) => setFormData((p) => ({ ...p, newsletter: e.target.checked }))}
                  className="accent-stone-700"
                />
                Subscribe to newsletter
              </label>
              <button
                type="submit"
                className="w-full py-3 text-xs tracking-wider uppercase text-white rounded-sm"
                style={{ backgroundColor: BRAND_RED }}
              >
                Send
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
