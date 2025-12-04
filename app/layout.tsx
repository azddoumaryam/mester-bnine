import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Mister Bnine - Restaurant Pizzas au Feu de Bois & Burgers',
  description:
    'Découvrez Mister Bnine, votre restaurant spécialisé en pizzas au feu de bois et burgers gourmets. Une expérience culinaire authentique à Casablanca.',
  keywords:
    'restaurant, pizza, burger, feu de bois, Casablanca, Maroc, cuisine, gastronomie',
  openGraph: {
    title: 'Mister Bnine - Restaurant Pizzas & Burgers',
    description:
      'Restaurant spécialisé en pizzas au feu de bois et burgers gourmets',
    type: 'website',
    locale: 'fr_FR',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <body className={`${inter.variable} ${playfair.variable} ${inter.className}`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton variant="fixed" />
      </body>
    </html>
  );
}
