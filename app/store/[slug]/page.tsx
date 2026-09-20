"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getStoreBySlug } from "@/lib/store";
import { type Store } from "@/lib/store";
import { getActiveProductsByStoreId } from "@/lib/products";
import StoreNavbar from "@/components/store/StoreNavbar";
import StoreHero from "@/components/store/StoreHero";
import ProductCard from "@/components/store/ProductCard";
import StoreFooter from "@/components/store/StoreFooter";
import { useCart } from "@/contexts/CartContext";

export default function StorePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Awaited<ReturnType<typeof getActiveProductsByStoreId>>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { cartCount } = useCart();

  useEffect(() => {
    async function loadStore() {
      try {
        const storeData = await getStoreBySlug(slug);
        if (storeData) {
          setStore(storeData);
          const storeProducts = await getActiveProductsByStoreId(storeData.id);
          setProducts(storeProducts);
        } else {
          setStore(null);
        }
      } catch (err: any) {
        setError(err?.message || "An error occurred while loading the store.");
        setStore(null);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }

    loadStore();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <p className="text-slate-400">Loading store...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!store) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-4">Store Not Found</h1>
            <p className="text-slate-400 mb-8">The store you&apos;re looking for doesn&apos;t exist.</p>
                    <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">Go Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <StoreNavbar storeName={store.name} storeLogo={store.logo} slug={store.slug} />
      <StoreHero
        storeName={store.name}
        heroTitle={store.hero_title}
        heroDescription={store.hero_description}
        storeLogo={store.logo}
      />

      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Products</h2>
          <a
            href={`/store/${slug}/checkout`}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            Cart {cartCount > 0 && `(${cartCount})`}
          </a>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-500">No products available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                image_url={product.image_url}
                stock={product.stock}
                active={product.active}
                slug={slug}
              />
            ))}
          </div>
        )}
      </section>

      <StoreFooter storeName={store.name} />
    </div>
  );
}
