import { supabase } from "@/lib/supabase";

export async function getAccessToken(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}

export async function callAI<T = unknown>(
  path: string,
  body?: unknown,
): Promise<{ data?: T; error?: string }> {
  const token = await getAccessToken();
  if (!token) return { error: "You must be signed in." };

  const res = await fetch(path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body ?? {}),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { error: (json as { error?: string }).error || "Request failed." };
  }
  return { data: json as T };
}
