"use client";

import Link from "next/link";
import { useCart } from "@/contexts/CartContext";

interface StoreNavbarProps {
  storeName: string;
  storeLogo?: string | null;
  slug: string;
}

export default function StoreNavbar({ storeName, storeLogo, slug }: StoreNavbarProps) {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            {storeLogo ? (
              <img src={storeLogo} alt={storeName} className="w-8 h-8 rounded-lg object-cover border border-white/10" />
            ) : (
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                {storeName.slice(0, 2).toUpperCase()}
              </div>
            )}
            <Link href={`/store/${slug}`} className="text-base font-bold text-white tracking-tight hover:text-cyan-300 transition-colors">
              {storeName}
            </Link>
          </div>

          <nav className="hidden sm:flex items-center gap-6">
            <Link href={`/store/${slug}`} className="text-sm text-slate-300 hover:text-white transition-colors">
              Home
            </Link>
            <Link href={`/store/${slug}#products`} className="text-sm text-slate-300 hover:text-white transition-colors">
              Products
            </Link>
          </nav>

          <Link
            href={`/store/${slug}/checkout`}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/30 transition-colors text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            Cart
            {cartCount > 0 && (
              <span className="ml-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
