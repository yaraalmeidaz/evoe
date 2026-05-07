'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onLoadingComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-evoe-primary"
    >
      <div className="flex flex-col items-center gap-8">
        {/* Ícone de Loading Girando */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="relative w-32 h-32 md:w-40 md:h-40"
        >
          <Image
            src="/images/loading.png"
            alt="Carregando..."
            fill
            className="object-contain"
            priority
          />
        </motion.div>

        {/* Nome da marca com animação de fade */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-center"
        >
          <h1 className="font-playfair text-6xl text-evoe-accent italic mb-2">
            Evoé
          </h1>
          <p className="text-evoe-light/70 text-sm tracking-wider uppercase">
            Cafeteria Boêmia
          </p>
        </motion.div>

        {/* Barra de progresso */}
        <div className="w-64 h-1 bg-evoe-accent/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-evoe-accent"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </motion.div>
  );
}
