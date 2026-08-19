'use client';

import { useEffect, useState } from 'react';
import { useAdminAuth } from '@/lib/useAdminAuth';
import { api } from '@/lib/api';
import { Order } from '@/lib/types';
import { ChevronDown } from 'lucide-react';
import OrderStatusBadge from '../OrderStatusBadge';
import ConfirmDialog from '../ConfirmDialog';

const STATUS_OPTIONS = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrdersPage() {
    const { token } = useAdminAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>('all');
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [pendingCancel, setPendingCancel] = useState<{ orderId: string; previousStatus: string } | null>(null);

    function loadOrders() {
        if (!token) return;
        api.getAdminOrders(token).then((data: any) => {
            setOrders(data.sort((a: Order, b: Order) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
        }).finally(() => setLoading(false));
    }

    useEffect(() => {
        loadOrders();
    }, [token]);

    // replace handleStatusChange:
    async function handleStatusChange(orderId: string, status: string, previousStatus: string) {
        if (!token) return;

        if (status === 'cancelled') {
            setPendingCancel({ orderId, previousStatus });
            return;
        }

        setUpdatingId(orderId);
        try {
            await api.updateOrderStatus(orderId, status, token);
            setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: status as Order['status'] } : o)));
        } catch (err) {
            console.error(err);
        } finally {
            setUpdatingId(null);
        }
    }

    async function confirmCancel() {
        if (!token || !pendingCancel) return;
        const { orderId } = pendingCancel;
        setUpdatingId(orderId);
        try {
            await api.updateOrderStatus(orderId, 'cancelled', token);
            setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: 'cancelled' } : o)));
        } catch (err) {
            console.error(err);
        } finally {
            setUpdatingId(null);
            setPendingCancel(null);
        }
    }

    const filteredOrders = filter === 'all' ? orders : orders.filter((o) => o.status === filter);

    if (!token) return null;

    return (
        <div>
            <h1 className="text-2xl mb-6" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                Orders
            </h1>

            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
                {['all', ...STATUS_OPTIONS].map((s) => (
                    <button
                        key={s}
                        onClick={() => setFilter(s)}
                        className="clay-card px-4 py-2 text-xs capitalize whitespace-nowrap cursor-pointer flex-shrink-0"
                        style={{
                            background: filter === s ? 'var(--color-primary)' : 'var(--color-surface)',
                            color: filter === s ? 'white' : 'var(--color-text)',
                        }}
                    >
                        {s}
                    </button>
                ))}
            </div>

            {loading ? (
                <p style={{ color: 'var(--color-text-muted)' }}>Loading...</p>
            ) : filteredOrders.length === 0 ? (
                <p style={{ color: 'var(--color-text-muted)' }}>No orders found.</p>
            ) : (
                <div className="flex flex-col gap-3">
                    {filteredOrders.map((order) => (
                        <div key={order.id} className="clay-card p-5">
                            <div className="flex items-start justify-between mb-3 gap-3 flex-wrap">
                                <div>
                                    <p className="font-medium text-sm" style={{ color: 'var(--color-text)' }}>
                                        {order.customerName} · {order.customerPhone}
                                    </p>
                                    <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                                        {order.addressLine1}, {order.city}
                                    </p>
                                    <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                                        {new Date(order.createdAt).toLocaleString()}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                                        Rs. {order.totalAmount}
                                    </p>
                                    <OrderStatusBadge status={order.status} />
                                </div>
                            </div>

                            <div className="flex items-center gap-2 mt-3 pt-3 border-t" style={{ borderColor: 'var(--color-primary-soft)' }}>
                                <label className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                                    Update status:
                                </label>
                                <div className="relative">
                                    <select
                                        value={order.status}
                                        disabled={updatingId === order.id}
                                        onChange={(e) => handleStatusChange(order.id, e.target.value, order.status)}
                                        className="clay-card pl-3 pr-8 py-1.5 text-xs capitalize outline-none cursor-pointer appearance-none disabled:opacity-50"
                                    >
                                        {STATUS_OPTIONS.map((s) => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                    <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--color-text-muted)' }} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            <ConfirmDialog
                open={!!pendingCancel}
                title="Cancel this order?"
                message="The customer will see this order as cancelled. This won't restore stock automatically."
                onConfirm={confirmCancel}
                onCancel={() => setPendingCancel(null)}
            />
        </div>
    );
}