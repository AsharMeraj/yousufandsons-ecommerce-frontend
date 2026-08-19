export default function Footer() {
  return (
    <footer className="mt-16" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-6xl mx-auto px-6 py-10 grid sm:grid-cols-3 gap-8">
        <div>
          <h3
            className="text-lg mb-2"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
          >
            Yousuf & Sons
          </h3>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Everyday household essentials, delivered to your door.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-3" style={{ color: 'var(--color-text)' }}>
            Ordering
          </h4>
          <ul className="text-sm flex flex-col gap-2" style={{ color: 'var(--color-text-muted)' }}>
            <li>Cash on delivery</li>
            <li>No account needed</li>
            <li>Order confirmation by phone</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-3" style={{ color: 'var(--color-text)' }}>
            Contact
          </h4>
          <ul className="text-sm flex flex-col gap-2" style={{ color: 'var(--color-text-muted)' }}>
            <li>Karachi, Pakistan</li>
            <li>+92 300 0000000</li>
          </ul>
        </div>
      </div>

      <div
        className="border-t py-4 text-center text-xs"
        style={{ borderColor: 'var(--color-primary-soft)', color: 'var(--color-text-muted)' }}
      >
        © {new Date().getFullYear()} Yousuf & Sons. All rights reserved.
      </div>
    </footer>
  );
}