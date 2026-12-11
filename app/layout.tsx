import type { Metadata, Viewport } from 'next';
import { Inter, Anton } from 'next/font/google';
import Analytics from '@/components/Analytics';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const display = Anton({ subsets: ['latin'], weight: '400', variable: '--font-mega', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://hovernest.com'),
  title: { default: 'Hovernest — Drone delivery, built for India', template: '%s · Hovernest' },
  description: "Hovernest builds AI-native VTOL drone platforms for medical logistics, agriculture and inspection. Built in Chennai. Our goal: India's largest drone delivery partner by 2030.",
  icons: { icon: '/icon.png', apple: '/apple-touch-icon.png' },
  openGraph: {
    title: 'Hovernest — Drone delivery, built for India',
    description: "Our goal is to become India's largest drone delivery partner by 2030.",
    images: ['/img/drone-still.jpg'],
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#14130f' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${display.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
