import Image from 'next/image';
import type { Metadata } from 'next';
import SectionTitle from '../components/SectionTitle';

export const metadata: Metadata = {
  title: 'Galerie - Mister Bnine',
  description: 'Découvrez notre restaurant, notre four à bois et nos délicieux plats en images',
};

const galleryImages = [
  {
    id: 1,
    src: 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Pizza Margherita',
    category: 'Plats',
  },
  {
    id: 2,
    src: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Burger Gourmet',
    category: 'Plats',
  },
  {
    id: 3,
    src: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Intérieur du restaurant',
    category: 'Restaurant',
  },
  {
    id: 4,
    src: 'https://images.pexels.com/photos/7551662/pexels-photo-7551662.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Four à bois',
    category: 'Four',
  },
  {
    id: 5,
    src: 'https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Pizza 4 Fromages',
    category: 'Plats',
  },
  {
    id: 6,
    src: 'https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Pizza Pepperoni',
    category: 'Plats',
  },
  {
    id: 7,
    src: 'https://images.pexels.com/photos/1556688/pexels-photo-1556688.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Burger BBQ',
    category: 'Plats',
  },
  {
    id: 8,
    src: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Salade César',
    category: 'Plats',
  },
  {
    id: 9,
    src: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Pâtes Carbonara',
    category: 'Plats',
  },
  {
    id: 10,
    src: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Ambiance restaurant',
    category: 'Restaurant',
  },
  {
    id: 11,
    src: 'https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Pizza Végétarienne',
    category: 'Plats',
  },
  {
    id: 12,
    src: 'https://images.pexels.com/photos/1002239/pexels-photo-1002239.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Milkshake',
    category: 'Plats',
  },
];

export default function GalleryPage() {
  return (
    <div className="pt-20 min-h-screen bg-black">
      <section className="py-16 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container">
          <SectionTitle
            subtitle="Notre Galerie"
            title="Découvrez Mister Bnine en Images"
          />
          <p className="text-center text-gray-400 max-w-2xl mx-auto">
            Plongez dans l&apos;ambiance chaleureuse de notre restaurant et découvrez
            nos délicieuses créations culinaires
          </p>
        </div>
      </section>

      <section className="py-16 bg-black">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative aspect-square rounded-lg overflow-hidden bg-zinc-900"
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block bg-gold text-black text-xs font-bold px-3 py-1 rounded-full mb-2">
                      {image.category}
                    </span>
                    <p className="text-white font-medium">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-zinc-950">
        <div className="container">
          <div className="bg-gradient-to-r from-gold/10 to-transparent border border-gold/20 rounded-lg p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Venez Vivre l&apos;Expérience
            </h3>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
              Découvrez nos spécialités dans une ambiance conviviale et authentique
            </p>
            <a
              href="/contact"
              className="inline-flex items-center bg-gold hover:bg-gold-light text-black px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
            >
              Nous Trouver
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
