'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Coffee, Book, Heart } from 'lucide-react';

export default function EnvironmentSection() {
  const images = [
    {
      src: '/images/ambienteECravo.jpg',
      alt: 'Ambiente acolhedor com Cravo',
      title: 'Nossos Gatinhos'
    },
    {
      src: '/images/cafe.jpg',
      alt: 'Café especial',
      title: 'Cafés Artesanais'
    },
    {
      src: '/images/livro.jpg',
      alt: 'Livros e leitura',
      title: 'Biblioteca'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-evoe-light overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-6xl text-evoe-primary italic mb-4">
            Um Lugar Especial
          </h2>
          <p className="text-evoe-secondary/80 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Nosso ambiente é perfeito para um brunch relaxante, uma tarde de leitura 
            ou simplesmente para apreciar um bom café. E se você tiver sorte, pode 
            conhecer nossos gatinhos residentes, o <span className="font-semibold">Cravo</span> e 
            a <span className="font-semibold">Rosa</span>, que adoram fazer companhia aos clientes.
          </p>
        </motion.div>

        {/* Grid de Fotos - Desktop: 3 colunas | Mobile: 1 coluna */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Imagem */}
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                
                {/* Overlay com gradiente */}
                <div className="absolute inset-0 bg-gradient-to-t from-evoe-dark/80 via-evoe-dark/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                
                {/* Título */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <motion.h3 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.2 }}
                    className="text-white font-playfair text-2xl md:text-3xl italic"
                  >
                    {image.title}
                  </motion.h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-8 md:gap-12 mt-16"
        >
          <div className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-evoe-accent/10 flex items-center justify-center group-hover:bg-evoe-accent/20 transition-colors">
              <Coffee className="w-6 h-6 md:w-7 md:h-7 text-evoe-accent" />
            </div>
            <span className="text-sm md:text-base text-evoe-secondary font-medium">Brunch</span>
          </div>
          <div className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-evoe-accent/10 flex items-center justify-center group-hover:bg-evoe-accent/20 transition-colors">
              <Book className="w-6 h-6 md:w-7 md:h-7 text-evoe-accent" />
            </div>
            <span className="text-sm md:text-base text-evoe-secondary font-medium">Leitura</span>
          </div>
          <div className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-evoe-accent/10 flex items-center justify-center group-hover:bg-evoe-accent/20 transition-colors">
              <Heart className="w-6 h-6 md:w-7 md:h-7 text-evoe-accent" />
            </div>
            <span className="text-sm md:text-base text-evoe-secondary font-medium">Gatinhos</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
