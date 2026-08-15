"use client";

import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stockStatus: "In Stock" | "Low Stock" | "Out of Stock";
  image: string;
  description: string;
}

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart, cartCount } = useCart();

  const stockColor =
    product.stockStatus === "In Stock"
      ? "text-emerald-400"
      : product.stockStatus === "Low Stock"
      ? "text-amber-400"
      : "text-rose-400";

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const decreaseQty = () => setQuantity((q) => Math.max(1, q - 1));
  const increaseQty = () => setQuantity((q) => q + 1);

  return (
    <div className="glow-card p-6 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-dark-border">
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${product.image})`,
            }}
          >
            <svg
              className="w-32 h-32 text-white/20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={0.75}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
              />
            </svg>
          </div>
        </div>

        <div className="flex flex-col">
          <span className="inline-flex self-start px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-slate-300 mb-4">
            {product.category}
          </span>

          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
            {product.name}
          </h1>

          <p className="text-3xl font-bold text-white mb-6">
            ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>

          <div className="flex items-center gap-2 mb-6">
            <span className={`text-sm font-medium ${stockColor}`}>
              {product.stockStatus}
            </span>
            <span className="w-1 h-1 rounded-full bg-slate-600" />
            <span className="text-sm text-slate-400">
              {product.stockStatus === "In Stock"
                ? "Ready to ship"
                : product.stockStatus === "Low Stock"
                ? "Limited availability"
                : "Currently unavailable"}
            </span>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-slate-300">Quantity</span>
            <div className="flex items-center gap-1">
              <button
                onClick={decreaseQty}
                className="w-10 h-10 rounded-xl bg-dark-card border border-dark-border flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-500/30 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                </svg>
              </button>
              <span className="w-12 h-10 flex items-center justify-center bg-dark-card border border-dark-border text-white text-sm font-semibold">
                {quantity}
              </span>
              <button
                onClick={increaseQty}
                className="w-10 h-10 rounded-xl bg-dark-card border border-dark-border flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-500/30 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAddToCart}
              disabled={product.stockStatus === "Out of Stock"}
              className="flex-1 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {addedToCart ? (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Added to Cart
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                  Add to Cart
                </>
              )}
            </button>

            <a
              href="/dashboard/products"
              className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors text-center"
            >
              Back to Products
            </a>
          </div>

          {cartCount > 0 && (
            <div className="mt-4 p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
              <p className="text-xs text-cyan-300">
                Cart has {cartCount} item{cartCount !== 1 ? "s" : ""}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
