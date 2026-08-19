import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';
import Footer from '@/components/Footer';
import { Toaster } from 'react-hot-toast';

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-display' });
const inter = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'Yousuf & Sons',
  description: 'Everyday household essentials',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${inter.variable} antialiased flex flex-col min-h-screen`}
        style={{ fontFamily: 'var(--font-body)' }}
      >
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'var(--color-surface)',
              color: 'var(--color-text)',
              borderRadius: '999px',
              padding: '12px 20px',
              boxShadow: 'var(--shadow-clay)',
              fontSize: '14px',
            },
            iconTheme: {
              primary: 'var(--color-primary)',
              secondary: 'white',
            },
          }}
        />
      </body>
    </html>
  );
}