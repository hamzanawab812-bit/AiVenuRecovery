import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { NextRequest } from "next/server";

export type AuthedContext = {
  userId: string;
  supabase: SupabaseClient;
};

function getEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`${name} is not configured on the server.`);
  return v;
}

export async function requireAuthenticatedStoreOwner(
  req: NextRequest,
): Promise<AuthedContext | { error: string; status: number }> {
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) {
    return { error: "Missing or invalid authorization token.", status: 401 };
  }

  const url = getEnv("NEXT_PUBLIC_SUPABASE_URL");
  const anon = getEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");

  // Validate the token
  const verifier = createClient(url, anon);
  const { data: userData, error: userError } = await verifier.auth.getUser(token);
  if (userError || !userData?.user) {
    return { error: "Unauthorized.", status: 401 };
  }

  // RLS-respecting client using the user's JWT
  const supabase = createClient(url, anon, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return { userId: userData.user.id, supabase };
}
