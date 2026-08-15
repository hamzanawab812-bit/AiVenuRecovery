"use client";

import { useCart } from "@/contexts/CartContext";

export default function CartIndicator() {
  const { cartCount } = useCart();

  return (
    <div className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-dark-card border border-dark-border text-slate-300">
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
      <span className="text-sm font-medium">Cart</span>
      {cartCount > 0 && (
        <span className="ml-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold">
          {cartCount}
        </span>
      )}
    </div>
  );
}
