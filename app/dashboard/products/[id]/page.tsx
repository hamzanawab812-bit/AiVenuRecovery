"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import ProductDetail from "@/components/products/ProductDetail";
import CartIndicator from "@/components/products/CartIndicator";
import { getProductById } from "@/lib/products";
import { getStoreByOwnerId } from "@/lib/store";

export default function ProductDetailPage() {
  const params = useParams();
  const { id } = params as { id: string };
  const { user, profileLoading } = useAuth();
  const [product, setProduct] = useState<Awaited<ReturnType<typeof getProductById>>>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      if (!user?.id || profileLoading) return;
      const store = await getStoreByOwnerId(user.id);
      if (!store) {
        setLoading(false);
        return;
      }
      const productData = await getProductById(id);
      if (productData && productData.store_id === store.id) {
        setProduct(productData);
      }
      setLoading(false);
    }
    loadProduct();
  }, [id, user?.id, profileLoading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardSidebar activeItem="Products" />
        <div className="md:ml-64 min-h-screen">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
            <p className="text-slate-400">Loading product...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardSidebar activeItem="Products" />
        <div className="md:ml-64 min-h-screen">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
            <div className="flex items-center gap-4 mb-8">
              <Link
                href="/dashboard/products"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/30 transition-colors text-sm font-medium"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back to Products
              </Link>
            </div>

            <div className="glow-card p-12 text-center">
              <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
              <h2 className="text-xl font-bold text-white mb-2">Product Not Found</h2>
              <p className="text-sm text-slate-400 mb-6">
                The product you&apos;re looking for doesn&apos;t exist or has been removed.
              </p>
              <Link
                href="/dashboard/products"
                className="inline-flex px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar activeItem="Products" />

      <div className="md:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard/products"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/30 transition-colors text-sm font-medium"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back to Products
              </Link>
            </div>

            <CartIndicator />
          </div>

          <ProductDetail product={product} />
        </div>
      </div>
    </div>
  );
}
