import { supabase } from "./supabase";

export interface Customer {
  id: string;
  store_id: string;
  name: string;
  email: string;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

export async function findCustomerByEmail(storeId: string, email: string): Promise<Customer | null> {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .eq("store_id", storeId)
    .eq("email", email)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Customer;
}

export async function createCustomer(storeId: string, name: string, email: string, phone?: string | null): Promise<Customer | null> {
  const { data, error } = await supabase
    .from("customers")
    .insert({
      store_id: storeId,
      name,
      email,
      phone: phone ?? null,
    })
    .select("*")
    .single();

  if (error || !data) {
    return null;
  }

  return data as Customer;
}

export async function getOrCreateCustomer(storeId: string, name: string, email: string, phone?: string | null): Promise<Customer | null> {
  const existing = await findCustomerByEmail(storeId, email);
  if (existing) {
    return existing;
  }
  return createCustomer(storeId, name, email, phone);
}

export async function getCustomersByStoreId(storeId: string): Promise<Customer[]> {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .eq("store_id", storeId);

  if (error || !data) {
    return [];
  }

  return data as Customer[];
}

export async function getCustomerById(customerId: string): Promise<Customer | null> {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .eq("id", customerId)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Customer;
}
