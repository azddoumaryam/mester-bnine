import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from 'lucide-react';

const socialLinks = [
  { name: 'Facebook', href: '#', icon: Facebook },
  { name: 'Instagram', href: '#', icon: Instagram },
];

const footerLinks = {
  navigation: [
    { name: 'Accueil', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Galerie', href: '/gallery' },
    { name: 'À Propos', href: '/about' },
  ],
  hours: [
    'Lun - Ven: 11h00 - 23h00',
    'Sam - Dim: 12h00 - 00h00',
  ],
};

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gold/20">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gold">Mister Bnine</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Restaurant spécialisé en pizzas au feu de bois et burgers gourmets.
              Une expérience culinaire authentique dans une ambiance chaleureuse.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="w-10 h-10 rounded-full bg-gold/10 hover:bg-gold flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                    aria-label={item.name}
                  >
                    <Icon className="w-5 h-5 text-gold group-hover:text-black transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Horaires</h4>
            <ul className="space-y-3">
              {footerLinks.hours.map((hour, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <Clock className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">{hour}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                Hay le mers, Av. Al Mourabitin<br />Dcheira El Jihadia , Maroc
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="tel:+212600000000"
                  className="text-gray-400 hover:text-gold transition-colors text-sm"
                >
                  +212 665 638 487
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="mailto:contact@misterbnine.ma"
                  className="text-gray-400 hover:text-gold transition-colors text-sm"
                >
                  contact@misterbnine.ma
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/20">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Mister Bnine. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-gold transition-colors">
                Politique de confidentialité
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-gold transition-colors">
                Conditions d&apos;utilisation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
