'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import CartDrawer from './CartDrawer';
import { ShoppingCart, ShoppingBasket, PackageSearch } from 'lucide-react';

export default function Navbar() {
  const [cartOpen, setCartOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((state) => state.totalItems());
  const [animateKey, setAnimateKey] = useState(0);
  const prevTotal = useRef(totalItems);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && totalItems !== prevTotal.current) {
      setAnimateKey((k) => k + 1);
      prevTotal.current = totalItems;
    }
  }, [totalItems, mounted]);

  return (
    <>
      <div className="sticky top-4 z-30 px-4">
        <nav
          className="max-w-6xl mx-auto flex items-center justify-between px-5 py-3 rounded-full"
          style={{ background: 'var(--color-surface)', boxShadow: 'var(--shadow-clay)' }}
        >
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--color-primary-soft)' }}>
              <ShoppingBasket size={18} strokeWidth={1.5} style={{ color: 'var(--color-primary)' }} />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }} className="text-lg">
              Yousuf & Sons
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#shop" className="cursor-pointer transition-colors" style={{ color: 'var(--color-text-muted)' }}>Shop</a>
            <a href="#how-it-works" className="cursor-pointer transition-colors" style={{ color: 'var(--color-text-muted)' }}>How it works</a>
            <Link href="/my-orders" className="cursor-pointer transition-colors" style={{ color: 'var(--color-text-muted)' }}>My orders</Link>
          </div>

          <Link
            href="/my-orders"
            className="sm:hidden w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
            style={{ background: 'var(--color-primary-soft)' }}
            aria-label="My orders"
          >
            <PackageSearch size={18} strokeWidth={1.5} style={{ color: 'var(--color-primary)' }} />
          </Link>

          <button
            onClick={() => setCartOpen(true)}
            className="relative w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
            style={{ background: 'var(--color-primary-soft)' }}
            aria-label="Open cart"
          >
            <ShoppingCart size={19} strokeWidth={1.5} style={{ color: 'var(--color-primary)' }} />
            {mounted && totalItems > 0 && (
              <span
                key={animateKey}
                className="badge-pop absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center text-white"
                style={{ background: 'var(--color-primary)' }}
              >
                {totalItems}
              </span>
            )}
          </button>
        </nav>
      </div>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}