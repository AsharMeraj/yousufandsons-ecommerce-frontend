'use client';

import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div onClick={onCancel} className="absolute inset-0 bg-black/30" />
      <div
        className="relative clay-card p-6 w-full max-w-sm"
        style={{ background: 'var(--color-bg)' }}
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
          style={{ background: '#fbe4e4' }}
        >
          <AlertTriangle size={22} strokeWidth={1.5} style={{ color: '#c0392b' }} />
        </div>

        <h2 className="text-lg mb-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
          {title}
        </h2>
        <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
          {message}
        </p>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 clay-card py-2.5 text-sm font-medium cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 text-sm font-medium text-white rounded-full cursor-pointer"
            style={{ background: '#c0392b' }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}