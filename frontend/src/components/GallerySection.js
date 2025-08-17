import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { galleryImages } from '../data/mockData';
import { Card, CardContent } from './ui/card';
import { Dialog, DialogContent, DialogTrigger } from './ui/dialog';
import { Badge } from './ui/badge';
import { ZoomIn, Image as ImageIcon } from 'lucide-react';

const GallerySection = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.gallery.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            {t.gallery.subtitle}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-blue-900 mx-auto rounded-full"></div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((image, index) => (
            <Dialog key={image.id}>
              <DialogTrigger asChild>
                <Card className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <CardContent className="p-0 relative">
                    <div className="relative overflow-hidden rounded-lg">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="text-center space-y-3">
                          <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                            <ZoomIn className="w-8 h-8 text-white" />
                          </div>
                          <p className="text-white font-semibold text-lg">
                            Voir en grand
                          </p>
                        </div>
                      </div>

                      {/* Badge */}
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-red-600 text-white px-3 py-1 rounded-full font-semibold">
                          {String(index + 1).padStart(2, '0')}
                        </Badge>
                      </div>
                    </div>
                    
                    {/* Title */}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-red-600 transition-colors duration-200">
                        {image.title}
                      </h3>
                      <div className="flex items-center mt-3 space-x-2">
                        <ImageIcon className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-500">Projet réalisé</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              
              <DialogContent className="max-w-4xl max-h-[90vh] p-0">
                <div className="relative">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {image.title}
                    </h3>
                    <p className="text-white/90">
                      {image.alt}
                    </p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-gray-50 to-blue-50 rounded-full px-6 py-3 border border-gray-200">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            <span className="text-gray-700 font-medium">
              Plus de 100 projets réalisés avec succès
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;