'use client';

import Link from 'next/link';
import { Product } from '@/lib/types';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';

export default function ProductCard({ product }: { product: Product }) {
    const addItem = useCartStore((state) => state.addItem);

    return (
        <div className="clay-card p-4 flex flex-col">
            <Link href={`/products/${product.slug}`}>
                <div
                    className="w-full aspect-square rounded-2xl overflow-hidden mb-4 flex items-center justify-center"
                    style={{ background: 'var(--color-primary-soft)' }}
                >
                    {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                        <span style={{ color: 'var(--color-text-muted)' }}>No image</span>
                    )}
                </div>
            </Link>

            <Link href={`/products/${product.slug}`}>
                <h3
                    className="text-lg mb-1"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
                >
                    {product.name}
                </h3>
            </Link>

            <p className="text-sm mb-3" style={{ color: 'var(--color-text-muted)' }}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>

            <div className="mt-auto flex items-center justify-between gap-2">
                <span className="font-medium text-sm sm:text-base whitespace-nowrap" style={{ color: 'var(--color-text)' }}>
                    Rs. {product.price}
                </span>
                <button
                    onClick={() => {
                        addItem(product);
                        toast.success(`${product.name} added to cart`);
                    }}
                    disabled={product.stock === 0}
                    className="clay-button px-3 sm:px-4 py-2 text-xs sm:text-sm text-white font-medium disabled:opacity-40 cursor-pointer whitespace-nowrap flex-shrink-0"
                >
                    Add
                </button>
            </div>
        </div>
    );
}