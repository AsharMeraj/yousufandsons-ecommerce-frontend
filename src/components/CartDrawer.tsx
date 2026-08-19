'use client';

import { useCartStore } from '@/store/cartStore';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-100 z-50 transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'
          }`}
        style={{ background: 'var(--color-bg)' }}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
              Your Cart
            </h2>
            <button onClick={onClose} className="text-2xl leading-none cursor-pointer" aria-label="Close cart">
              ×
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                style={{ background: 'var(--color-primary-soft)' }}
              >
                <ShoppingCart size={24} strokeWidth={1.5} style={{ color: 'var(--color-primary)' }} />
              </div>
              <p style={{ color: 'var(--color-text-muted)' }}>Your cart is empty.</p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto flex flex-col gap-4">
              {items.map((item) => (
                <div key={item.product.id} className="clay-card p-4 flex gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white flex-shrink-0">
                    {item.product.imageUrl && (
                      <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium" style={{ color: 'var(--color-text)' }}>{item.product.name}</p>
                    <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Rs. {item.product.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-white shadow-sm cursor-pointer"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-white shadow-sm cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="ml-auto text-sm cursor-pointer"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {items.length > 0 && (
            <div className="pt-4 border-t" style={{ borderColor: 'var(--color-primary-soft)' }}>
              <div className="flex justify-between mb-4 text-lg font-medium" style={{ color: 'var(--color-text)' }}>
                <span>Total</span>
                <span>Rs. {totalPrice().toFixed(2)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={onClose}
                className="clay-button block text-center py-3 text-white font-medium"
              >
                Checkout
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}