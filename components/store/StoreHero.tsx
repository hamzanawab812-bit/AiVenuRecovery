"use client";

interface StoreHeroProps {
  storeName: string;
  heroTitle: string;
  heroDescription: string;
  storeLogo?: string | null;
}

export default function StoreHero({ storeName, heroTitle, heroDescription, storeLogo }: StoreHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-600/5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col items-center text-center">
          {storeLogo && (
            <img src={storeLogo} alt={storeName} className="w-20 h-20 rounded-2xl object-cover border border-white/10 mb-6 shadow-lg shadow-black/20" />
          )}
          {!storeLogo && (
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold mb-6 shadow-lg shadow-cyan-500/20">
              {storeName.slice(0, 2).toUpperCase()}
            </div>
          )}
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">{heroTitle || `Welcome to ${storeName}`}</h1>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mb-8 leading-relaxed">{heroDescription || "Discover our latest collection."}</p>
          <a
            href={`#products`}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20"
          >
            Shop Now
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
