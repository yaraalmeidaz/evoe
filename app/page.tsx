'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from '@/components/LoadingScreen';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import EnvironmentSection from '@/components/EnvironmentSection';
import YogaSection from '@/components/YogaSection';
import MenuSection from '@/components/MenuSection';
import VideoDivider from '@/components/VideoDivider';
import CartModal from '@/components/CartModal';
import ReservationSection from '@/components/ReservationSection';
import Footer from '@/components/Footer';
import { MenuItem } from '@/data/MenuData';

interface CartItem extends MenuItem {
  quantity: number;
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    // Recuperar carrinho do localStorage
    const savedCart = localStorage.getItem('evoe-cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Erro ao carregar carrinho:', error);
      }
    }
  }, []);

  useEffect(() => {
    // Salvar carrinho no localStorage
    if (cartItems.length > 0) {
      localStorage.setItem('evoe-cart', JSON.stringify(cartItems));
    } else {
      localStorage.removeItem('evoe-cart');
    }
  }, [cartItems]);

  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existingItem = prev.find((i) => i.id === item.id);
      if (existingItem) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const getTotalItemsCount = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <main className="min-h-screen">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />
        ) : (
          <>
            <Navbar
              cartItemsCount={getTotalItemsCount()}
              onCartClick={() => setIsCartOpen(true)}
            />
            <HeroSection />
            <EnvironmentSection />
            <YogaSection />
            <MenuSection onAddToCart={handleAddToCart} />
            <VideoDivider />
            <ReservationSection />
            <Footer />
            <CartModal
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
              items={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
            />
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
