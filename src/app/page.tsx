'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Product, Category } from '@/lib/types';
import ProductCard from '@/components/ProductCard';
import CategoryPills from '@/components/CategoryPills';
import { Recycle, ShoppingBasket, Truck, Wallet, PhoneCall, PackageCheck, ClipboardList } from 'lucide-react';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getProducts(), api.getCategories()])
      .then(([productsData, categoriesData]) => {
        setProducts(productsData);
        setCategories(categoriesData);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = activeCategory
    ? products.filter((p) => {
      const cat = categories.find((c) => c.slug === activeCategory);
      return cat && p.categoryId === cat.id;
    })
    : products;

  return (
    <main>
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-14 grid sm:grid-cols-2 gap-10 items-center">
        <div>
          <span
            className="clay-card inline-block px-4 py-2 text-xs mb-5"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Cash on delivery · No account needed
          </span>
          <h1
            className="text-4xl sm:text-5xl leading-tight mb-5"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
          >
            Everyday essentials,
            <br />
            sorted for your home.
          </h1>
          <p className="text-base mb-8 max-w-md" style={{ color: 'var(--color-text-muted)' }}>
            Durable, everyday household goods — from storage to kitchenware —
            delivered straight to your door, no sign-up required.
          </p>
          <a
            href="#shop"
            className="clay-button inline-block px-8 py-3 text-white font-medium cursor-pointer"
          >
            Shop now
          </a>
        </div>

        <div
          className="clay-card aspect-square max-h-72 sm:max-h-none flex items-center justify-center"
          style={{ background: 'var(--color-primary-soft)' }}
        >
          <ShoppingBasket size={96} strokeWidth={1.2} style={{ color: 'var(--color-primary)' }} />
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="max-w-6xl mx-auto px-6 pb-14">
        <div className="flex flex-wrap gap-3">
          {['Cash on delivery', 'No login needed', 'Quality checked'].map((badge) => (
            <span
              key={badge}
              className="clay-card px-4 py-2 text-xs"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {badge}
            </span>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        className="py-16"
        style={{ background: 'var(--color-surface)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2
            className="text-2xl mb-2"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
          >
            Ordering is simple
          </h2>
          <p className="mb-10" style={{ color: 'var(--color-text-muted)' }}>
            No account, no online payment — just three steps.
          </p>

          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { icon: ClipboardList, step: '01', title: 'Pick what you need', text: 'Browse the shelf and add items to your cart.' },
              { icon: PhoneCall, step: '02', title: 'Confirm your details', text: 'Enter your name, address, and phone number — no account required.' },
              { icon: PackageCheck, step: '03', title: 'Pay on delivery', text: 'Your order arrives at your door. Pay cash when it does.' },
            ].map((item) => (
              <div key={item.step} className="clay-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: 'var(--color-primary-soft)' }}
                  >
                    <item.icon size={22} strokeWidth={1.5} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <span className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
                    {item.step}
                  </span>
                </div>
                <h3 className="font-medium mb-1" style={{ color: 'var(--color-text)' }}>
                  {item.title}
                </h3>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SHOP WITH US */}


      {/* SHOP SECTION */}
      <section id="shop" className="max-w-6xl mx-auto px-6 py-14">
        <h2
          className="text-2xl mb-6"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
        >
          Shop the shelf
        </h2>

        <CategoryPills categories={categories} active={activeCategory} onSelect={setActiveCategory} />

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="clay-card p-4 animate-pulse">
                <div className="w-full aspect-square rounded-2xl mb-4" style={{ background: 'var(--color-primary-soft)' }} />
                <div className="h-4 w-3/4 rounded mb-2" style={{ background: 'var(--color-primary-soft)' }} />
                <div className="h-3 w-1/2 rounded" style={{ background: 'var(--color-primary-soft)' }} />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <p style={{ color: 'var(--color-text-muted)' }}>No products found.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* CTA BANNER */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div
          className="clay-card p-10 text-center"
          style={{ background: 'var(--color-primary)' }}
        >
          <h2
            className="text-2xl sm:text-3xl mb-3 text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Ready to stock up?
          </h2>
          <p className="mb-6 text-white/85 max-w-md mx-auto">
            Everything you need for your home, delivered to your door.
          </p>
          <a
            href="#shop"
            className="inline-block px-8 py-3 rounded-full font-medium cursor-pointer"
            style={{ background: 'white', color: 'var(--color-primary)' }}
          >
            Browse products
          </a>
        </div>
      </section>
    </main>
  );
}