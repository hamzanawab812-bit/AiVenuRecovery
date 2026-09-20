"use client";

import { CartProvider } from "@/contexts/CartContext";
import RequireAuth from "@/components/auth/RequireAuth";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <RequireAuth>{children}</RequireAuth>
    </CartProvider>
  );
}
