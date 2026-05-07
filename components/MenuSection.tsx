'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  Plus,
  Leaf,
  Coffee,
  Snowflake,
  CupSoda,
  Sandwich,
  Utensils,
  ChefHat,
  Cake,
  GlassWater,
  Wine,
  Beer,
} from 'lucide-react';
import { getItemsByCategory, categories, MenuItem } from '@/data/MenuData';


interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

const categoryIconMap: Record<string, React.ElementType> = {
  Cafés: Coffee,
  Frapês: Snowflake,
  Milkshakes: CupSoda,
  Sanduíches: Sandwich,
  Tapiocas: Utensils,
  Aperitivos: ChefHat,
  Doces: Cake,
  Bebidas: GlassWater,
  Drinks: Wine,
  Cervejas: Beer,
  Vinhos: Wine,
};

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const currentItems = getItemsByCategory(selectedCategory);

  return (
    <section id="menu" className="relative min-h-screen py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/cafe2.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-evoe-dark/75" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-6xl md:text-7xl text-white italic mb-4">
            Nosso Cardápio
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Sabores únicos preparados com carinho e ingredientes selecionados
          </p>
        </motion.div>

        {/* Filtro de Categorias */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 relative"
        >
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-evoe-dark/60 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-evoe-dark/60 to-transparent z-10 pointer-events-none" />

          <div className="overflow-x-auto scrollbar-hide px-4 py-3">
            <div className="flex gap-3 min-w-max justify-start md:justify-center pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 whitespace-nowrap backdrop-blur-md border ${
                    selectedCategory === category
                      ? 'bg-white/30 text-white border-white/50 shadow-lg scale-105'
                      : 'bg-white/10 text-white/70 border-white/20 hover:bg-white/20 hover:text-white hover:scale-105'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Grid de Itens */}
        <div className="max-w-6xl mx-auto min-h-[560px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6"
            >
              {currentItems.map((item, index) => {
                const Icon = categoryIconMap[item.category] ?? Utensils;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    onHoverStart={() => setHoveredItem(item.id)}
                    onHoverEnd={() => setHoveredItem(null)}
                    className="group relative backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-3 md:p-6 shadow-lg hover:shadow-2xl hover:bg-white/15 transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Badges */}
                    <div className="absolute top-2 right-2 md:top-4 md:right-4 flex gap-1 md:gap-2">
                      {item.isVegan && (
                        <div className="backdrop-blur-sm bg-green-500/80 text-white p-1 md:p-1.5 rounded-full border border-green-400/30">
                          <Leaf className="w-3 h-3 md:w-4 md:h-4" />
                        </div>
                      )}
                      {item.isVegetarian && !item.isVegan && (
                        <div className="backdrop-blur-sm bg-green-400/80 text-white p-1 md:p-1.5 rounded-full border border-green-300/30">
                          <Leaf className="w-3 h-3 md:w-4 md:h-4" />
                        </div>
                      )}
                    </div>

                    {/* Ícone + Nome */}
                    <div className="mb-3 md:mb-4">
                      <div className="flex items-center gap-2 md:gap-3 mb-2 pr-6 md:pr-12">
                        <div className="flex-shrink-0 p-1.5 md:p-2 rounded-lg backdrop-blur-sm bg-white/15 border border-white/25">
                          <Icon className="w-4 h-4 md:w-5 md:h-5 text-white/80" />
                        </div>
                        <h3 className="text-sm md:text-xl font-semibold text-white leading-snug">
                          {item.name}
                        </h3>
                      </div>
                      {item.description && (
                        <p className="hidden md:block text-sm text-white/55 mb-3 pl-1">
                          {item.description}
                        </p>
                      )}
                      {item.subcategory && (
                        <span className="hidden md:inline-block text-xs text-evoe-accent bg-evoe-accent/15 border border-evoe-accent/25 px-3 py-1 rounded-full">
                          {item.subcategory}
                        </span>
                      )}
                    </div>

                    {/* Preço e Botão */}
                    <div className="flex items-center justify-between">
                      <div className="text-base md:text-2xl font-bold text-white">
                        R$ {item.price.toFixed(2).replace('.', ',')}
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onAddToCart(item)}
                        className="backdrop-blur-sm bg-white/20 border border-white/30 text-white p-2 md:p-3 rounded-full hover:bg-white/35 transition-colors duration-300 shadow-md"
                      >
                        <Plus className="w-4 h-4 md:w-5 md:h-5" />
                      </motion.button>
                    </div>

                    {/* Efeito de hover */}
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: hoveredItem === item.id ? 1 : 0 }}
                      className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-b-2xl"
                      style={{ transformOrigin: 'left' }}
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
