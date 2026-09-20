"use client";

import { useAuth } from "@/components/auth/AuthProvider";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0][0]?.toUpperCase() ?? "U";
  return (parts[0][0]?.toUpperCase() ?? "") + (parts[1][0]?.toUpperCase() ?? "");
}

export default function DashboardHeader() {
  const { profile, profileLoading } = useAuth();
  const fullName = profile?.full_name?.trim();
  const displayName = fullName && fullName.length > 0 ? fullName : "User";
  const initials = getInitials(displayName);

  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Revenue Overview</h1>
        <p className="text-sm text-slate-400 mt-1">
          Monitor your store performance, detect revenue leaks, and track AI-powered recovery actions.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-2 rounded-xl bg-dark-card border border-dark-border text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors w-48 sm:w-64"
          />
        </div>

        <button className="relative p-2 rounded-xl bg-dark-card border border-dark-border text-slate-400 hover:text-white hover:border-cyan-500/30 transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
          </svg>
          <span className="absolute top-2 right-2 w-2 h-2 bg-cyan-400 rounded-full" />
        </button>

        <button className="flex items-center gap-2 p-1 pr-3 rounded-xl bg-dark-card border border-dark-border hover:border-cyan-500/30 transition-colors">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
            {profileLoading ? "..." : initials}
          </div>
          <span className="text-sm text-slate-300 hidden sm:block">
            {profileLoading ? "Loading..." : displayName}
          </span>
        </button>
      </div>
    </header>
  );
}
