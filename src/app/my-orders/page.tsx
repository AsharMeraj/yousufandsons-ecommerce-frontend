'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useOrderHistoryStore } from '@/store/orderHistoryStore';
import { PackageSearch } from 'lucide-react';

export default function MyOrdersPage() {
  const orders = useOrderHistoryStore((state) => state.orders);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // avoid hydration mismatch, same pattern as Navbar

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <h1
        className="text-3xl mb-8"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
      >
        Your orders
      </h1>

      {orders.length === 0 ? (
        <div className="clay-card p-10 text-center">
          <PackageSearch size={32} strokeWidth={1.5} style={{ color: 'var(--color-text-muted)' }} className="mx-auto mb-3" />
          <p style={{ color: 'var(--color-text-muted)' }}>
            No orders yet on this device.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/order/${order.id}?phone=${encodeURIComponent(order.phone)}`}
              className="clay-card p-5 flex items-center justify-between cursor-pointer"
            >
              <div>
                <p className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                  Order #{order.id.slice(0, 8)}
                </p>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                Rs. {order.totalAmount}
              </span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}