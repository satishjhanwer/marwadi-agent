import type { Metadata, Viewport } from 'next';
import { Yatra_One } from 'next/font/google';
import './globals.css';

const display = Yatra_One({ weight: '400', subsets: ['devanagari', 'latin'], variable: '--font-display' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: 'धापू नानी री कहाणियां | Marwadi folk tales',
  description: 'Talk to Dhapu Nani and listen to Rajasthani folk tales in Marwadi.',
  icons: { icon: '/nani.svg', apple: '/apple-touch-icon.png' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${display.variable}`}>
      <body className="h-full min-h-screen">{children}</body>
    </html>
  );
}
