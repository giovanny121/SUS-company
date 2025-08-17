import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { Phone, Mail, MapPin, Facebook, MessageSquare, ExternalLink } from 'lucide-react';

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const quickLinks = [
    { name: t.nav.home, href: '#hero' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.gallery, href: '#gallery' },
    { name: t.nav.contact, href: '#contact' }
  ];

  const services = [
    'Services & Tests',
    'Formation Professionnelle',
    'Vente d\'Équipements',
    'Certification',
    'Maintenance',
    'Support 24/7'
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-red-400 to-blue-400 bg-clip-text text-transparent mb-4">
                STEP UP SKILLS
              </h3>
              <p className="text-gray-300 leading-relaxed text-sm">
                Spécialistes en électricité et formation professionnelle. 
                Votre partenaire de confiance pour tous vos projets électriques.
              </p>
            </div>
            
            {/* Registration Info */}
            <div className="space-y-2 text-sm">
              <p className="text-gray-400">{t.footer.rccm}</p>
              <p className="text-gray-400">{t.footer.idnat}</p>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4">
              <a
                href="https://wa.me/243844700551"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-green-600 hover:bg-green-700 rounded-xl transition-colors duration-200"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/243825186688"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-green-600 hover:bg-green-700 rounded-xl transition-colors duration-200"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors duration-200"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Liens Rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-red-400 transition-colors duration-200 text-sm flex items-center group"
                  >
                    <span className="w-2 h-2 bg-red-600 rounded-full mr-3 group-hover:bg-red-400 transition-colors duration-200"></span>
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Nos Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="text-gray-300 text-sm flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-red-600/20 rounded-lg flex-shrink-0 mt-1">
                  <Phone className="w-4 h-4 text-red-400" />
                </div>
                <div className="text-sm">
                  <p className="text-gray-300">+243 84 470 0551</p>
                  <p className="text-gray-300">+243 82 518 6688</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-blue-600/20 rounded-lg flex-shrink-0 mt-1">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-sm">
                  <p className="text-gray-300">services@suskillscompany.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-green-600/20 rounded-lg flex-shrink-0 mt-1">
                  <MapPin className="w-4 h-4 text-green-400" />
                </div>
                <div className="text-sm">
                  <p className="text-gray-300">
                    Block E03, Camps Laurent Désiré Kabila<br />
                    Mont Ngafula, Kinshasa - RDC
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href="http://www.suskills.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-red-400 hover:text-red-300 transition-colors duration-200"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  www.suskills.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © 2024 {t.footer.company}. {t.footer.rights}.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>Entreprise privée certifiée</span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span>Services disponibles 24h/7j</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;