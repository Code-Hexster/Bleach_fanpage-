import type { Metadata } from 'next';
import { Inter, Outfit, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Soul Society Field | Bleach Fan Hub',
    template: '%s | Soul Society Field',
  },
  description:
    'The ultimate immersive Bleach fan platform. Explore characters, visualize Zanpakutō abilities, build your Shinigami identity, compete in quizzes, and chat with your Zanpakutō spirit.',
  keywords: [
    'Bleach',
    'anime',
    'manga',
    'Soul Society',
    'Zanpakutō',
    'Shinigami',
    'Ichigo',
    'TYBW',
    'fan site',
  ],
  authors: [{ name: 'Soul Society Field' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Soul Society Field',
    title: 'Soul Society Field | Bleach Fan Hub',
    description:
      'The ultimate immersive Bleach fan platform — explore, visualize, and compete.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Soul Society Field',
    description:
      'The ultimate immersive Bleach fan platform — explore, visualize, and compete.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${playfair.variable}`}
    >
      <body className="bg-soul-bg text-soul-text font-body antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
