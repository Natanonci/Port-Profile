import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Preloader from '../components/ui/Preloader';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-primary',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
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
      <body className="antialiased overflow-hidden bg-[var(--color-bg-main)] text-[var(--color-text-secondary)]">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
