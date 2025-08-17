import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { ceoImage } from '../data/mockData';
import { Card, CardContent } from './ui/card';
import { Target, Eye, CheckCircle } from 'lucide-react';

const AboutSection = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.about.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-blue-900 mx-auto rounded-full"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text Content */}
          <div className="space-y-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              {t.about.description}
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              {t.about.mission}
            </p>

            {/* Objectives Card */}
            <Card className="border-l-4 border-l-red-600 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-full bg-red-100">
                    <Target className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {t.about.objective}
                    </h3>
                    <p className="text-gray-700">
                      {t.about.objectiveText}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Vision Card */}
            <Card className="border-l-4 border-l-blue-900 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-full bg-blue-100">
                    <Eye className="w-6 h-6 text-blue-900" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {t.about.vision}
                    </h3>
                    <p className="text-gray-700">
                      {t.about.visionText}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CEO Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={ceoImage.src}
                  alt={ceoImage.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-700">Direction</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What Distinguishes Us */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            {t.about.distinctions}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="p-3 rounded-full bg-red-100 flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <span className="text-2xl font-bold text-red-600 block mb-2">01</span>
                <p className="text-gray-700 font-medium">
                  {t.about.distinction1}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="p-3 rounded-full bg-red-100 flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <span className="text-2xl font-bold text-red-600 block mb-2">02</span>
                <p className="text-gray-700 font-medium">
                  {t.about.distinction2}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="p-3 rounded-full bg-red-100 flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <span className="text-2xl font-bold text-red-600 block mb-2">03</span>
                <p className="text-gray-700 font-medium">
                  {t.about.distinction3}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;