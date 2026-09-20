"use client";

import Link from "next/link";
import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  slug: string;
}

export default function ProductCard({ product, slug }: ProductCardProps) {
  const stockText =
    !product.active
      ? "Unavailable"
      : product.stock > 0
      ? `${product.stock} in stock`
      : "Out of stock";

  return (
    <Link href={`/store/${slug}/product/${product.id}`} className="group block">
      <div className="glow-card p-5 flex flex-col h-full transition-transform duration-200 group-hover:-translate-y-1">
        <div className="aspect-video rounded-xl bg-dark-border mb-4 overflow-hidden flex items-center justify-center">
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <svg className="w-12 h-12 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
            </svg>
          )}
        </div>

        <div className="flex-1 flex flex-col">
          <h3 className="text-base font-semibold text-white mb-1 group-hover:text-cyan-300 transition-colors">{product.name}</h3>
          <p className="text-sm text-slate-400 mb-3 line-clamp-2 flex-1">{product.description}</p>

          <div className="flex items-center justify-between mt-auto">
            <div>
              <p className="text-lg font-bold text-white">
                ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-slate-500">{stockText}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
