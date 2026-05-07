'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { MapPin, Clock, Instagram, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-evoe-primary text-evoe-light py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo e Descrição */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-playfair text-5xl text-evoe-accent italic mb-4">
              Evoé
            </h3>
            <p className="text-evoe-light/70 text-sm leading-relaxed">
              Um espaço único onde café, arte, literatura e natureza se encontram
              para criar momentos inesquecíveis.
            </p>
          </motion.div>

          {/* Localização e Horário */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-evoe-accent">
              Informações
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-evoe-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-evoe-light/90 text-sm">
                    R. 91, 489 - St. Sul
                  </p>
                  <p className="text-evoe-light/90 text-sm">Goiânia - GO</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-evoe-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-evoe-light/90 text-sm">Abrimos às 15:00</p>
                  <p className="text-evoe-light/70 text-xs mt-1">
                    Segunda a Domingo
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Redes Sociais */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-evoe-accent">
              Conecte-se
            </h4>
            <div className="space-y-3">
              <a
                href="https://instagram.com/evoecafe"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-evoe-light/90 hover:text-evoe-accent transition-colors group"
              >
                <div className="p-2 bg-evoe-accent/10 rounded-lg group-hover:bg-evoe-accent/20 transition-colors">
                  <Instagram className="w-5 h-5" />
                </div>
                <span className="text-sm">@evoecafe</span>
              </a>
            </div>

            {/* Newsletter ou CTA */}
            <div className="mt-6 p-4 bg-evoe-accent/5 rounded-lg border border-evoe-accent/20">
              <p className="text-evoe-light/80 text-sm mb-2">
                Siga-nos no Instagram para novidades e promoções
              </p>
              <a
                href="https://instagram.com/evoecafe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-evoe-accent hover:text-evoe-light text-sm font-semibold transition-colors"
              >
                Seguir agora →
              </a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-evoe-light/10 pt-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col md:flex-row items-center justify-between gap-4"
          >
            <p className="text-evoe-light/60 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Evoé Cafeteria. Todos os direitos
              reservados.
            </p>
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3">
              <span className="text-evoe-light/60 text-sm">Desenvolvido por</span>
              <a
                href="https://nimmy.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-all duration-300 hover:scale-105 hover:brightness-110"
                aria-label="Nimmy - Agência Digital"
              >
                <div className="relative w-32 h-12 md:w-40 md:h-14">
                  <Image
                    src="/images/nimmyLogo.png"
                    alt="Nimmy"
                    fill
                    className="object-contain"
                  />
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
