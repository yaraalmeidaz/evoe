'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, QrCode, Check } from 'lucide-react';
import { MenuItem } from '@/data/MenuData';

interface CartItem extends MenuItem {
  quantity: number;
}

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
}

export default function CartModal({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}: CartModalProps) {
  const [step, setStep] = useState<'cart' | 'table' | 'success'>('cart');
  const [tableNumber, setTableNumber] = useState('');
  const [orderMethod, setOrderMethod] = useState<'table' | 'qr'>('table');

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setStep('table');
  };

  const handleConfirmOrder = () => {
    if (orderMethod === 'table' && !tableNumber) {
      alert('Por favor, informe o número da mesa');
      return;
    }
    setStep('success');
    setTimeout(() => {
      onClose();
      setStep('cart');
      setTableNumber('');
      setOrderMethod('table');
    }, 3000);
  };

  const handleQRScan = () => {
    alert('Funcionalidade de QR Code será implementada em breve!');
    setOrderMethod('qr');
    setTableNumber('Detectado via QR');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[480px] bg-white shadow-2xl z-50 overflow-hidden"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="bg-evoe-primary text-evoe-light p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-6 h-6" />
                  <h2 className="text-2xl font-bold">
                    {step === 'cart' && 'Seu Pedido'}
                    {step === 'table' && 'Finalizar Pedido'}
                    {step === 'success' && 'Pedido Confirmado!'}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-evoe-light/10 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {step === 'cart' && (
                  <>
                    {items.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center">
                        <ShoppingBag className="w-24 h-24 text-evoe-secondary/30 mb-4" />
                        <p className="text-evoe-secondary text-lg">
                          Seu carrinho está vazio
                        </p>
                        <p className="text-evoe-secondary/60 text-sm mt-2">
                          Adicione itens do cardápio para começar seu pedido
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {items.map((item) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            className="bg-evoe-light rounded-xl p-4 flex gap-4"
                          >
                            <div className="flex-1">
                              <h3 className="font-semibold text-evoe-primary mb-1">
                                {item.name}
                              </h3>
                              <p className="text-sm text-evoe-secondary/70 mb-2">
                                R$ {item.price.toFixed(2).replace('.', ',')}
                              </p>
                              <div className="flex items-center gap-3">
                                <button
                                  onClick={() =>
                                    onUpdateQuantity(item.id, item.quantity - 1)
                                  }
                                  className="p-1 bg-white rounded-full hover:bg-evoe-accent/20 transition-colors"
                                >
                                  <Minus className="w-4 h-4 text-evoe-secondary" />
                                </button>
                                <span className="font-semibold text-evoe-primary w-8 text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    onUpdateQuantity(item.id, item.quantity + 1)
                                  }
                                  className="p-1 bg-white rounded-full hover:bg-evoe-accent/20 transition-colors"
                                >
                                  <Plus className="w-4 h-4 text-evoe-secondary" />
                                </button>
                              </div>
                            </div>
                            <div className="flex flex-col items-end justify-between">
                              <button
                                onClick={() => onRemoveItem(item.id)}
                                className="text-red-500 hover:text-red-700 text-sm"
                              >
                                Remover
                              </button>
                              <p className="font-bold text-evoe-primary">
                                R${' '}
                                {(item.price * item.quantity)
                                  .toFixed(2)
                                  .replace('.', ',')}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {step === 'table' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-evoe-primary mb-4">
                        Como deseja identificar seu pedido?
                      </h3>

                      <div className="space-y-4">
                        {/* Opção: Informar Mesa */}
                        <div
                          onClick={() => setOrderMethod('table')}
                          className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            orderMethod === 'table'
                              ? 'border-evoe-accent bg-evoe-accent/5'
                              : 'border-gray-200 hover:border-evoe-accent/50'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-medium text-evoe-primary">
                              Informar número da mesa
                            </span>
                            <div
                              className={`w-5 h-5 rounded-full border-2 ${
                                orderMethod === 'table'
                                  ? 'border-evoe-accent bg-evoe-accent'
                                  : 'border-gray-300'
                              }`}
                            >
                              {orderMethod === 'table' && (
                                <Check className="w-4 h-4 text-white" />
                              )}
                            </div>
                          </div>
                          {orderMethod === 'table' && (
                            <input
                              type="text"
                              value={tableNumber}
                              onChange={(e) => setTableNumber(e.target.value)}
                              placeholder="Ex: 12"
                              className="w-full px-4 py-2 border border-evoe-accent/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-evoe-accent"
                            />
                          )}
                        </div>

                        {/* Opção: Escanear QR Code */}
                        <div
                          onClick={handleQRScan}
                          className="p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-evoe-accent/50 transition-all"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-3 bg-evoe-accent/10 rounded-lg">
                              <QrCode className="w-6 h-6 text-evoe-accent" />
                            </div>
                            <div>
                              <p className="font-medium text-evoe-primary">
                                Escanear QR Code da mesa
                              </p>
                              <p className="text-sm text-evoe-secondary/70">
                                Identificação automática
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Resumo do Pedido */}
                    <div className="bg-evoe-light rounded-xl p-4">
                      <h4 className="font-semibold text-evoe-primary mb-3">
                        Resumo do Pedido
                      </h4>
                      <div className="space-y-2 text-sm">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            className="flex justify-between text-evoe-secondary"
                          >
                            <span>
                              {item.quantity}x {item.name}
                            </span>
                            <span>
                              R${' '}
                              {(item.price * item.quantity)
                                .toFixed(2)
                                .replace('.', ',')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6"
                    >
                      <Check className="w-12 h-12 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-evoe-primary mb-2">
                      Pedido Confirmado!
                    </h3>
                    <p className="text-evoe-secondary mb-1">
                      Mesa: {tableNumber}
                    </p>
                    <p className="text-evoe-secondary/70 text-sm">
                      Seu pedido está sendo preparado com carinho
                    </p>
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              {step !== 'success' && items.length > 0 && (
                <div className="border-t border-gray-200 p-6 bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-semibold text-evoe-secondary">
                      Total
                    </span>
                    <span className="text-2xl font-bold text-evoe-primary">
                      R$ {total.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={step === 'cart' ? handleCheckout : handleConfirmOrder}
                    className="w-full bg-evoe-accent text-evoe-dark font-semibold py-4 rounded-xl hover:bg-evoe-secondary hover:text-white transition-colors duration-300 shadow-lg"
                  >
                    {step === 'cart' ? 'Continuar' : 'Confirmar Pedido'}
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
