"use client";

import { useEffect, useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { useAuth } from "@/components/auth/AuthProvider";
import { getStoreByOwnerId, type Store } from "@/lib/store";
import { getCustomersByStoreId, type Customer } from "@/lib/customers";

export default function CustomersPage() {
  const { user, profileLoading } = useAuth();

  const [store, setStore] = useState<Store | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  // Get current user's store
  useEffect(() => {
    async function loadStore() {
      if (!user?.id || profileLoading) return;

      const storeData = await getStoreByOwnerId(user.id);
      setStore(storeData);
    }

    loadStore();
  }, [user?.id, profileLoading]);

  // Get customers for this store
  useEffect(() => {
    async function loadCustomers() {
      if (!store?.id) return;

      setLoading(true);

      const storeCustomers = await getCustomersByStoreId(store.id);

      setCustomers(storeCustomers);
      setLoading(false);
    }

    loadCustomers();
  }, [store?.id]);

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar activeItem="Customers" />

      <div className="md:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">

          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Customers</h1>
            <p className="text-sm text-slate-400 mt-1">
              Manage your store customers.
              {customers.length > 0 && (
                <span className="text-slate-500"> ({customers.length} {customers.length === 1 ? "customer" : "customers"})</span>
              )}
            </p>
          </div>

          <div className="glow-card overflow-hidden">
            {loading ? (
              <div className="p-12 text-center">
                <p className="text-slate-400">Loading customers...</p>
              </div>
            ) : customers.length === 0 ? (
              <div className="p-12 text-center">
                <svg className="w-12 h-12 text-slate-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5m-9-6a4 4 0 11-8 0 4 4 0 018 0zm0 0V9a4 4 0 10-8 0v5m4 1h.01M15.5 5.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
                <p className="text-slate-500 mb-4">No customers found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Name</th>
                      <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Email</th>
                      <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Phone</th>
                      <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Created</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/5">
                    {customers.map((customer) => (
                      <tr
                        key={customer.id}
                        className="hover:bg-white/5 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <span className="text-sm font-medium text-white">
                            {customer.name}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <span className="text-sm text-slate-300">
                            {customer.email}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <span className="text-sm text-slate-300">
                            {customer.phone || "—"}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <span className="text-sm text-slate-300">
                            {new Date(customer.created_at).toLocaleDateString()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}