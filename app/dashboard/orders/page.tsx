"use client";

import { useState, useEffect } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { useAuth } from "@/components/auth/AuthProvider";
import { getStoreByOwnerId } from "@/lib/store";
import { getOrdersByStoreId, getOrderItems } from "@/lib/orders";
import { type Store } from "@/lib/store";
import { type Order, type OrderItemWithProduct } from "@/lib/orders";

export default function DashboardOrdersPage() {
  const { user, profileLoading } = useAuth();
  const [store, setStore] = useState<Store | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItemWithProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [itemsLoading, setItemsLoading] = useState(false);

  useEffect(() => {
    async function loadData() {
      if (!user?.id || profileLoading) return;
      const storeData = await getStoreByOwnerId(user.id);
      setStore(storeData);
      if (storeData) {
        const storeOrders = await getOrdersByStoreId(storeData.id);
        setOrders(storeOrders);
      }
      setLoading(false);
    }
    loadData();
  }, [user?.id, profileLoading]);

  const handleSelectOrder = async (orderId: string) => {
    setSelectedOrderId(orderId);
    setItemsLoading(true);
    const items = await getOrderItems(orderId);
    setOrderItems(items);
    setItemsLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardSidebar activeItem="Orders" />
        <div className="md:ml-64 min-h-screen">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
            <p className="text-slate-400">Loading orders...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!store) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardSidebar activeItem="Orders" />
        <div className="md:ml-64 min-h-screen">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">Orders</h1>
            <p className="text-slate-400">You need to create a store before viewing orders.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar activeItem="Orders" />
      <div className="md:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Orders</h1>
            <p className="text-sm text-slate-400 mt-1">View and manage customer orders.</p>
          </div>

          {orders.length === 0 ? (
            <div className="glow-card p-12 text-center">
              <p className="text-slate-500">No orders yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="glow-card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/5">
                          <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Order ID</th>
                          <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Status</th>
                          <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Payment</th>
                          <th className="text-right text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Total</th>
                          <th className="text-right text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {orders.map((order) => (
                          <tr
                            key={order.id}
                            onClick={() => handleSelectOrder(order.id)}
                            className={`cursor-pointer hover:bg-white/5 transition-colors ${
                              selectedOrderId === order.id ? "bg-cyan-500/5" : ""
                            }`}
                          >
                            <td className="px-6 py-4">
                              <span className="text-sm text-white font-mono">{order.id.slice(0, 8)}...</span>
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border capitalize">
                                {order.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border capitalize">
                                {order.payment_status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <span className="text-sm text-white font-medium">
                                ${order.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <span className="text-sm text-slate-400">
                                {new Date(order.created_at).toLocaleDateString()}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="glow-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Order Details</h3>
                  {!selectedOrderId ? (
                    <p className="text-sm text-slate-500">Select an order to view details.</p>
                  ) : itemsLoading ? (
                    <p className="text-sm text-slate-400">Loading items...</p>
                  ) : (
                    <div className="space-y-3">
                      {orderItems.map((item) => (
                        <div key={item.id} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                          <div>
                            <p className="text-sm font-medium text-white">{item.products?.name || "Product"}</p>
                            <p className="text-xs text-slate-500">Qty: {item.quantity} x ${item.unit_price.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
                          </div>
                          <p className="text-sm font-medium text-white">
                            ${item.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </p>
                        </div>
                      ))}
                      {orderItems.length === 0 && (
                        <p className="text-sm text-slate-500">No items found.</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
