import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight } from 'next/font/google';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const display = Inter_Tight({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-display', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://hovernest.com'),
  title: { default: 'Hovernest — Drone delivery, built for India', template: '%s · Hovernest' },
  description: "Hovernest flies blood, vaccines and medicines across India by drone. Our goal is to become India's largest drone delivery partner by 2030.",
  icons: { icon: '/icon.png', apple: '/apple-touch-icon.png' },
  openGraph: {
    title: 'Hovernest — Drone delivery, built for India',
    description: "Our goal is to become India's largest drone delivery partner by 2030.",
    images: ['/img/drone-still.jpg'],
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#0b0b0e' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${display.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
