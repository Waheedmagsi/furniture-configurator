import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, ProductType, BG_COLOR } from "@/components/types/configurator";
import BrandHeader from "@/components/configurator/BrandHeader";

const VALID: ProductType[] = ["wall", "floor", "freestanding"];

export default function DepthPickerPage({
  params,
}: {
  params: { product: string };
}) {
  if (!VALID.includes(params.product as ProductType)) notFound();
  const productType = params.product as ProductType;
  const product = PRODUCTS[productType];

  // 24cm is wall-only on the live site (floor depth is 36cm)
  const depthOptions: { value: 24 | 36; label: string; sub: string; disabled: boolean }[] = [
    {
      value: 24,
      label: "24 cm",
      sub: "Shelves only",
      disabled: productType === "floor",
    },
    {
      value: 36,
      label: "36 cm",
      sub: "Shelves and complements",
      disabled: false,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: BG_COLOR }}>
      <header className="px-10 py-6 border-b border-stone-300/60">
        <BrandHeader pageTitle={`Tria ${product.label}`} />
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="max-w-2xl text-center mb-12">
          <h1 className="text-3xl font-light text-stone-700 mb-3">
            Choose a depth
          </h1>
          <p className="text-stone-500 leading-relaxed">
            The 24 cm system fits shelves only. The 36 cm system also accepts
            cabinets, drawers, tables, panels and other complements.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 w-full max-w-3xl">
          {depthOptions.map((opt) => {
            const href = `/configurator?product=${productType}&depth=${opt.value}`;
            const cardClass =
              "bg-white border border-stone-200 rounded-sm p-10 text-center transition-all";
            if (opt.disabled) {
              return (
                <div
                  key={opt.value}
                  className={`${cardClass} opacity-40 cursor-not-allowed`}
                  aria-disabled
                >
                  <div className="text-3xl font-light text-stone-700 mb-2">
                    {opt.label}
                  </div>
                  <div className="text-sm text-stone-500">{opt.sub}</div>
                  <div className="text-xs text-stone-400 mt-4">
                    Not available for {product.label}
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={opt.value}
                href={href}
                className={`${cardClass} hover:shadow-md hover:border-stone-400`}
              >
                <div className="text-3xl font-light text-stone-700 mb-2">
                  {opt.label}
                </div>
                <div className="text-sm text-stone-500">{opt.sub}</div>
                <div className="text-xs uppercase tracking-wider text-stone-700 mt-6">
                  Continue →
                </div>
              </Link>
            );
          })}
        </div>

        <Link
          href="/"
          className="mt-10 text-xs uppercase tracking-wider text-stone-500 hover:text-stone-800"
        >
          ← Back to systems
        </Link>
      </main>
    </div>
  );
}
