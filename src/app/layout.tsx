import type { Metadata } from 'next';
import { Outfit, Dancing_Script, Fira_Code } from 'next/font/google';
import './globals.css';
import Preloader from '../components/ui/Preloader';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700', '900'],
  variable: '--font-sans',
  display: 'swap',
});

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-script',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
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
    <html lang="en" className={`dark ${outfit.variable} ${dancingScript.variable} ${firaCode.variable}`} suppressHydrationWarning>
      <body className="antialiased overflow-hidden bg-app text-text-secondary transition-colors duration-0">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
