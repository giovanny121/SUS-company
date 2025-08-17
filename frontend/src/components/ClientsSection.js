import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { partnerLogos } from '../data/mockData';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Building2, Award, Handshake, Star } from 'lucide-react';

const ClientsSection = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const clientProjects = [
    {
      icon: Building2,
      title: "SNEL",
      description: t.clients.snel,
      services: ["Pré-localisation des défauts", "Normes d'exploitation", "Travaux en hauteurs", "Sécurisation compteurs"],
      color: "blue"
    },
    {
      icon: Award,
      title: "KIBALI GOLD LINE",
      description: t.clients.kibali,
      services: ["Normes d'exploitation", "Électricité & Sécurité", "Jonction câbles", "Formation continue"],
      color: "yellow"
    },
    {
      icon: Handshake,
      title: "Ministère de l'Énergie",
      description: t.clients.ministry,
      services: ["Agrément officiel", "Prestataire certifié", "Services techniques", "Expertise reconnue"],
      color: "green"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        icon: 'text-blue-600',
        iconBg: 'bg-blue-100',
        border: 'border-blue-200',
        gradient: 'from-blue-50 to-blue-100'
      },
      yellow: {
        icon: 'text-yellow-600',
        iconBg: 'bg-yellow-100',
        border: 'border-yellow-200',
        gradient: 'from-yellow-50 to-yellow-100'
      },
      green: {
        icon: 'text-green-600',
        iconBg: 'bg-green-100',
        border: 'border-green-200',
        gradient: 'from-green-50 to-green-100'
      }
    };
    return colorMap[color];
  };

  return (
    <section id="clients" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.clients.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            {t.clients.subtitle}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-blue-900 mx-auto rounded-full"></div>
        </div>

        {/* Client Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {clientProjects.map((client, index) => {
            const IconComponent = client.icon;
            const colors = getColorClasses(client.color);
            
            return (
              <Card key={index} className={`group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg overflow-hidden`}>
                <CardContent className="p-0">
                  <div className={`bg-gradient-to-br ${colors.gradient} p-6 pb-8`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-2xl ${colors.iconBg}`}>
                        <IconComponent className={`w-8 h-8 ${colors.icon}`} />
                      </div>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {client.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {client.description}
                    </p>
                  </div>
                  
                  <div className="p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Services fournis:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {client.services.map((service, serviceIndex) => (
                        <div key={serviceIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-600 rounded-full flex-shrink-0"></div>
                          <span className="text-sm text-gray-700">{service}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Partner Logos Section */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Nos Partenaires de Confiance
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {partnerLogos.map((partner, index) => (
              <div key={partner.id} className="flex flex-col items-center group">
                <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-300 bg-white border border-gray-200">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <span className="mt-4 text-sm font-medium text-gray-700 text-center">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-red-600 mb-2">100+</div>
            <div className="text-gray-600">Projets Réalisés</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-700 mb-2">15+</div>
            <div className="text-gray-600">Années d'Expérience</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">50+</div>
            <div className="text-gray-600">Clients Satisfaits</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-600 mb-2">24/7</div>
            <div className="text-gray-600">Support Technique</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;