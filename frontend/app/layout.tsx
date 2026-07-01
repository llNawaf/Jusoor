import './globals.css';
import type { Metadata } from 'next';
import { Tajawal } from 'next/font/google';

const tajawal = Tajawal({ subsets: ['arabic'], weight: ['400', '500', '700'] });

export const metadata: Metadata = {
  title: 'Jusoor | جسور',
  description: 'منصة ائتمانية',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${tajawal.className} bg-background text-navy`}>{children}</body>
    </html>
  );
}
