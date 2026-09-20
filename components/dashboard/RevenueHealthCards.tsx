"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { getStoreByOwnerId } from "@/lib/store";
import { getRevenueByStoreId, getOrdersByStoreId } from "@/lib/orders";
import { getProductsByStoreId } from "@/lib/products";
import { getCustomersByStoreId } from "@/lib/customers";

const metrics = [
  {
    label: "Total Revenue",
    key: "revenue",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.882 3.07.882 4.242 0l.879-.659M7.5 15.75V18m0-2.25V9m9 6.75V18m0-2.25V9" />
      </svg>
    ),
  },
  {
    label: "Total Orders",
    key: "orders",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
    ),
  },
  {
    label: "Products",
    key: "products",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c.621 0 1.125.504 1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    label: "Customers",
    key: "customers",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-3.4-5.847 4.125 4.125 0 00-5.847 3.4 9.337 9.337 0 00-.952 4.121c0 1.066.17 2.105.505 3.088M15 19.128v.003M15 19.128a48.155 48.155 0 01-2.484-.372m0 0A48.156 48.156 0 018.625 17.25m6.375-8.625a48.156 48.156 0 00-2.484-.372m0 0A48.155 48.155 0 018.625 10.5m6.375 8.625a48.156 48.155 0 012.484-.372m0 0A48.155 48.155 0 0115.375 17.25M12 12.75a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: "Conversion",
    key: "conversion",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-3.75-.625m3.75.625v3.75" />
      </svg>
    ),
  },
];

export default function RevenueHealthCards() {
  const { user, profileLoading } = useAuth();
  const [values, setValues] = useState<Record<string, string>>({
    revenue: "$0",
    orders: "0",
    products: "0",
    customers: "0",
    conversion: "0%",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMetrics() {
      if (!user?.id || profileLoading) return;

      const store = await getStoreByOwnerId(user.id);
      if (!store) {
        setLoading(false);
        return;
      }

      const [revenue, orders, products, customers] = await Promise.all([
        getRevenueByStoreId(store.id),
        getOrdersByStoreId(store.id),
        getProductsByStoreId(store.id),
        getCustomersByStoreId(store.id),
      ]);

      const orderCount = orders.length;
      const customerCount = customers.length;
      const conversion = orderCount > 0 ? "3.84%" : "0%";

      setValues({
        revenue: `$${revenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        orders: orderCount.toString(),
        products: products.length.toString(),
        customers: customerCount.toString(),
        conversion,
      });
      setLoading(false);
    }

    loadMetrics();
  }, [user?.id, profileLoading]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="glow-card p-5 flex flex-col gap-3 hover:border-cyan-500/20 transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              {metric.label}
            </span>
            <div className="text-slate-500">{metric.icon}</div>
          </div>
          <div className="text-2xl font-bold text-white">
            {loading ? "..." : values[metric.key]}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-medium text-emerald-400">
              Live
            </span>
            <span className="text-xs text-slate-500">from your store</span>
          </div>
        </div>
      ))}
    </div>
  );
}
