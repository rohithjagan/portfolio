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
  title: 'Rohith Jagan — Software Engineer',
  description:
    'Portfolio of Rohith Jagan — Software Engineer building scalable, high-performance software systems and intelligent digital experiences.',
  keywords: ['developer', 'portfolio', 'software engineer', 'react', 'next.js', 'AI', 'blockchain'],
  openGraph: {
    title: 'Rohith Jagan — Software Engineer',
    description:
      'Portfolio of Rohith Jagan — Software Engineer building scalable, high-performance software systems and intelligent digital experiences.',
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
