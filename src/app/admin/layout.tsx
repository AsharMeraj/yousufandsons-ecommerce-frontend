'use client';

import { usePathname } from 'next/navigation';
import { useAdminAuth } from '@/lib/useAdminAuth';
import AdminSidebar from './AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';

  if (isLoginPage) {
    return <>{children}</>;
  }

  return <ProtectedAdminShell>{children}</ProtectedAdminShell>;
}

function ProtectedAdminShell({ children }: { children: React.ReactNode }) {
  const { token, loading } = useAdminAuth();

  if (loading) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center">
        <p style={{ color: 'var(--color-text-muted)' }}>Loading...</p>
      </main>
    );
  }

  if (!token) return null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 grid sm:grid-cols-[200px_1fr] gap-8 items-start">
      <div className="sm:sticky sm:top-24">
        <AdminSidebar />
      </div>
      <div>{children}</div>
    </div>
  );
}