'use client';

export default function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={onClose} className="absolute inset-0 bg-black/30" />
      <div
        className="relative clay-card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
        style={{ background: 'var(--color-bg)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
            {title}
          </h2>
          <button onClick={onClose} className="text-2xl leading-none cursor-pointer" aria-label="Close">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}