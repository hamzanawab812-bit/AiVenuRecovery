import { supabase } from "./supabase";

export interface Product {
  id: string;
  store_id: string;
  name: string;
  description: string;
  price: number;
  image_url: string | null;
  stock: number;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateProductInput {
  store_id: string;
  name: string;
  description: string;
  price: number;
  image_url?: string | null;
  stock: number;
  active?: boolean;
}

export interface UpdateProductInput {
  name?: string;
  description?: string;
  price?: number;
  image_url?: string | null;
  stock?: number;
  active?: boolean;
}

export async function getProductsByStoreId(storeId: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("store_id", storeId)
    .order("created_at", { ascending: false });

  if (error || !data) {
    return [];
  }

  return data as Product[];
}

export async function getActiveProductsByStoreId(storeId: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("store_id", storeId)
    .eq("active", true)
    .order("created_at", { ascending: false });

  if (error || !data) {
    return [];
  }

  return data as Product[];
}

export async function getProductById(productId: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", productId)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Product;
}

export async function createProduct(input: CreateProductInput): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .insert({
      store_id: input.store_id,
      name: input.name,
      description: input.description,
      price: input.price,
      image_url: input.image_url ?? null,
      stock: input.stock,
      active: input.active ?? true,
    })
    .select("*")
    .single();

  if (error || !data) {
    return null;
  }

  return data as Product;
}

export async function updateProduct(productId: string, input: UpdateProductInput): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .update(input)
    .eq("id", productId)
    .select("*")
    .single();

  if (error || !data) {
    return null;
  }

  return data as Product;
}

export async function deleteProduct(productId: string): Promise<boolean> {
  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", productId);

  return !error;
}

export async function decrementProductStock(productId: string, quantity: number): Promise<boolean> {
  const product = await getProductById(productId);
  if (!product || product.stock < quantity) {
    return false;
  }

  const { error } = await supabase
    .from("products")
    .update({ stock: product.stock - quantity })
    .eq("id", productId);

  return !error;
}

export async function toggleProductActive(productId: string, active: boolean): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .update({ active })
    .eq("id", productId)
    .select("*")
    .single();

  if (error || !data) {
    return null;
  }

  return data as Product;
}
