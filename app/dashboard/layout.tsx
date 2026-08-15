import RequireAuth from "@/components/auth/RequireAuth";
import { CartProvider } from "@/contexts/CartContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <RequireAuth>{children}</RequireAuth>
    </CartProvider>
  );
}
