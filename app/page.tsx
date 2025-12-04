import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Flame, ChefHat, Clock } from 'lucide-react';
import WhatsAppButton from './components/WhatsAppButton';
import SectionTitle from './components/SectionTitle';
import MenuCard from './components/MenuCard';
import { getFeaturedItems } from '@/data/menu';

export default function Home() {
  const featuredItems = getFeaturedItems();

  return (
    <div>
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Hero"
            fill
            priority
            className="object-cover"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />
        </div>

        <div className="relative z-10 container text-center px-4">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-display">
              Bienvenue chez
              <span className="block text-gold text-shadow-gold mt-2">
                Mister Bnine
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Pizzas au feu de bois et burgers gourmets dans une ambiance chaleureuse
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <WhatsAppButton className="w-full sm:w-auto" />
              <Link
                href="/menu"
                className="inline-flex items-center space-x-2 bg-transparent border-2 border-gold hover:bg-gold text-gold hover:text-black px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 w-full sm:w-auto justify-center"
              >
                <span>Voir le Menu</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gold rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-gold rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-zinc-950">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-zinc-900 rounded-lg border border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Flame className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Four à Bois Authentique
              </h3>
              <p className="text-gray-400">
                Nos pizzas sont cuites dans un véritable four à bois pour un goût incomparable
              </p>
            </div>

            <div className="text-center p-8 bg-zinc-900 rounded-lg border border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Ingrédients Premium
              </h3>
              <p className="text-gray-400">
                Sélection rigoureuse des meilleurs ingrédients frais et locaux
              </p>
            </div>

            <div className="text-center p-8 bg-zinc-900 rounded-lg border border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Service Rapide
              </h3>
              <p className="text-gray-400">
                Commandez facilement via WhatsApp et récupérez votre commande rapidement
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-black">
        <div className="container">
          <SectionTitle
            subtitle="Nos Spécialités"
            title="Plats les Plus Populaires"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-flex items-center space-x-2 bg-gold hover:bg-gold-light text-black px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105"
            >
              <span>Découvrir tout le Menu</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-zinc-950">
        <div className="container">
          <SectionTitle
            subtitle="Notre Restaurant"
            title="Une Ambiance Chaleureuse"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative h-80 rounded-lg overflow-hidden group">
              <Image
                src="https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Restaurant Interior"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-bold text-white">Intérieur Moderne</h3>
              </div>
            </div>

            <div className="relative h-80 rounded-lg overflow-hidden group">
              <Image
                src="https://images.pexels.com/photos/7551662/pexels-photo-7551662.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Wood Fire Oven"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-bold text-white">Four à Bois Traditionnel</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-black">
        <div className="container text-center">
          <SectionTitle
            subtitle="Commandez Maintenant"
            title="Prêt à Déguster ?"
          />
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Passez votre commande facilement via WhatsApp et profitez de nos délicieuses
            pizzas et burgers en quelques minutes
          </p>
          <WhatsAppButton />
        </div>
      </section>
    </div>
  );
}
