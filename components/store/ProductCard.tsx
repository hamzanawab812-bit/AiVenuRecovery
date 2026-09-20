"use client";

import Link from "next/link";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string | null;
  stock: number;
  active: boolean;
  slug: string;
}

export default function ProductCard({ id, name, description, price, image_url, stock, active, slug }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!active || stock <= 0) return;
    addToCart({
      productId: id,
      name,
      price,
      quantity: 1,
    });
  };

  return (
    <Link href={`/store/${slug}/product/${id}`} className="group block">
      <div className="glow-card p-5 flex flex-col h-full transition-transform duration-200 group-hover:-translate-y-1">
        <div className="aspect-video rounded-xl bg-dark-border mb-4 overflow-hidden flex items-center justify-center">
          {image_url ? (
            <img src={image_url} alt={name} className="w-full h-full object-cover" />
          ) : (
            <svg className="w-12 h-12 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c.621 0 1.125.504 1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
            </svg>
          )}
        </div>

        <div className="flex-1 flex flex-col">
          <h3 className="text-base font-semibold text-white mb-1 group-hover:text-cyan-300 transition-colors">{name}</h3>
          <p className="text-sm text-slate-400 mb-3 line-clamp-2 flex-1">{description}</p>

          <div className="flex items-center justify-between mt-auto">
            <div>
              <p className="text-lg font-bold text-white">
                ${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-slate-500">
                {!active ? "Unavailable" : stock > 0 ? `${stock} in stock` : "Out of stock"}
              </p>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!active || stock <= 0}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
