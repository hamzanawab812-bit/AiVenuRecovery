"use client";

import { useState, useMemo, useEffect } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { useAuth } from "@/components/auth/AuthProvider";
import { type Product, getProductsByStoreId, createProduct, updateProduct, deleteProduct } from "@/lib/products";
import { getStoreByOwnerId, type Store } from "@/lib/store";
import ProductsHeader from "@/components/dashboard/ProductsHeader";
import ProductSearch from "@/components/dashboard/ProductSearch";
import ProductTable from "@/components/dashboard/ProductTable";
import ProductFormModal from "@/components/dashboard/ProductFormModal";
import DeleteProductModal from "@/components/dashboard/DeleteProductModal";

export default function DashboardProductsPage() {
  const { user, profileLoading } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [store, setStore] = useState<Store | null>(null);

  useEffect(() => {
    async function loadStore() {
      if (!user?.id || profileLoading) return;
      const storeData = await getStoreByOwnerId(user.id);
      setStore(storeData);
    }
    loadStore();
  }, [user?.id, profileLoading]);

  useEffect(() => {
    async function loadProducts() {
      if (!store?.id) return;
      const storeProducts = await getProductsByStoreId(store.id);
      setProducts(storeProducts);
    }
    loadProducts();
  }, [store?.id]);

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const query = searchQuery.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
  }, [products, searchQuery]);

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleSave = async (productData: Partial<Product> & { id?: string }) => {
    let currentStoreId = store?.id;

      if (!currentStoreId && user?.id) {
      const storeData = await getStoreByOwnerId(user.id);
      if (!storeData) return;
      currentStoreId = storeData.id;
      setStore(storeData);
    }
    if (!currentStoreId) return;

    if (productData.id) {
      const updated = await updateProduct(productData.id, {
        name: productData.name || "",
        description: productData.description || "",
        price: productData.price || 0,
        image_url: productData.image_url ?? null,
        stock: productData.stock || 0,
        active: productData.active ?? true,
      });
      if (updated) {
        setProducts((prev) =>
          prev.map((p) => (p.id === productData.id ? updated : p))
        );
      }
    } else {
      const created = await createProduct({
        store_id: currentStoreId,
        name: productData.name || "",
        description: productData.description || "",
        price: productData.price || 0,
        image_url: productData.image_url ?? null,
        stock: productData.stock || 0,
        active: productData.active ?? true,
      });
      if (created) {
        setProducts((prev) => [created, ...prev]);
      }
    }
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteClick = (product: Product) => {
    setDeletingProduct(product);
  };

  const handleDeleteConfirm = async () => {
    if (deletingProduct) {
      const success = await deleteProduct(deletingProduct.id);
      if (success) {
        setProducts((prev) => prev.filter((p) => p.id !== deletingProduct.id));
      }
      setDeletingProduct(null);
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar activeItem="Products" />
      <div className="md:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl">
          <ProductsHeader
            title="Products"
            description="Manage your store products."
            productCount={products.length}
            onAddClick={openAddModal}
          />

          <ProductSearch value={searchQuery} onChange={setSearchQuery} />

          <ProductTable
            products={filteredProducts}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
            deletingId={deletingProduct?.id || null}
          />

          <ProductFormModal
            isOpen={modalOpen}
            onClose={() => {
              setModalOpen(false);
              setEditingProduct(null);
            }}
            product={editingProduct}
            onSave={handleSave}
          />

          <DeleteProductModal
            isOpen={!!deletingProduct}
            onClose={() => setDeletingProduct(null)}
            onConfirm={handleDeleteConfirm}
            productName={deletingProduct?.name || ""}
          />
        </div>
      </div>
    </div>
  );
}
