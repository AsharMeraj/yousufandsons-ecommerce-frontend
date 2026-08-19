'use client';

import { useAdminAuth } from '@/lib/useAdminAuth';

export default function AdminOverviewPage() {
  const { token } = useAdminAuth();

  return (
    <div>
      <h1
        className="text-2xl mb-4"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
      >
        Dashboard
      </h1>
      <p style={{ color: 'var(--color-text-muted)' }}>
        Welcome back. Use the sidebar to manage products, categories, and orders.
      </p>
    </div>
  );
}