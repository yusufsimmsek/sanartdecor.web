"use client"

import type { Product } from "@/src/data/products"
import { products } from "@/src/data/products"

type ProductsGridProps = {
  items?: Product[]
}

export function ProductsGrid({ items = products }: ProductsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {items.map((product) => (
        <div
          key={product.id}
          className="group rounded-2xl border border-gray-200 bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300"
        >
          <div className="relative bg-gray-50">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="p-6">
            <h3 className="font-serif text-xl md:text-2xl font-semibold text-primary leading-snug">
              {product.name}
            </h3>
            {product.subtitle ? (
              <p className="mt-2 text-sm md:text-base text-gray-600 leading-relaxed">
                {product.subtitle}
              </p>
            ) : null}

            <button
              onClick={() => window.open(product.ikasUrl, "_blank")}
              className="mt-5 w-full border border-gray-300 rounded-lg py-2.5 text-sm font-medium text-gray-900 hover:bg-black hover:text-white hover:border-black transition"
            >
              Satın Al (İkas’ta Aç)
            </button>

            <p className="mt-2 text-xs text-gray-400 text-center">
              Satın alma işlemi İkas üzerinde tamamlanır.
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}


