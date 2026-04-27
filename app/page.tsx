import Link from "next/link";
import { PRODUCTS, ProductType, BG_COLOR } from "@/components/types/configurator";
import BrandHeader from "@/components/configurator/BrandHeader";

const ENTRY_ORDER: ProductType[] = ["wall", "floor", "freestanding"];

function destinationFor(type: ProductType): string {
  if (type === "freestanding") {
    return `/configurator?product=${type}&depth=36`;
  }
  return `/depth/${type}`;
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: BG_COLOR }}>
      <header className="px-10 py-6 border-b border-stone-300/60">
        <BrandHeader pageTitle="Tria Shelving System" />
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="max-w-3xl text-center mb-12">
          <h1 className="text-4xl font-light text-stone-700 mb-4">
            Build your TRIA
          </h1>
          <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
            A modular shelving system designed by Josep Lluscà. Choose how it
            attaches — to a wall, from floor to ceiling, or as a free-standing
            piece — and configure it for your space.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3 w-full max-w-5xl">
          {ENTRY_ORDER.map((type) => {
            const product = PRODUCTS[type];
            return (
              <Link
                key={type}
                href={destinationFor(type)}
                className="group bg-white border border-stone-200 rounded-sm p-8 transition-all hover:shadow-md hover:border-stone-400"
              >
                <div className="text-xs uppercase tracking-widest text-stone-400 mb-3">
                  System
                </div>
                <div className="text-2xl font-light text-stone-700 mb-2">
                  {product.label}
                </div>
                <p className="text-sm text-stone-500 leading-relaxed">
                  {product.description}
                </p>
                <div className="text-xs text-stone-400 mt-6">
                  H{product.height} cm · up to {product.maxBays} bays
                </div>
                <div className="text-xs uppercase tracking-wider text-stone-700 mt-6 group-hover:text-stone-900">
                  Choose →
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <footer className="px-10 py-6 text-xs text-stone-400 text-center">
        Designed by Josep Lluscà for Mobles 114
      </footer>
    </div>
  );
}
