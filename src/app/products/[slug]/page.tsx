'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';
import { Product } from '@/lib/types';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    api
      .getProduct(slug)
      .then(setProduct)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-12">
        <p style={{ color: 'var(--color-text-muted)' }}>Loading...</p>
      </main>
    );
  }

  if (notFound || !product) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-12">
        <p style={{ color: 'var(--color-text-muted)' }}>Product not found.</p>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-8">
      <div className="grid sm:grid-cols-2 gap-8">
        <div
          className="w-full aspect-square rounded-3xl overflow-hidden flex items-center justify-center"
          style={{ background: 'var(--color-primary-soft)' }}
        >
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <span style={{ color: 'var(--color-text-muted)' }}>No image</span>
          )}
        </div>

        <div>
          <h1
            className="text-3xl mb-3"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
          >
            {product.name}
          </h1>

          <p className="text-2xl font-medium mb-4" style={{ color: 'var(--color-text)' }}>
            Rs. {product.price}
          </p>

          {product.description && (
            <p className="mb-6 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              {product.description}
            </p>
          )}

          <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>

          {product.stock > 0 && (
            <>
              <div className="flex items-center gap-3 mb-6">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-full clay-card flex items-center justify-center cursor-pointer"
                >
                  −
                </button>
                <span className="w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="w-9 h-9 rounded-full clay-card flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => {
                  addItem(product, quantity);
                  toast.success(`${quantity} × ${product.name} added to cart`);
                }}
                className="clay-button px-8 py-3 text-white font-medium"
              >
                Add to Cart
              </button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}