import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Settings, GraduationCap, ShoppingCart, CheckCircle } from 'lucide-react';

const ServicesSection = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const services = [
    {
      icon: Settings,
      title: t.services.service1.title,
      description: t.services.service1.description,
      items: t.services.service1.items,
      color: 'red',
      bgGradient: 'from-red-50 to-red-100'
    },
    {
      icon: GraduationCap,
      title: t.services.service2.title,
      description: t.services.service2.description,
      items: t.services.service2.items,
      color: 'blue',
      bgGradient: 'from-blue-50 to-blue-100'
    },
    {
      icon: ShoppingCart,
      title: t.services.service3.title,
      description: t.services.service3.description,
      items: t.services.service3.items,
      color: 'gray',
      bgGradient: 'from-gray-50 to-gray-100'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      red: {
        icon: 'text-red-600',
        iconBg: 'bg-red-100',
        badge: 'bg-red-600',
        number: 'text-red-600'
      },
      blue: {
        icon: 'text-blue-700',
        iconBg: 'bg-blue-100',
        badge: 'bg-blue-700',
        number: 'text-blue-700'
      },
      gray: {
        icon: 'text-gray-700',
        iconBg: 'bg-gray-100',
        badge: 'bg-gray-700',
        number: 'text-gray-700'
      }
    };
    return colorMap[color];
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.services.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez nos trois pôles d'expertise pour répondre à tous vos besoins électriques
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-blue-900 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const colors = getColorClasses(service.color);
            
            return (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
                <CardHeader className={`bg-gradient-to-br ${service.bgGradient} rounded-t-lg pb-8`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-4 rounded-2xl ${colors.iconBg}`}>
                      <IconComponent className={`w-8 h-8 ${colors.icon}`} />
                    </div>
                    <Badge className={`${colors.badge} text-white px-3 py-1 text-sm font-semibold rounded-full`}>
                      {String(index + 1).padStart(2, '0')}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors">
                    {service.title}
                  </CardTitle>
                  <p className="text-gray-700 mt-3 leading-relaxed">
                    {service.description}
                  </p>
                </CardHeader>
                
                <CardContent className="p-6">
                  <div className="space-y-3">
                    {service.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-start space-x-3 group/item">
                        <div className="flex-shrink-0 mt-1">
                          <CheckCircle className={`w-5 h-5 ${colors.icon} group-hover/item:scale-110 transition-transform duration-200`} />
                        </div>
                        <span className="text-gray-700 text-sm font-medium group-hover/item:text-gray-900 transition-colors">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-gray-700 font-medium">Services disponibles 24h/7j</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;