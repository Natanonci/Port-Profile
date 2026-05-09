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
  title: 'Natanon | Creative Full Stack Developer',
  description: 'Portfolio of Natanon Chaipromnaruepai, a Creative Full Stack Developer building the future with a meticulous eye for detail.',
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
