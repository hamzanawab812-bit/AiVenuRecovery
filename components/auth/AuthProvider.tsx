"use client";

import { useState, useEffect, createContext, useContext, useCallback } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { getProfileByAuthId, type Profile } from "@/lib/user";

interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<string | null>;
  logout: () => void;
  isLoading: boolean;
  user: { id: string; email?: string } | null;
  profile: Profile | null;
  profileLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const router = useRouter();

  const loadProfile = useCallback(async (authId: string, metadata?: { full_name?: string; email?: string; business_name?: string }) => {
    setProfileLoading(true);
    const userProfile = await getProfileByAuthId(authId);

    if (!userProfile && metadata?.full_name) {
      setProfile({
        auth_id: authId,
        full_name: metadata.full_name,
        business_name: metadata.business_name ?? "",
        email: metadata.email ?? "",
        is_active: true,
      });
      setProfileLoading(false);
      return;
    }

    setProfile(userProfile);
    setProfileLoading(false);
  }, []);

  useEffect(() => {
    let mounted = true;

    const getSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (mounted) {
        setIsAuthenticated(!!session);
        setUser(session?.user ?? null);
        setIsLoading(false);
        if (session?.user) {
          loadProfile(session.user.id, session.user.user_metadata);
        } else {
          setProfileLoading(false);
        }
      }
    };

    getSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setIsAuthenticated(!!session);
        setUser(session?.user ?? null);
        setIsLoading(false);
        if (session?.user) {
          loadProfile(session.user.id, session.user.user_metadata);
        } else {
          setProfile(null);
          setProfileLoading(false);
        }
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router, loadProfile]);

  const login = useCallback(
    async (email: string, password: string): Promise<string | null> => {
      setIsLoading(true);

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setIsLoading(false);
        return error.message;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {
        const userProfile = await getProfileByAuthId(session.user.id);

        if (userProfile && userProfile.is_active === false) {
          await supabase.auth.signOut();
          setIsAuthenticated(false);
          setUser(null);
          setProfile(null);
          setIsLoading(false);
          router.replace("/?error=inactive");
          return "Your account is inactive. Please contact support.";
        }

        setProfile(userProfile);
      }

      setIsAuthenticated(true);
      setIsLoading(false);
      return null;
    },
    [router]
  );

  const logout = useCallback(() => {
    supabase.auth.signOut();
    setIsAuthenticated(false);
    setUser(null);
    setProfile(null);
    router.push("/");
  }, [router]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, isLoading, user, profile, profileLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
