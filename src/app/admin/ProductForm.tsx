'use client';

import { useState } from 'react';
import { api } from '@/lib/api';
import { Product, Category } from '@/lib/types';
import { Upload } from 'lucide-react';

export default function ProductForm({
  token,
  categories,
  initialData,
  onSuccess,
}: {
  token: string;
  categories: Category[];
  initialData?: Product;
  onSuccess: () => void;
}) {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    slug: initialData?.slug || '',
    description: initialData?.description || '',
    price: initialData?.price || '',
    stock: initialData?.stock ?? 0,
    categoryId: initialData?.categoryId || '',
    imageUrl: initialData?.imageUrl || '',
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await api.uploadImage(file, token);
      setForm((f) => ({ ...f, imageUrl: url }));
    } catch (err: any) {
      setError('Image upload failed');
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const payload = {
      ...form,
      stock: Number(form.stock),
      categoryId: form.categoryId || undefined,
      imageUrl: form.imageUrl || undefined,
      description: form.description || undefined,
    };

    try {
      if (initialData) {
        await api.updateProduct(initialData.id, payload, token);
      } else {
        await api.createProduct(payload, token);
      }
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  }

  const labelStyle = { color: 'var(--color-text-muted)' };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="text-xs mb-1 block" style={labelStyle}>
          Product image
        </label>
        <div className="flex items-center gap-4">
          <div
            className="w-20 h-20 rounded-2xl overflow-hidden flex items-center justify-center flex-shrink-0"
            style={{ background: 'var(--color-primary-soft)' }}
          >
            {form.imageUrl ? (
              <img src={form.imageUrl} alt="" className="w-full h-full object-cover" />
            ) : (
              <Upload size={20} style={{ color: 'var(--color-primary)' }} />
            )}
          </div>
          <label className="clay-card px-4 py-2 text-sm cursor-pointer">
            {uploading ? 'Uploading...' : 'Choose image'}
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        </div>
      </div>

      <div>
        <label className="text-xs mb-1 block" style={labelStyle}>
          Product name
        </label>
        <input
          name="name"
          placeholder="e.g. Plastic Storage Box"
          value={form.name}
          onChange={handleChange}
          required
          className="clay-card px-4 py-3 outline-none w-full"
        />
      </div>

      <div>
        <label className="text-xs mb-1 block" style={labelStyle}>
          Slug (used in the product URL)
        </label>
        <input
          name="slug"
          placeholder="e.g. plastic-storage-box"
          value={form.slug}
          onChange={handleChange}
          required
          className="clay-card px-4 py-3 outline-none w-full"
        />
      </div>

      <div>
        <label className="text-xs mb-1 block" style={labelStyle}>
          Description
        </label>
        <textarea
          name="description"
          placeholder="Short description shown on the product page"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className="clay-card px-4 py-3 outline-none resize-none w-full"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs mb-1 block" style={labelStyle}>
            Price (Rs.)
          </label>
          <input
            name="price"
            placeholder="e.g. 499.00"
            value={form.price}
            onChange={handleChange}
            required
            className="clay-card px-4 py-3 outline-none w-full"
          />
        </div>
        <div>
          <label className="text-xs mb-1 block" style={labelStyle}>
            Stock quantity
          </label>
          <input
            name="stock"
            type="number"
            placeholder="e.g. 50"
            value={form.stock}
            onChange={handleChange}
            required
            className="clay-card px-4 py-3 outline-none w-full"
          />
        </div>
      </div>

      <div>
        <label className="text-xs mb-1 block" style={labelStyle}>
          Category
        </label>
        <select
          name="categoryId"
          value={form.categoryId}
          onChange={handleChange}
          className="clay-card px-4 py-3 outline-none w-full"
        >
          <option value="">No category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="clay-button py-3 text-white font-medium cursor-pointer disabled:opacity-50 mt-2"
      >
        {saving ? 'Saving...' : initialData ? 'Update product' : 'Create product'}
      </button>
    </form>
  );
}