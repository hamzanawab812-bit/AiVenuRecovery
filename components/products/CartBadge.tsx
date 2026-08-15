"use client";

import { useCart } from "@/contexts/CartContext";

export default function CartBadge() {
  const { cartCount } = useCart();

  if (cartCount === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-bold shadow-lg shadow-cyan-500/30">
      {cartCount}
    </span>
  );
}
