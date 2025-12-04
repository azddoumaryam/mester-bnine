'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import SectionTitle from '../components/SectionTitle';
import MenuCard from '../components/MenuCard';
import WhatsAppButton from '../components/WhatsAppButton';
import { categories, getItemsByCategory } from '@/data/menu';
import { MenuCategory } from '@/types/menu';
import { cn } from '@/lib/utils';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Pizza');
  const items = getItemsByCategory(activeCategory);

  return (
    <div className="pt-20 min-h-screen bg-black">
      <section className="py-16 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container">
          <SectionTitle
            subtitle="Notre Menu"
            title="Découvrez Nos Délices"
          />
          <p className="text-center text-gray-400 max-w-2xl mx-auto">
            Une sélection raffinée de pizzas au feu de bois, burgers gourmets
            et bien plus encore
          </p>
        </div>
      </section>

      <section className="py-8 bg-black sticky top-20 z-30 border-b border-gold/20">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'px-6 py-2 rounded-full font-medium transition-all duration-300',
                  activeCategory === category
                    ? 'bg-gold text-black shadow-lg shadow-gold/30'
                    : 'bg-zinc-900 text-white hover:bg-zinc-800 border border-gold/20 hover:border-gold/50'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-black">
        <div className="container">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">{activeCategory}</h2>
            <div className="h-1 w-20 bg-gold-gradient" />
          </div>

          {items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">
                Aucun article disponible dans cette catégorie pour le moment.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-zinc-950">
        <div className="container text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Prêt à Commander ?
          </h3>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Contactez-nous via WhatsApp pour passer votre commande facilement
          </p>
          <WhatsAppButton />
        </div>
      </section>
    </div>
  );
}
