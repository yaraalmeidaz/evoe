'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Leaf } from 'lucide-react';
import { menuData, categories, getItemsByCategory, MenuItem } from '@/data/MenuData';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const currentItems = getItemsByCategory(selectedCategory);

  return (
    <section id="menu" className="min-h-screen bg-evoe-light py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-6xl md:text-7xl text-evoe-primary italic mb-4">
            Nosso Cardápio
          </h2>
          <p className="text-evoe-secondary text-lg max-w-2xl mx-auto">
            Sabores únicos preparados com carinho e ingredientes selecionados
          </p>
        </motion.div>

        {/* Filtro de Categorias - Scroll Horizontal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 relative"
        >
          {/* Gradientes nas bordas para indicar scroll */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-evoe-light to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-evoe-light to-transparent z-10 pointer-events-none" />
          
          <div className="overflow-x-auto scrollbar-hide px-4">
            <div className="flex gap-3 min-w-max justify-start md:justify-center pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-evoe-primary text-evoe-light shadow-lg scale-105'
                      : 'bg-white text-evoe-secondary hover:bg-evoe-primary/10 hover:scale-105'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Grid de Itens */}
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {currentItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onHoverStart={() => setHoveredItem(item.id)}
                  onHoverEnd={() => setHoveredItem(null)}
                  className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Badges */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    {item.isVegan && (
                      <div className="bg-green-500 text-white p-1.5 rounded-full">
                        <Leaf className="w-4 h-4" />
                      </div>
                    )}
                    {item.isVegetarian && !item.isVegan && (
                      <div className="bg-green-400 text-white p-1.5 rounded-full">
                        <Leaf className="w-4 h-4" />
                      </div>
                    )}
                  </div>

                  {/* Conteúdo do Card */}
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold text-evoe-primary mb-2 pr-12">
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className="text-sm text-evoe-secondary/70 mb-3">
                        {item.description}
                      </p>
                    )}
                    {item.subcategory && (
                      <span className="inline-block text-xs text-evoe-accent bg-evoe-accent/10 px-3 py-1 rounded-full">
                        {item.subcategory}
                      </span>
                    )}
                  </div>

                  {/* Preço e Botão */}
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-evoe-primary">
                      R$ {item.price.toFixed(2).replace('.', ',')}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onAddToCart(item)}
                      className="bg-evoe-accent text-evoe-dark p-3 rounded-full hover:bg-evoe-secondary hover:text-white transition-colors duration-300 shadow-md"
                    >
                      <Plus className="w-5 h-5" />
                    </motion.button>
                  </div>

                  {/* Efeito de hover */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: hoveredItem === item.id ? 1 : 0 }}
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-evoe-accent to-evoe-secondary rounded-b-2xl"
                    style={{ transformOrigin: 'left' }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
