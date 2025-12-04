import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import WhatsAppButton from '../components/WhatsAppButton';

export const metadata: Metadata = {
  title: 'Contact - Mister Bnine',
  description: 'Contactez Mister Bnine pour vos commandes et réservations. Trouvez notre adresse, horaires et coordonnées',
};

const contactInfo = [
  {
    icon: MapPin,
    title: 'Adresse',
    details: ['123 Avenue Mohammed V', 'Casablanca 20000', 'Maroc'],
  },
  {
    icon: Phone,
    title: 'Téléphone',
    details: ['+212 600 000 000'],
    link: 'tel:+212600000000',
  },
  {
    icon: Mail,
    title: 'Email',
    details: ['contact@misterbnine.ma'],
    link: 'mailto:contact@misterbnine.ma',
  },
  {
    icon: Clock,
    title: 'Horaires',
    details: [
      'Lun - Ven: 11h00 - 23h00',
      'Sam - Dim: 12h00 - 00h00',
    ],
  },
];

export default function ContactPage() {
  return (
    <div className="pt-20 min-h-screen bg-black">
      <section className="py-16 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container">
          <SectionTitle
            subtitle="Contactez-nous"
            title="Nous Sommes à Votre Écoute"
          />
          <p className="text-center text-gray-400 max-w-2xl mx-auto">
            Une question ? Une commande ? N&apos;hésitez pas à nous contacter,
            notre équipe se fera un plaisir de vous répondre
          </p>
        </div>
      </section>

      <section className="py-16 bg-black">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 bg-zinc-900 rounded-lg border border-gold/20 hover:border-gold/50 transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    {info.title}
                  </h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-400 text-sm">
                        {info.link ? (
                          <a
                            href={info.link}
                            className="hover:text-gold transition-colors"
                          >
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="bg-zinc-900 rounded-lg border border-gold/20 p-8">
              <h3 className="text-2xl font-bold text-white mb-6">
                Commander via WhatsApp
              </h3>
              <p className="text-gray-400 mb-6">
                La méthode la plus rapide pour passer commande ! Contactez-nous
                directement sur WhatsApp et notre équipe s&apos;occupera de tout.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-gold font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">
                      Cliquez sur le bouton WhatsApp
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Vous serez redirigé vers notre conversation WhatsApp
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-gold font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">
                      Indiquez votre commande
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Précisez les plats souhaités et vos coordonnées
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-gold font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">
                      Confirmez et attendez
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Nous confirmons votre commande et préparons vos plats
                    </p>
                  </div>
                </div>
              </div>

              <WhatsAppButton className="w-full justify-center" />
            </div>

            <div className="bg-zinc-900 rounded-lg border border-gold/20 overflow-hidden h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.842829536574!2d-7.589843!3d33.5731104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7cd4778aa113b%3A0xb06c1d84f310fd3!2sCasablanca%2C%20Morocco!5e0!3m2!1sen!2s!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mister Bnine Location"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-zinc-950">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <MessageCircle className="w-16 h-16 text-gold mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-white mb-4">
              Des Questions ?
            </h3>
            <p className="text-gray-400 mb-8">
              Notre équipe est disponible pour répondre à toutes vos questions
              concernant notre menu, nos services ou vos commandes
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+212600000000"
                className="inline-flex items-center justify-center space-x-2 bg-gold hover:bg-gold-light text-black px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                <span>Appelez-nous</span>
              </a>
              <a
                href="mailto:contact@misterbnine.ma"
                className="inline-flex items-center justify-center space-x-2 bg-transparent border-2 border-gold hover:bg-gold text-gold hover:text-black px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
              >
                <Mail className="w-5 h-5" />
                <span>Envoyez un email</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
