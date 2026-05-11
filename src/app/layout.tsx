import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import CyberDebrisTrail from '../components/ui/CyberDebrisTrail';
import CustomCursor from '../components/ui/CustomCursor';
import GlobalMouseTracker from '../components/ui/GlobalMouseTracker';
import LiquidRippleOverlay from '../components/ui/LiquidRippleOverlay';
import Preloader from '../components/ui/Preloader';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NCBi.ui',
  description: 'Creative Full Stack Developer Portfolio building the future with a meticulous eye for detail.',
  openGraph: {
    title: 'NCBi.ui',
    description: 'Creative Full Stack Developer Portfolio building the future with a meticulous eye for detail.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NCBi.ui',
    description: 'Creative Full Stack Developer Portfolio building the future with a meticulous eye for detail.',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="antialiased overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <LiquidRippleOverlay>
          <Preloader />
          <GlobalMouseTracker />
          <CustomCursor />
          <CyberDebrisTrail />
          {children}
        </LiquidRippleOverlay>
      </body>
    </html>
  );
}
