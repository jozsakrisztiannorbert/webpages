import type { Metadata } from 'next';
import './globals.css';
import { dealerConfig } from '@/config/dealer';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: dealerConfig.defaultSeoTitle,
  description: dealerConfig.defaultSeoDescription,
  openGraph: {
    title: dealerConfig.defaultSeoTitle,
    description: dealerConfig.defaultSeoDescription,
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
