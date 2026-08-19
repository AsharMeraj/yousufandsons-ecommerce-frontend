'use client';

import { useEffect, useState } from 'react';
import { useAdminAuth } from '@/lib/useAdminAuth';
import { api } from '@/lib/api';
import { Product, Category } from '@/lib/types';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import Modal from '../Modal';
import ProductForm from '../ProductForm';
import ConfirmDialog from '../ConfirmDialog';

export default function AdminProductsPage() {
  const { token } = useAdminAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  function loadProducts() {
    api.getProducts().then(setProducts).finally(() => setLoading(false));
  }

  useEffect(() => {
    loadProducts();
    api.getCategories().then(setCategories);
  }, []);

  function openAddModal() {
    setEditingProduct(null);
    setModalOpen(true);
  }

  function openEditModal(product: Product) {
    setEditingProduct(product);
    setModalOpen(true);
  }

  function handleSuccess() {
    setModalOpen(false);
    loadProducts();
  }

  function requestDelete(id: string) {
    setDeleteTargetId(id);
  }

  async function confirmDelete() {
    if (!token || !deleteTargetId) return;
    await api.deleteProduct(deleteTargetId, token);
    setProducts((prev) => prev.filter((p) => p.id !== deleteTargetId));
    setDeleteTargetId(null);
  }

  if (!token) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
          Products
        </h1>
        <button
          onClick={openAddModal}
          className="clay-button px-5 py-2.5 text-white text-sm font-medium flex items-center gap-2 cursor-pointer"
        >
          <Plus size={16} /> Add product
        </button>
      </div>

      {loading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Loading...</p>
      ) : products.length === 0 ? (
        <p style={{ color: 'var(--color-text-muted)' }}>No products yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {products.map((product) => (
            <div key={product.id} className="clay-card p-4 flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0"
                style={{ background: 'var(--color-primary-soft)' }}
              >
                {product.imageUrl && (
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate" style={{ color: 'var(--color-text)' }}>
                  {product.name}
                </p>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  Rs. {product.price} · {product.stock} in stock
                </p>
              </div>
              <button
                onClick={() => openEditModal(product)}
                className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                style={{ background: 'var(--color-primary-soft)' }}
              >
                <Pencil size={14} style={{ color: 'var(--color-primary)' }} />
              </button>
              <button
                onClick={() => requestDelete(product.id)}
                className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                style={{ background: '#fbe4e4' }}
              >
                <Trash2 size={14} style={{ color: '#c0392b' }} />
              </button>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTargetId}
        title="Deactivate product?"
        message="This product will be hidden from the storefront. This can be reversed later if needed."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingProduct ? 'Edit product' : 'Add product'}
      >
        <ProductForm
          token={token}
          categories={categories}
          initialData={editingProduct || undefined}
          onSuccess={handleSuccess}
        />
      </Modal>
    </div>
  );
}