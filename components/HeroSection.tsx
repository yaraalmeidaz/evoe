'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Coffee, BookOpen, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    menuSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToReservation = () => {
    const reservationSection = document.getElementById('reservation');
    reservationSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Imagem de fundo */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Evoé Cafeteria"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Logo Branca */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              duration: 1.2, 
              delay: 0.3,
              type: 'spring',
              stiffness: 100
            }}
            className="mb-8"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
              <Image
                src="/images/evoeLogoBranco.png"
                alt="Evoé Logo"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
            <div className="flex items-center justify-center gap-3 mt-6">
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="h-px w-12 bg-evoe-light/60" 
              />
              <p className="text-evoe-light text-base md:text-lg tracking-[0.3em] uppercase font-light">
                Cafeteria Boêmia
              </p>
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="h-px w-12 bg-evoe-light/60" 
              />
            </div>
          </motion.div>

          {/* Descrição */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-evoe-light/90 text-xl md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Um refúgio no coração de Goiânia. Café de qualidade, arte, livros e natureza em um ambiente único.
          </motion.p>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex flex-wrap justify-center gap-8 mb-16"
          >
            <div className="flex items-center gap-3 text-evoe-light">
              <Coffee className="w-6 h-6 text-evoe-accent" />
              <span className="text-sm tracking-wider uppercase">Cafés Especiais</span>
            </div>
            <div className="flex items-center gap-3 text-evoe-light">
              <BookOpen className="w-6 h-6 text-evoe-accent" />
              <span className="text-sm tracking-wider uppercase">Biblioteca</span>
            </div>
            <div className="flex items-center gap-3 text-evoe-light">
              <Sparkles className="w-6 h-6 text-evoe-accent" />
              <span className="text-sm tracking-wider uppercase">Jardim & Arte</span>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <button
              onClick={scrollToMenu}
              className="group relative px-10 py-4 bg-evoe-accent text-evoe-dark font-semibold tracking-wider uppercase rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-evoe-accent/50"
            >
              <span className="relative z-10">Ver Cardápio</span>
              <div className="absolute inset-0 bg-evoe-light transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </button>

            <button
              onClick={scrollToReservation}
              className="group relative px-10 py-4 border-2 border-evoe-accent text-evoe-accent font-semibold tracking-wider uppercase rounded-full transition-all duration-300 hover:bg-evoe-accent hover:text-evoe-dark hover:scale-105"
            >
              Reservar Mesa
            </button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-20"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block"
            >
              <div className="w-6 h-10 border-2 border-evoe-accent rounded-full flex items-start justify-center p-2">
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1.5 h-1.5 bg-evoe-accent rounded-full"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
