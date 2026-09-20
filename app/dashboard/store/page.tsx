"use client";

import { useState, useEffect } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { useAuth } from "@/components/auth/AuthProvider";
import {
  getStoreByOwnerId,
  createStore,
  updateStore,
  type Store,
  type CreateStoreResult,
} from "@/lib/store";

export default function DashboardStorePage() {
  const { user, profileLoading } = useAuth();
  const [store, setStore] = useState<Store | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    logo: "",
    hero_title: "",
    hero_description: "",
  });

  useEffect(() => {
    async function loadStore() {
      if (!user?.id || profileLoading) return;
      const storeData = await getStoreByOwnerId(user.id);
      setStore(storeData);
      if (storeData) {
        setForm({
          name: storeData.name,
          slug: storeData.slug,
          description: storeData.description,
          logo: storeData.logo || "",
          hero_title: storeData.hero_title || "",
          hero_description: storeData.hero_description || "",
        });
      }
      setLoading(false);
    }
    loadStore();
  }, [user?.id, profileLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    if (!user?.id) {
      setError("You must be logged in.");
      setSaving(false);
      return;
    }

    if (store) {
      const updated = await updateStore(store.id, form);
      if (updated) {
        setStore(updated);
        setIsEditing(false);
      } else {
        setError("Failed to update store.");
      }
    } else {
      const result: CreateStoreResult = await createStore(user.id, form);
      if (result.store) {
        setStore(result.store);
        setIsEditing(false);
      } else {
        setError(result.error?.message || "Failed to create store.");
      }
    }

    setSaving(false);
  };

  if (loading) {
    return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar activeItem="Store" />
      <div className="md:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
          <p className="text-slate-400">Loading store...</p>
        </div>
      </div>
    </div>
  );
}

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar activeItem="Store" />
        <div className="md:ml-64 min-h-screen">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {store ? "Manage Store" : "Create Store"}
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                {store ? "Manage your store settings and details." : "Set up your store to start adding products and accepting orders."}
              </p>
            </div>

            {!store && !isEditing ? (
              <div className="glow-card p-8 max-w-2xl">
                <h2 className="text-xl font-bold text-white mb-2">Create Your Store</h2>
                <p className="text-sm text-slate-400 mb-6">Set up your store to start adding products and accepting orders.</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Store Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm"
                      placeholder="My Awesome Store"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Slug</label>
                    <input
                      type="text"
                      value={form.slug}
                      onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })}
                      required
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm"
                      placeholder="my-awesome-store"
                    />
                    <p className="text-xs text-slate-500 mt-1">Used in your public store URL.</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
                    <textarea
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm resize-none"
                      placeholder="Tell customers about your store..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Store Logo URL</label>
                    <input
                      type="url"
                      value={form.logo}
                      onChange={(e) => setForm({ ...form, logo: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm"
                      placeholder="https://example.com/logo.png"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Hero Title</label>
                    <input
                      type="text"
                      value={form.hero_title}
                      onChange={(e) => setForm({ ...form, hero_title: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm"
                      placeholder="Welcome to My Store"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Hero Description</label>
                    <textarea
                      value={form.hero_description}
                      onChange={(e) => setForm({ ...form, hero_description: e.target.value })}
                      rows={2}
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm resize-none"
                      placeholder="Discover our latest collection..."
                    />
                  </div>
                  {error && (
                    <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20">
                      <p className="text-sm text-rose-400">{error}</p>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {saving ? "Creating..." : "Create Store"}
                  </button>
                </form>
              </div>
            ) : (
              <div className="glow-card p-8 max-w-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">Store Details</h2>
                  {!isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors"
                    >
                      Edit
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Store Name</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                        className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Slug</label>
                      <input
                        type="text"
                        value={form.slug}
                        onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })}
                        required
                        className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
                      <textarea
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Store Logo URL</label>
                      <input
                        type="url"
                        value={form.logo}
                        onChange={(e) => setForm({ ...form, logo: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Hero Title</label>
                      <input
                        type="text"
                        value={form.hero_title}
                        onChange={(e) => setForm({ ...form, hero_title: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Hero Description</label>
                      <textarea
                        value={form.hero_description}
                        onChange={(e) => setForm({ ...form, hero_description: e.target.value })}
                        rows={2}
                        className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-colors text-sm resize-none"
                      />
                    </div>
                    {error && (
                      <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20">
                        <p className="text-sm text-rose-400">{error}</p>
                      </div>
                    )}
                    <div className="flex items-center gap-3">
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {saving ? "Saving..." : "Save Changes"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditing(false);
                          setError("");
                          if (store) {
                            setForm({
                              name: store.name,
                              slug: store.slug,
                              description: store.description,
                              logo: store.logo || "",
                              hero_title: store.hero_title || "",
                              hero_description: store.hero_description || "",
                            });
                          }
                        }}
                        className="px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Store Name</p>
                      <p className="text-sm text-white">{store?.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Slug</p>
                      <p className="text-sm text-white font-mono">{store?.slug}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Description</p>
                      <p className="text-sm text-slate-300">{store?.description}</p>
                    </div>
                    {store?.logo && (
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Logo</p>
                        <img src={store.logo} alt={store.name} className="w-16 h-16 rounded-lg object-cover border border-white/10" />
                      </div>
                    )}
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Hero Title</p>
                      <p className="text-sm text-white">{store?.hero_title}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Hero Description</p>
                      <p className="text-sm text-slate-300">{store?.hero_description}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Public URL</p>
                      <a href={`/store/${store?.slug}`} className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                        /store/{store?.slug}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
    </div>
  );
}

