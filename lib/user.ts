import { supabase } from "./supabase";

export interface Profile {
  auth_id: string;
  full_name: string;
  business_name: string;
  email: string;
  is_active: boolean;
}

export async function getProfileByAuthId(authId: string): Promise<Profile | null> {
  let { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("auth_id", authId)
    .single();

  if (error || !data) {
    const fallback = await supabase
      .from("profiles")
      .select("*")
      .eq("id", authId)
      .single();

    data = fallback.data;
    error = fallback.error;
  }

  if (error || !data) {
    return null;
  }

  return data as Profile;
}
