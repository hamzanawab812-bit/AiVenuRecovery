import { supabase } from "./supabase";

export interface OrderItem {
  product_id: string;
  quantity: number;
  unit_price: number;
  total: number;
}

export interface OrderItemWithProduct extends OrderItem {
  id: string;
  order_id: string;
  products: {
    name: string;
  } | null;
}

export interface CreateOrderInput {
  store_id: string;
  customer_id: string;
  items: OrderItem[];
  shipping?: number;
}

export interface Order {
  id: string;
  store_id: string;
  customer_id: string;
  status: string;
  payment_status: string;
  subtotal: number;
  shipping: number;
  total: number;
  created_at: string;
  updated_at: string;
}

export async function createOrder(input: CreateOrderInput): Promise<Order | null> {
  const subtotal = input.items.reduce((sum, item) => sum + item.total, 0);
  const shipping = input.shipping ?? 0;
  const total = subtotal + shipping;

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      store_id: input.store_id,
      customer_id: input.customer_id,
      status: "pending",
      payment_status: "simulated",
      subtotal,
      shipping,
      total,
    })
    .select("*")
    .single();

  if (orderError || !order) {
    return null;
  }

  const orderItems = input.items.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    quantity: item.quantity,
    unit_price: item.unit_price,
    total: item.total,
  }));

  const { error: itemsError } = await supabase
    .from("order_items")
    .insert(orderItems);

  if (itemsError) {
    await supabase.from("orders").delete().eq("id", order.id);
    return null;
  }

  return order as Order;
}

export async function getOrdersByStoreId(storeId: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("store_id", storeId)
    .order("created_at", { ascending: false });

  if (error || !data) {
    return [];
  }

  return data as Order[];
}

export async function getOrderById(orderId: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", orderId)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Order;
}

export async function getOrderItems(orderId: string): Promise<OrderItemWithProduct[]> {
  const { data, error } = await supabase
    .from("order_items")
    .select("*, products(name)")
    .eq("order_id", orderId);

  if (error || !data) {
    return [];
  }

  return data as OrderItemWithProduct[];
}

export async function getRevenueByStoreId(storeId: string): Promise<number> {
  const { data, error } = await supabase
    .from("orders")
    .select("total")
    .eq("store_id", storeId)
    .eq("payment_status", "simulated");

  if (error || !data) {
    return 0;
  }

  return data.reduce((sum, order) => sum + (order.total || 0), 0);
}
