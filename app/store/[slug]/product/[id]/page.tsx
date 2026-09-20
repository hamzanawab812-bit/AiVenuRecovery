"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getStoreBySlug } from "@/lib/store";
import { type Store } from "@/lib/store";
import { getProductById } from "@/lib/products";
import StoreNavbar from "@/components/store/StoreNavbar";
import StoreFooter from "@/components/store/StoreFooter";
import { useCart } from "@/contexts/CartContext";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const productId = params.id as string;
  const [store, setStore] = useState<Store | null>(null);
  const [product, setProduct] = useState<Awaited<ReturnType<typeof getProductById>>>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart, cartCount } = useCart();

  useEffect(() => {
    async function loadData() {
      const storeData = await getStoreBySlug(slug);
      setStore(storeData);

      if (!storeData) {
        setProduct(null);
        setLoading(false);
        return;
      }

      try {
        const productData = await getProductById(productId);

        if (!productData || productData.store_id !== storeData.id || !productData.active) {
          setProduct(null);
        } else {
          setProduct(productData);
        }
      } catch {
        setProduct(null);
      }

      setLoading(false);
    }

    loadData();
  }, [slug, productId]);

  const handleAddToCart = () => {
    if (!product || product.stock <= 0 || !product.active) return;
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <p className="text-slate-400">Loading product...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!store || !product) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-4">Product Not Found</h1>
            <p className="text-slate-400 mb-8">The product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
            <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">Go Home</Link>
          </div>
        </div>
      </div>
    );
  }

  const stockColor = product.stock > 0 ? "text-emerald-400" : "text-rose-400";
  const stockText = product.active
    ? product.stock > 0
      ? "In Stock"
      : "Out of Stock"
    : "Unavailable";

  return (
    <div className="min-h-screen bg-background">
      <StoreNavbar storeName={store.name} storeLogo={store.logo} slug={store.slug} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <Link
            href={`/store/${slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/30 transition-colors text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to Store
          </Link>
        </div>

        <div className="glow-card p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-dark-border flex items-center justify-center">
              {product.image_url ? (
                <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <svg className="w-32 h-32 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c.621 0 1.125.504 1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>
              )}
            </div>

            <div className="flex flex-col">
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">{product.name}</h1>

              <p className="text-3xl font-bold text-white mb-6">
                ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>

              <div className="flex items-center gap-2 mb-6">
                <span className={`text-sm font-medium ${stockColor}`}>{stockText}</span>
                <span className="w-1 h-1 rounded-full bg-slate-600" />
                <span className="text-sm text-slate-400">
                  {product.active && product.stock > 0 ? "Ready to ship" : product.stock <= 0 ? "Currently unavailable" : "Not available"}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-8">{product.description}</p>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-medium text-slate-300">Quantity</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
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
                    onClick={() => setQuantity((q) => q + 1)}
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
                  disabled={!product.active || product.stock <= 0}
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

                <Link
                  href={`/store/${slug}`}
                  className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors text-center"
                >
                  Back to Store
                </Link>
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
      </div>

      <StoreFooter storeName={store.name} />
    </div>
  );
}
