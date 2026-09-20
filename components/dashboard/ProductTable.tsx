"use client";

import { type Product } from "@/lib/products";
import ProductRow from "./ProductRow";

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  deletingId: string | null;
}

export default function ProductTable({ products, onEdit, onDelete, deletingId }: ProductTableProps) {
  if (products.length === 0) {
    return (
      <div className="glow-card p-12 text-center">
        <svg className="w-12 h-12 text-slate-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
        <p className="text-slate-500 mb-4">No products found.</p>
      </div>
    );
  }

  return (
    <div className="glow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Product</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Price</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Stock</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Status</th>
              <th className="text-right text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {products.map((product) => (
              <ProductRow
                key={product.id}
                product={product}
                onEdit={onEdit}
                onDelete={onDelete}
                isDeleting={deletingId === product.id}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
