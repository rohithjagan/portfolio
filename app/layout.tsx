import './globals.css';
import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300', '400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Alex Johnson — Full Stack Developer',
  description:
    'Portfolio of Alex Johnson — Full Stack & Blockchain Developer building scalable, beautiful web experiences.',
  keywords: ['developer', 'portfolio', 'full stack', 'react', 'next.js', 'blockchain'],
  openGraph: {
    title: 'Alex Johnson — Full Stack Developer',
    description:
      'Portfolio of Alex Johnson — Full Stack & Blockchain Developer building scalable, beautiful web experiences.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
