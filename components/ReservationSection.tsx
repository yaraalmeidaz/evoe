'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Calendar, Clock, Users, Mail, Phone, User, Check } from 'lucide-react';

export default function ReservationSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="reservation"
      className="relative py-16 md:py-24 bg-evoe-light overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="font-playfair text-4xl md:text-6xl text-evoe-primary italic mb-4">
              Reserve sua Mesa
            </h2>
            <p className="text-evoe-secondary/80 text-base md:text-lg max-w-2xl mx-auto">
              Garanta seu lugar em nosso ambiente único e acolhedor
            </p>
          </motion.div>

          {/* Layout Split: Foto + Formulário */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Foto do Ambiente - Escondida em mobile, 3 colunas no desktop */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block lg:col-span-3"
            >
              <div className="sticky top-24 h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/reservas.jpg"
                  alt="Ambiente Evoé para reservas"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 0vw, 60vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-evoe-dark/40 to-transparent" />
                <div className="absolute top-0 left-0 right-0 p-10">
                  <p className="text-white text-2xl font-playfair italic drop-shadow-lg">
                    "Momentos especiais merecem lugares especiais"
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Card com Formulário - 2 colunas no desktop */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative backdrop-blur-xl bg-white border border-evoe-accent/10 rounded-3xl p-6 md:p-10 shadow-xl lg:col-span-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-evoe-accent/5 to-transparent rounded-3xl" />

              <div className="relative z-10">
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Linha 1: Nome */}
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-evoe-accent">
                        <User className="w-5 h-5" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Seu nome completo"
                        className="w-full pl-12 pr-4 py-4 bg-evoe-light border border-evoe-accent/20 rounded-xl text-evoe-primary placeholder-evoe-secondary/50 focus:outline-none focus:ring-2 focus:ring-evoe-accent focus:border-evoe-accent transition-all"
                      />
                    </div>

                    {/* Linha 2: Email */}
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-evoe-accent">
                        <Mail className="w-5 h-5" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Seu e-mail"
                        className="w-full pl-12 pr-4 py-4 bg-evoe-light border border-evoe-accent/20 rounded-xl text-evoe-primary placeholder-evoe-secondary/50 focus:outline-none focus:ring-2 focus:ring-evoe-accent focus:border-evoe-accent transition-all"
                      />
                    </div>

                    {/* Linha 3: Telefone */}
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-evoe-accent">
                        <Phone className="w-5 h-5" />
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="Seu telefone"
                        className="w-full pl-12 pr-4 py-4 bg-evoe-light border border-evoe-accent/20 rounded-xl text-evoe-primary placeholder-evoe-secondary/50 focus:outline-none focus:ring-2 focus:ring-evoe-accent focus:border-evoe-accent transition-all"
                      />
                    </div>

                    {/* Linha 4: Data */}
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-evoe-accent">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        placeholder="dd/mm/aaaa"
                        className="w-full pl-12 pr-4 py-4 bg-evoe-light border border-evoe-accent/20 rounded-xl text-evoe-primary focus:outline-none focus:ring-2 focus:ring-evoe-accent focus:border-evoe-accent transition-all"
                      />
                    </div>

                    {/* Linha 5: Horário */}
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-evoe-accent">
                        <Clock className="w-5 h-5" />
                      </div>
                      <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        placeholder="--:--"
                        className="w-full pl-12 pr-4 py-4 bg-evoe-light border border-evoe-accent/20 rounded-xl text-evoe-primary focus:outline-none focus:ring-2 focus:ring-evoe-accent focus:border-evoe-accent transition-all"
                      />
                    </div>

                    {/* Linha 6: Pessoas */}
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-evoe-accent">
                        <Users className="w-5 h-5" />
                      </div>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-4 bg-evoe-light border border-evoe-accent/20 rounded-xl text-evoe-primary focus:outline-none focus:ring-2 focus:ring-evoe-accent focus:border-evoe-accent transition-all appearance-none cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                          <option key={num} value={num} className="bg-white">
                            {num} {num === 1 ? 'pessoa' : 'pessoas'}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Botão de Submit */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-evoe-accent text-evoe-dark font-bold py-5 rounded-xl hover:bg-evoe-secondary hover:text-white transition-all duration-300 shadow-lg hover:shadow-2xl"
                    >
                      Confirmar Reserva
                    </motion.button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                      <Check className="w-12 h-12 text-white" />
                    </motion.div>
                    <h3 className="text-3xl font-bold text-evoe-primary mb-3">
                      Reserva Confirmada!
                    </h3>
                    <p className="text-evoe-secondary/80 text-lg">
                      Enviamos uma confirmação para o seu e-mail
                    </p>
                    <p className="text-evoe-secondary/60 mt-2">
                      Estamos ansiosos para recebê-lo
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Informações Adicionais */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 text-center text-evoe-secondary/80"
          >
            <p className="text-sm">
              Dúvidas? Entre em contato conosco pelo Instagram{' '}
              <a
                href="https://instagram.com/evoecafe"
                target="_blank"
                rel="noopener noreferrer"
                className="text-evoe-accent hover:text-evoe-secondary transition-colors underline font-medium"
              >
                @evoecafe
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
