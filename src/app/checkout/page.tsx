'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { api } from '@/lib/api';
import { useOrderHistoryStore } from '@/store/orderHistoryStore';

export default function CheckoutPage() {
    const router = useRouter();
    const { items, totalPrice, clearCart } = useCartStore();

    const [form, setForm] = useState({
        customerName: '',
        customerPhone: '',
        customerEmail: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        postalCode: '',
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const addOrderToHistory = useOrderHistoryStore((state) => state.addOrder);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        if (items.length === 0) {
            setError('Your cart is empty.');
            return;
        }

        setSubmitting(true);
        try {
            const order = await api.createOrder({
                ...form,
                customerEmail: form.customerEmail || undefined,
                addressLine2: form.addressLine2 || undefined,
                postalCode: form.postalCode || undefined,
                items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
            });

            clearCart();
            addOrderToHistory({
                id: order.id,
                phone: form.customerPhone,
                totalAmount: order.totalAmount,
                createdAt: order.createdAt,
            });
            router.push(`/order/${order.id}?phone=${encodeURIComponent(form.customerPhone)}`);

        } catch (err: any) {
            setError(err.message || 'Failed to place order. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }

    if (items.length === 0) {
        return (
            <main className="max-w-2xl mx-auto px-6 py-12">
                <p style={{ color: 'var(--color-text-muted)' }}>Your cart is empty.</p>
            </main>
        );
    }

    return (
        <main className="max-w-2xl mx-auto px-6 py-8">
            <h1 className="text-3xl mb-8" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                Checkout
            </h1>

            <div className="clay-card p-5 mb-6">
                {items.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-3 py-2">
                        <div
                            className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center"
                            style={{ background: 'var(--color-primary-soft)' }}
                        >
                            {item.product.imageUrl ? (
                                <img
                                    src={item.product.imageUrl}
                                    alt={item.product.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>—</span>
                            )}
                        </div>
                        <span className="flex-1 text-sm" style={{ color: 'var(--color-text)' }}>
                            {item.product.name} × {item.quantity}
                        </span>
                        <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                            Rs. {(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                        </span>
                    </div>
                ))}
                <div className="flex justify-between pt-3 mt-3 border-t font-medium" style={{ borderColor: 'var(--color-primary-soft)', color: 'var(--color-text)' }}>
                    <span>Total</span>
                    <span>Rs. {totalPrice().toFixed(2)}</span>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    name="customerName"
                    placeholder="Full name"
                    value={form.customerName}
                    onChange={handleChange}
                    required
                    className="clay-card px-4 py-3 outline-none"
                />
                <input
                    name="customerPhone"
                    placeholder="Phone number"
                    value={form.customerPhone}
                    onChange={handleChange}
                    required
                    className="clay-card px-4 py-3 outline-none"
                />
                <input
                    name="customerEmail"
                    type="email"
                    placeholder="Email (optional)"
                    value={form.customerEmail}
                    onChange={handleChange}
                    className="clay-card px-4 py-3 outline-none"
                />
                <input
                    name="addressLine1"
                    placeholder="Address line 1"
                    value={form.addressLine1}
                    onChange={handleChange}
                    required
                    className="clay-card px-4 py-3 outline-none"
                />
                <input
                    name="addressLine2"
                    placeholder="Address line 2 (optional)"
                    value={form.addressLine2}
                    onChange={handleChange}
                    className="clay-card px-4 py-3 outline-none"
                />
                <input
                    name="city"
                    placeholder="City"
                    value={form.city}
                    onChange={handleChange}
                    required
                    className="clay-card px-4 py-3 outline-none"
                />
                <input
                    name="postalCode"
                    placeholder="Postal code (optional)"
                    value={form.postalCode}
                    onChange={handleChange}
                    className="clay-card px-4 py-3 outline-none"
                />

                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    Payment: Cash on Delivery
                </p>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                    type="submit"
                    disabled={submitting}
                    className="clay-button py-3 text-white font-medium disabled:opacity-50 mt-2 cursor-pointer"
                >
                    {submitting ? 'Placing order...' : 'Place order (COD)'}
                </button>
            </form>
        </main>
    );
}