"use client";

interface StoreFooterProps {
  storeName: string;
}

export default function StoreFooter({ storeName }: StoreFooterProps) {
  return (
    <footer className="border-t border-white/5 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-[10px] font-bold">
              {storeName.slice(0, 2).toUpperCase()}
            </div>
            <span className="text-sm font-semibold text-white">{storeName}</span>
          </div>
          <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} {storeName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
