import Image from 'next/image';
import type { Metadata } from 'next';
import { Flame, Heart, Award, Users } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import WhatsAppButton from '../components/WhatsAppButton';

export const metadata: Metadata = {
  title: 'À Propos - Mister Bnine',
  description: 'Découvrez l\'histoire de Mister Bnine, notre passion pour la cuisine au feu de bois et notre engagement envers la qualité',
};

const values = [
  {
    icon: Flame,
    title: 'Tradition du Feu de Bois',
    description:
      'Notre four à bois traditionnel apporte une saveur unique et authentique à chaque pizza, cuite à la perfection.',
  },
  {
    icon: Heart,
    title: 'Passion Culinaire',
    description:
      'Chaque plat est préparé avec amour et attention par notre équipe passionnée de chefs talentueux.',
  },
  {
    icon: Award,
    title: 'Ingrédients Premium',
    description:
      'Nous sélectionnons rigoureusement les meilleurs ingrédients frais et locaux pour garantir une qualité exceptionnelle.',
  },
  {
    icon: Users,
    title: 'Esprit Familial',
    description:
      'Mister Bnine, c\'est avant tout une ambiance chaleureuse où chaque client est accueilli comme un membre de la famille.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen bg-black">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Restaurant"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/75" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gold text-sm font-medium tracking-wide uppercase mb-4">
              Notre Histoire
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-display">
              Bienvenue chez Mister Bnine
            </h1>
            <p className="text-xl text-gray-300">
              L&apos;art de la pizza au feu de bois et du burger gourmet,
              dans une ambiance authentique et chaleureuse
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-zinc-950">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/7551662/pexels-photo-7551662.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Four à bois"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div>
              <SectionTitle
                subtitle="Notre Passion"
                title="L'Art du Feu de Bois"
                centered={false}
              />
              <div className="space-y-4 text-gray-400">
                <p>
                  Chez Mister Bnine, nous avons fait de la cuisine au feu de bois
                  notre signature. Notre four traditionnel, chauffé à 400°C,
                  confère à nos pizzas cette saveur unique et inimitable que nos
                  clients adorent.
                </p>
                <p>
                  Chaque pizza est préparée avec soin, en utilisant une pâte
                  artisanale pétrie quotidiennement et des ingrédients
                  soigneusement sélectionnés. La cuisson au feu de bois, rapide
                  et intense, crée cette croûte croustillante à l&apos;extérieur et
                  moelleuse à l&apos;intérieur que tout amateur de pizza recherche.
                </p>
                <p>
                  Notre équipe de pizzaïolos passionnés maîtrise cet art ancestral
                  pour vous offrir des pizzas d&apos;exception, à chaque commande.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-black">
        <div className="container">
          <SectionTitle
            subtitle="Nos Valeurs"
            title="Ce Qui Nous Anime"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 bg-zinc-900 rounded-lg border border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10"
                >
                  <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-400">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-zinc-950">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                subtitle="Notre Engagement"
                title="Qualité & Authenticité"
                centered={false}
              />
              <div className="space-y-4 text-gray-400">
                <p>
                  Au-delà de nos pizzas, nous proposons également une sélection
                  de burgers gourmets, pâtes fraîches, salades croquantes et
                  desserts savoureux. Chaque plat est préparé sur commande avec
                  des ingrédients frais du jour.
                </p>
                <p>
                  Nous travaillons en étroite collaboration avec des producteurs
                  locaux pour garantir la fraîcheur et la qualité de nos produits.
                  Notre viande est sélectionnée chez les meilleurs bouchers, nos
                  légumes proviennent de maraîchers locaux, et nos fromages sont
                  importés directement d&apos;Italie.
                </p>
                <p>
                  Cette exigence de qualité se reflète dans chaque assiette que
                  nous servons. Chez Mister Bnine, nous ne faisons aucun
                  compromis sur la qualité.
                </p>
              </div>
            </div>

            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Ingrédients frais"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-black">
        <div className="container">
          <div className="bg-gradient-to-r from-gold/10 to-transparent border border-gold/20 rounded-lg p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  Une Ambiance Chaleureuse
                </h3>
                <p className="text-gray-400 mb-6">
                  Notre restaurant offre un cadre moderne et convivial, parfait
                  pour vos repas en famille, entre amis ou en couple. Venez
                  découvrir l&apos;expérience Mister Bnine !
                </p>
                <WhatsAppButton />
              </div>
              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Ambiance restaurant"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
