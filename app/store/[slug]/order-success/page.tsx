"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { getOrderById, getOrderItems, type Order, type OrderItemWithProduct } from "@/lib/orders";
import { getCustomerById } from "@/lib/customers";

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItemWithProduct[]>([]);
  const [customerName, setCustomerName] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrder() {
      if (!orderId) return;
      const orderData = await getOrderById(orderId);
      if (orderData) {
        setOrder(orderData);
        const orderItems = await getOrderItems(orderId);
        setItems(orderItems);
        const customer = await getCustomerById(orderData.customer_id);
        if (customer) {
          setCustomerName(customer.name);
        }
      }
      setLoading(false);
    }
    loadOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <p className="text-slate-400">Loading order...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-4">Order Not Found</h1>
            <p className="text-slate-400 mb-8">We couldn&apos;t find this order.</p>
            <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">Go Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Order Placed Successfully</h1>
          <p className="text-slate-400">Thank you for your order!</p>
        </div>

        <div className="glow-card p-6 sm:p-8 mb-8">
          <h2 className="text-lg font-bold text-white mb-4">Order Details</h2>
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Order ID</span>
              <span className="text-white font-mono">{order.id}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Customer</span>
              <span className="text-white">{customerName}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Status</span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border capitalize">
                {order.status}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Payment</span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border capitalize">
                {order.payment_status}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Total</span>
              <span className="text-white font-bold">
                ${order.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>

        <div className="glow-card p-6 sm:p-8 mb-8">
          <h2 className="text-lg font-bold text-white mb-4">Order Items</h2>
          <div className="space-y-3">
            {items.map((item) => (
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
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
