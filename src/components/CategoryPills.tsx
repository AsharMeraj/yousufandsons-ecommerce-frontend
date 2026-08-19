'use client';

import { Category } from '@/lib/types';

export default function CategoryPills({
  categories,
  active,
  onSelect,
}: {
  categories: Category[];
  active: string | null;
  onSelect: (slug: string | null) => void;
}) {
  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 mb-8">
      <button
        onClick={() => onSelect(null)}
        className="clay-card px-5 py-2 text-sm whitespace-nowrap shrink-0 cursor-pointer"
        style={{
          background: active === null ? 'var(--color-primary)' : 'var(--color-surface)',
          color: active === null ? 'white' : 'var(--color-text)',
        }}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.slug)}
          className="clay-card px-5 py-2 text-sm whitespace-nowrap shrink-0 cursor-pointer"
          style={{
            background: active === cat.slug ? 'var(--color-primary)' : 'var(--color-surface)',
            color: active === cat.slug ? 'white' : 'var(--color-text)',
          }}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}