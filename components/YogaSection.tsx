'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function YogaSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-evoe-light to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10 md:mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-evoe-accent" />
              <span className="text-evoe-accent text-sm md:text-base tracking-wider uppercase font-medium">
                Bem-estar
              </span>
              <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-evoe-accent" />
            </div>
            <h2 className="font-playfair text-4xl md:text-6xl text-evoe-primary italic mb-6">
              Yoga no Jardim
            </h2>
            <p className="text-evoe-secondary/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Conecte-se com a natureza em nosso jardim tranquilo. 
              Um espaço perfeito para praticar yoga, meditar e encontrar paz no meio da cidade.
            </p>
          </motion.div>

          {/* Vídeo */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
                poster="/images/cafe.jpg"
              >
                <source src="/videos/yogavideo.mp4" type="video/mp4" />
                Seu navegador não suporta vídeos.
              </video>
              
              {/* Overlay sutil */}
              <div className="absolute inset-0 bg-gradient-to-t from-evoe-dark/20 to-transparent pointer-events-none" />
            </div>

            {/* Decoração */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
              className="absolute -bottom-6 -right-6 w-24 h-24 md:w-32 md:h-32 bg-evoe-accent/20 rounded-full blur-2xl"
            />
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
              className="absolute -top-6 -left-6 w-20 h-20 md:w-28 md:h-28 bg-evoe-accent/10 rounded-full blur-2xl"
            />
          </motion.div>

          {/* Mensagem */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-10 md:mt-12"
          >
            <p className="text-evoe-secondary/60 text-sm md:text-base italic">
              "Um refúgio de tranquilidade no coração de Goiânia"
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
