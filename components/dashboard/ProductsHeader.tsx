"use client";

interface ProductsHeaderProps {
  title: string;
  description: string;
  productCount: number;
  onAddClick: () => void;
}

export default function ProductsHeader({ title, description, productCount, onAddClick }: ProductsHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{title}</h1>
        <p className="text-sm text-slate-400 mt-1">
          {description} {productCount > 0 && <span className="text-slate-500">({productCount} {productCount === 1 ? "product" : "products"})</span>}
        </p>
      </div>
      <button
        onClick={onAddClick}
        className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 flex items-center gap-2 self-start sm:self-auto"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Add Product
      </button>
    </div>
  );
}
