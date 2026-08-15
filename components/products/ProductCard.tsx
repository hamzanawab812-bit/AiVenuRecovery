"use client";

import Link from "next/link";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stockStatus: "In Stock" | "Low Stock" | "Out of Stock";
  image: string;
  description?: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const stockColor =
    product.stockStatus === "In Stock"
      ? "text-emerald-400"
      : product.stockStatus === "Low Stock"
      ? "text-amber-400"
      : "text-rose-400";

  return (
    <div className="glow-card group hover:border-cyan-500/20 transition-colors flex flex-col">
      <div className="relative aspect-square overflow-hidden rounded-t-2xl bg-dark-border">
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${product.image})`,
          }}
        >
          <svg
            className="w-16 h-16 text-white/20 group-hover:text-white/30 transition-colors"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
            />
          </svg>
        </div>

        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-lg bg-dark-card/80 backdrop-blur-sm border border-white/10 text-xs font-medium text-slate-300">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </div>

        <p className="text-xl font-bold text-white mb-3">
          ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
          <span className={`text-xs font-medium ${stockColor}`}>
            {product.stockStatus}
          </span>

          <Link
            href={`/dashboard/products/${product.id}`}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20"
          >
            View Product
          </Link>
        </div>
      </div>
    </div>
  );
}
