'use client';

import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { api } from '@/lib/api';
import { PackageCheck, Clock, Truck, Home, XCircle } from 'lucide-react';

const statusSteps = ['pending', 'confirmed', 'shipped', 'delivered'];

const statusIcons: Record<string, any> = {
  pending: Clock,
  confirmed: PackageCheck,
  shipped: Truck,
  delivered: Home,
  cancelled: XCircle,
};

export default function OrderConfirmationPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params.id as string;
  const phone = searchParams.get('phone') || '';

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!phone) {
      setError('Missing phone number for order lookup.');
      setLoading(false);
      return;
    }
    api
      .getOrder(id, phone)
      .then(setOrder)
      .catch((err) => setError(err.message || 'Order not found.'))
      .finally(() => setLoading(false));
  }, [id, phone]);

  if (loading) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-16 text-center">
        <p style={{ color: 'var(--color-text-muted)' }}>Loading order...</p>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-16 text-center">
        <p style={{ color: 'var(--color-text-muted)' }}>{error || 'Order not found.'}</p>
      </main>
    );
  }

  const StatusIcon = statusIcons[order.status] || Clock;
  const currentStepIndex = statusSteps.indexOf(order.status);

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <div className="clay-card p-8 text-center mb-6">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: 'var(--color-primary-soft)' }}
        >
          <StatusIcon size={28} strokeWidth={1.5} style={{ color: 'var(--color-primary)' }} />
        </div>
        <h1
          className="text-2xl mb-2"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
        >
          Order placed!
        </h1>
        <p className="text-sm mb-1" style={{ color: 'var(--color-text-muted)' }}>
          Order ID: {order.id}
        </p>
        <p className="text-sm capitalize" style={{ color: 'var(--color-text-muted)' }}>
          Status: {order.status}
        </p>
      </div>

      {order.status !== 'cancelled' && (
        <div className="clay-card p-6 mb-6">
          <div className="flex justify-between">
            {statusSteps.map((step, i) => {
              const Icon = statusIcons[step];
              const reached = i <= currentStepIndex;
              return (
                <div key={step} className="flex flex-col items-center flex-1">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center mb-2"
                    style={{
                      background: reached ? 'var(--color-primary)' : 'var(--color-primary-soft)',
                    }}
                  >
                    <Icon size={16} strokeWidth={1.5} color={reached ? 'white' : 'var(--color-primary)'} />
                  </div>
                  <span
                    className="text-xs capitalize text-center"
                    style={{ color: reached ? 'var(--color-text)' : 'var(--color-text-muted)' }}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="clay-card p-6 mb-6">
        <h2 className="font-medium mb-3" style={{ color: 'var(--color-text)' }}>
          Items
        </h2>
        {order.items?.map((item: any) => (
          <div key={item.id} className="flex justify-between py-1 text-sm">
            <span style={{ color: 'var(--color-text)' }}>
              {item.productName} × {item.quantity}
            </span>
            <span style={{ color: 'var(--color-text-muted)' }}>
              Rs. {(parseFloat(item.unitPrice) * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
        <div
          className="flex justify-between pt-3 mt-3 border-t font-medium"
          style={{ borderColor: 'var(--color-primary-soft)', color: 'var(--color-text)' }}
        >
          <span>Total</span>
          <span>Rs. {order.totalAmount}</span>
        </div>
      </div>

      <div className="clay-card p-6">
        <h2 className="font-medium mb-3" style={{ color: 'var(--color-text)' }}>
          Delivery details
        </h2>
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          {order.customerName} · {order.customerPhone}
        </p>
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          {order.addressLine1}
          {order.addressLine2 ? `, ${order.addressLine2}` : ''}, {order.city}
        </p>
        <p className="text-sm mt-2" style={{ color: 'var(--color-text-muted)' }}>
          Payment: Cash on delivery
        </p>
      </div>
    </main>
  );
}