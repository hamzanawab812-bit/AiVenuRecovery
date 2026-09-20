import { supabase } from "./supabase";

export interface SignUpFormData {
  fullName: string;
  businessName: string;
  email: string;
  password: string;
}

export interface ProfileInsert {
  auth_id: string;
  full_name: string;
  business_name: string;
  email: string;
  is_active: boolean;
}

export interface SignUpError {
  message: string;
  code?: string;
}

export interface SignUpResult {
  user: { id: string; email?: string } | null;
  error: SignUpError | null;
  profileError: SignUpError | null;
}

function normalizeAuthError(authError: any): SignUpError {
  const code = authError?.code;
  const rawMessage: string = authError?.message ?? "Signup failed";

  if (code === "user_already_registered" || rawMessage.toLowerCase().includes("already registered")) {
    return { code, message: "An account with this email already exists." };
  }

  if (rawMessage.toLowerCase().includes("invalid email") || rawMessage.toLowerCase().includes("invalid_email")) {
    return { code, message: "Please enter a valid email address." };
  }

  if (code === "weak_password" || rawMessage.toLowerCase().includes("weak password")) {
    return { code, message: "Password must be at least 8 characters." };
  }

  return { code, message: rawMessage };
}

export async function signUpWithProfile(data: SignUpFormData): Promise<SignUpResult> {
  const { fullName, businessName, email, password } = data;

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        full_name: fullName.trim(),
      },
    },
  });

  if (authError || !authData.user) {
    return {
      user: null,
      error: normalizeAuthError(authError),
      profileError: null,
    };
  }

  const profileData: ProfileInsert = {
    auth_id: authData.user.id,
    full_name: fullName.trim(),
    business_name: businessName.trim(),
    email: email.trim(),
    is_active: true,
  };

  const { error: profileError } = await supabase
    .from("profiles")
    .upsert(profileData, { onConflict: "auth_id" });

  return {
    user: authData.user,
    error: null,
    profileError: profileError ? { message: profileError.message, code: profileError.code } : null,
  };
}
