'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import { LayoutGrid, Package, Tags, LogOut, ShoppingBag } from 'lucide-react';

const links = [
  { href: '/admin', label: 'Overview', icon: LayoutGrid },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: Tags },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/admin/login');
  }

  return (
    <aside className="flex sm:flex-col gap-2">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center gap-2 px-4 py-3 rounded-2xl text-sm cursor-pointer"
            style={{
              background: active ? 'var(--color-primary)' : 'var(--color-surface)',
              color: active ? 'white' : 'var(--color-text)',
              boxShadow: 'var(--shadow-clay)',
            }}
          >
            <link.icon size={16} strokeWidth={1.5} />
            <span className="hidden sm:inline">{link.label}</span>
          </Link>
        );
      })}
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-4 py-3 rounded-2xl text-sm cursor-pointer mt-auto"
        style={{ background: 'var(--color-surface)', color: 'var(--color-text-muted)', boxShadow: 'var(--shadow-clay)' }}
      >
        <LogOut size={16} strokeWidth={1.5} />
        <span className="hidden sm:inline">Log out</span>
      </button>
    </aside>
  );
}