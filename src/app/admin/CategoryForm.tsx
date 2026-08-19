'use client';

import { useState } from 'react';
import { api } from '@/lib/api';
import { Category } from '@/lib/types';

export default function CategoryForm({
  token,
  initialData,
  onSuccess,
}: {
  token: string;
  initialData?: Category;
  onSuccess: () => void;
}) {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    slug: initialData?.slug || '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      if (initialData) {
        await api.updateCategory(initialData.id, form, token);
      } else {
        await api.createCategory(form, token);
      }
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to save category');
    } finally {
      setSaving(false);
    }
  }

  const labelStyle = { color: 'var(--color-text-muted)' };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="text-xs mb-1 block" style={labelStyle}>Category name</label>
        <input
          name="name"
          placeholder="e.g. Kitchenware"
          value={form.name}
          onChange={handleChange}
          required
          className="clay-card px-4 py-3 outline-none w-full"
        />
      </div>
      <div>
        <label className="text-xs mb-1 block" style={labelStyle}>Slug</label>
        <input
          name="slug"
          placeholder="e.g. kitchenware"
          value={form.slug}
          onChange={handleChange}
          required
          className="clay-card px-4 py-3 outline-none w-full"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="clay-button py-3 text-white font-medium cursor-pointer disabled:opacity-50 mt-2"
      >
        {saving ? 'Saving...' : initialData ? 'Update category' : 'Create category'}
      </button>
    </form>
  );
}