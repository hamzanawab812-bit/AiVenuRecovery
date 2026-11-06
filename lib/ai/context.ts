import "server-only";

// Minimal structural type to accept the untyped Supabase client used in this project.
type SB = {
  from: (table: string) => {
    select: (s: string) => any; // eslint-disable-line @typescript-eslint/no-explicit-any
    [k: string]: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};

export type AIContext = {
  store: Record<string, unknown> | null;
  customers: Record<string, unknown>[];
  orders: Record<string, unknown>[];
  orderItems: Record<string, unknown>[];
  products: Record<string, unknown>[];
  metrics: Record<string, unknown>;
  limitations: string[];
};

export type AIContextResult = AIContext | { error: string };

export async function buildAIContext(
  supabase: SB,
  userId: string,
): Promise<AIContextResult> {
  const { data: store, error: storeErr } = await supabase
    .from("stores")
    .select("*")
    .eq("owner_id", userId)
    .maybeSingle();

  if (storeErr) {
    return { error: "Failed to load store data." };
  }
  if (!store) {
    return { error: "No store found for this account." };
  }

  const storeId = store.id as string;
  const [customersRes, ordersRes, productsRes] = await Promise.all([
    supabase.from("customers").select("*").eq("store_id", storeId).limit(200),
    supabase
      .from("orders")
      .select("*")
      .eq("store_id", storeId)
      .order("created_at", { ascending: false })
      .limit(200),
    supabase.from("products").select("*").eq("store_id", storeId).limit(200),
  ]);

  const customers = (customersRes.data ?? []) as Record<string, unknown>[];
  const orders = (ordersRes.data ?? []) as Record<string, unknown>[];
  const products = (productsRes.data ?? []) as Record<string, unknown>[];

  let orderItems: Record<string, unknown>[] = [];
  if (orders.length > 0) {
    const orderIds = orders.map((o) => (o as Record<string, unknown>).id as string).slice(0, 100);
    const { data } = await supabase
      .from("order_items")
      .select("*, products(name)")
      .in("order_id", orderIds);
    orderItems = (data ?? []) as Record<string, unknown>[];
  }

  const totalRevenue = orders.reduce(
    (s: number, o: Record<string, unknown>) => s + (Number(o.total) || 0),
    0,
  );
  const byStatus: Record<string, number> = {};
  const byPayment: Record<string, number> = {};
  for (const o of orders) {
    const st = String(o.status || "unknown");
    const ps = String(o.payment_status || "unknown");
    byStatus[st] = (byStatus[st] || 0) + 1;
    byPayment[ps] = (byPayment[ps] || 0) + 1;
  }

  const limitations: string[] = [];
  if (!orders.some((o) => o.status === "failed" || o.status === "abandoned")) {
    limitations.push(
      "Order status values in the database do not currently include explicit 'failed' or 'abandoned' states; analysis of failed/abandoned orders is limited to available statuses and payment signals.",
    );
  }
  limitations.push(
    "No cart/checkout session abandonment tracking table is present in the schema; cart abandonment analysis is inferential only.",
  );
  limitations.push(
    "No customer feedback/support conversation tables are present in the schema.",
  );

  return {
    store: {
      id: store.id,
      name: store.name,
      slug: store.slug,
      description: store.description,
    },
    customers,
    orders,
    orderItems,
    products,
    metrics: {
      customerCount: customers.length,
      orderCount: orders.length,
      productCount: products.length,
      totalRevenue,
      ordersByStatus: byStatus,
      ordersByPaymentStatus: byPayment,
    },
    limitations,
  };
}

export function contextToPrompt(ctx: AIContext): string {
  return JSON.stringify(
    {
      store: ctx.store,
      metrics: ctx.metrics,
      customers: ctx.customers.map((c) => ({
        id: c.id,
        name: c.name,
        email: c.email,
        created_at: c.created_at,
      })),
      orders: ctx.orders.map((o) => ({
        id: o.id,
        customer_id: o.customer_id,
        status: o.status,
        payment_status: o.payment_status,
        subtotal: o.subtotal,
        shipping: o.shipping,
        total: o.total,
        created_at: o.created_at,
      })),
      orderItems: ctx.orderItems.map((i) => {
        const prod = i.products as { name?: string } | null | undefined;
        return {
          order_id: i.order_id,
          product_name: prod?.name ?? null,
          quantity: i.quantity,
          unit_price: i.unit_price,
          total: i.total,
        };
      }),
      products: ctx.products.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        stock: p.stock,
        active: p.active,
      })),
      dataLimitations: ctx.limitations,
    },
    null,
    2,
  );
}
