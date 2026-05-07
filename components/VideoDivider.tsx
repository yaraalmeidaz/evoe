'use client';

import { motion } from 'framer-motion';

export default function VideoDivider() {
  return (
    <motion.section
      initial={{ opacity: 0, scaleY: 0.8 }}
      whileInView={{ opacity: 1, scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative w-full h-48 md:h-64 lg:h-80 overflow-hidden"
    >
      {/* Vídeo de fundo */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/videoDivosoria.mp4" type="video/mp4" />
      </video>

      {/* Overlay com gradiente para suavizar */}
      <div className="absolute inset-0 bg-gradient-to-r from-evoe-primary/20 via-transparent to-evoe-primary/20" />

      {/* Efeito de brilho animado (tchan) */}
      <motion.div
        animate={{
          x: ['-100%', '200%'],
          opacity: [0, 0.3, 0]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatDelay: 2
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
        style={{ width: '30%' }}
      />
    </motion.section>
  );
}
