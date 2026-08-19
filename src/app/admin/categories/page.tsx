'use client';

import { useEffect, useState } from 'react';
import { useAdminAuth } from '@/lib/useAdminAuth';
import { api } from '@/lib/api';
import { Category } from '@/lib/types';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import Modal from '../Modal';
import CategoryForm from '../CategoryForm';
import ConfirmDialog from '../ConfirmDialog';

export default function AdminCategoriesPage() {
  const { token } = useAdminAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  function loadCategories() {
    api.getCategories().then(setCategories).finally(() => setLoading(false));
  }

  useEffect(() => {
    loadCategories();
  }, []);

  function openAddModal() {
    setEditingCategory(null);
    setModalOpen(true);
  }

  function openEditModal(category: Category) {
    setEditingCategory(category);
    setModalOpen(true);
  }

  function handleSuccess() {
    setModalOpen(false);
    loadCategories();
  }

  function requestDelete(id: string) {
    setDeleteTargetId(id);
  }

  async function confirmDelete() {
    if (!token || !deleteTargetId) return;
    await api.deleteCategory(deleteTargetId, token);
    setCategories((prev) => prev.filter((c) => c.id !== deleteTargetId));
    setDeleteTargetId(null);
  }

  if (!token) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
          Categories
        </h1>
        <button
          onClick={openAddModal}
          className="clay-button px-5 py-2.5 text-white text-sm font-medium flex items-center gap-2 cursor-pointer"
        >
          <Plus size={16} /> Add category
        </button>
      </div>

      {loading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Loading...</p>
      ) : categories.length === 0 ? (
        <p style={{ color: 'var(--color-text-muted)' }}>No categories yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {categories.map((category) => (
            <div key={category.id} className="clay-card p-4 flex items-center gap-4">
              <div className="flex-1">
                <p className="font-medium" style={{ color: 'var(--color-text)' }}>{category.name}</p>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>/{category.slug}</p>
              </div>
              <button
                onClick={() => openEditModal(category)}
                className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                style={{ background: 'var(--color-primary-soft)' }}
              >
                <Pencil size={14} style={{ color: 'var(--color-primary)' }} />
              </button>
              <button
                onClick={() => requestDelete(category.id)}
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
        title="Delete category?"
        message="Products in this category will become uncategorized, not deleted."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCategory ? 'Edit category' : 'Add category'}
      >
        <CategoryForm token={token} initialData={editingCategory || undefined} onSuccess={handleSuccess} />
      </Modal>
    </div>
  );
}