import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import CyberDebrisTrail from '../components/ui/CyberDebrisTrail';
import CustomCursor from '../components/ui/CustomCursor';
import GlobalMouseTracker from '../components/ui/GlobalMouseTracker';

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
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased overflow-hidden">
        <GlobalMouseTracker />
        <CustomCursor />
        <CyberDebrisTrail />
        {children}
      </body>
    </html>
  );
}
