import { supabase } from "./supabase";

export interface Store {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  description: string;
  logo: string | null;
  hero_title: string;
  hero_description: string;
  created_at: string;
  updated_at: string;
}

export interface CreateStoreInput {
  name: string;
  slug: string;
  description: string;
  logo?: string | null;
  hero_title?: string;
  hero_description?: string;
}

export interface CreateStoreResult {
  store: Store | null;
  error: { message: string; code?: string; details?: string; hint?: string } | null;
}

export interface SupabaseError {
  message: string;
  code?: string;
  details?: string;
  hint?: string;
}

export async function getStoreByOwnerId(ownerId: string): Promise<Store | null> {
  const { data, error } = await supabase
    .from("stores")
    .select("*")
    .eq("owner_id", ownerId)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Store;
}

export async function getStoreBySlug(slug: string): Promise<Store | null> {
  const { data, error } = await supabase
    .from("stores")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Store;
}

export async function createStore(ownerId: string, input: CreateStoreInput): Promise<CreateStoreResult> {
  const { data, error } = await supabase
    .from("stores")
    .insert({
      owner_id: ownerId,
      name: input.name,
      slug: input.slug,
      description: input.description,
      logo: input.logo || null,
      hero_title: input.hero_title || `Welcome to ${input.name}`,
      hero_description: input.hero_description || "Discover our latest collection.",
    })
    .select("*")
    .single();

  if (error || !data) {
    const supabaseError: SupabaseError = {
      message: error?.message || "Unknown error",
      code: error?.code,
      details: error?.details,
      hint: error?.hint,
    };

    return {
      store: null,
      error: supabaseError,
    };
  }

  return { store: data as Store, error: null };
}

export async function updateStore(storeId: string, input: Partial<CreateStoreInput>): Promise<Store | null> {
  const { data, error } = await supabase
    .from("stores")
    .update({
      ...input,
      logo: input.logo || null,
    })
    .eq("id", storeId)
    .select("*")
    .single();

  if (error || !data) {
    return null;
  }

  return data as Store;
}
