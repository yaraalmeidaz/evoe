'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import Image from 'next/image';

const images = [
  { src: '/images/ambienteECravo.jpg', title: 'Nossos Gatinhos' },
  { src: '/images/cafe.jpg', title: 'Cafés Artesanais' },
  { src: '/images/livro.jpg', title: 'Biblioteca' },
  { src: '/images/cafe2.jpg', title: 'Grãos Especiais' },
  { src: '/images/cafe5.jpg', title: 'Área Externa' },
  { src: '/images/cafe6.jpg', title: 'Experiência' },
];

const infiniteImages = [...images, ...images, ...images];

const DESKTOP = { cardWidth: 270, cardGap: 14, heightMin: 260, heightMax: 480 };
const MOBILE  = { cardWidth: 155, cardGap: 10, heightMin: 140, heightMax: 220 };

export default function EnvironmentSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animationRef = useRef<number>(0);
  const scrollRef = useRef<number>(0);
  const dimsRef = useRef(DESKTOP);

  const [dims, setDims] = useState(DESKTOP);

  useEffect(() => {
    const update = () => {
      const d = window.innerWidth < 768 ? MOBILE : DESKTOP;
      setDims(d);
      dimsRef.current = d;
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const updateCardStyles = useCallback(() => {
    const { heightMin, heightMax } = dimsRef.current;
    const screenCenterX = window.innerWidth / 2;

    cardRefs.current.forEach((card) => {
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const distance = Math.abs(screenCenterX - cardCenterX);

      const maxDist = window.innerWidth * 0.52;
      const t = Math.min(distance / maxDist, 1);

      const height = heightMax - t * t * (heightMax - heightMin);
      const opacity = 1 - t * 0.42;

      card.style.height = `${Math.round(height)}px`;
      card.style.opacity = `${opacity.toFixed(2)}`;
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    cancelAnimationFrame(animationRef.current);

    const startScroll = container.scrollWidth / 3;
    container.scrollLeft = startScroll;
    scrollRef.current = startScroll;

    const animate = () => {
      scrollRef.current += 1.2;
      container.scrollLeft = scrollRef.current;

      if (scrollRef.current >= (container.scrollWidth * 2) / 3) {
        scrollRef.current -= container.scrollWidth / 3;
        container.scrollLeft = scrollRef.current;
      }

      updateCardStyles();
      animationRef.current = requestAnimationFrame(animate);
    };

    const timeout = setTimeout(() => {
      updateCardStyles();
      animationRef.current = requestAnimationFrame(animate);
    }, 50);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(animationRef.current);
    };
  }, [updateCardStyles, dims]);

  return (
    <section
      className="bg-[#f5f2eb]"
      style={{ paddingTop: '88px', paddingBottom: '72px', overflow: 'hidden' }}
    >
      <style dangerouslySetInnerHTML={{
        __html: `
          .env-scroll::-webkit-scrollbar { display: none; }
          .env-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        `
      }} />

      {/* Cabeçalho */}
      <div className="text-center px-6" style={{ marginBottom: '52px' }}>
        <p
          className="text-evoe-accent text-xs tracking-[0.35em] uppercase font-semibold"
          style={{ marginBottom: '16px' }}
        >
          Nosso Espaço
        </p>
        <h2
          className="font-playfair text-3xl md:text-5xl lg:text-6xl text-[#3a2e25] italic"
          style={{ marginBottom: '20px' }}
        >
          Um Lugar Especial
        </h2>
        <div className="flex items-center justify-center gap-3" style={{ marginBottom: '22px' }}>
          <div style={{ height: '1px', width: '56px', background: '#D4A574', opacity: 0.55 }} />
          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#D4A574' }} />
          <div style={{ height: '1px', width: '56px', background: '#D4A574', opacity: 0.55 }} />
        </div>
        <p className="text-[#7a6b5d] text-sm md:text-lg max-w-2xl mx-auto leading-relaxed font-light">
          Nosso ambiente é perfeito para um brunch relaxante, uma tarde de leitura ou
          simplesmente para apreciar um bom café. E se você tiver sorte, pode conhecer
          nossos gatinhos residentes, o{' '}
          <span className="italic text-[#5c4a3a] font-medium">Cravo</span> e a{' '}
          <span className="italic text-[#5c4a3a] font-medium">Rosa</span>, que adoram
          fazer companhia aos clientes.
        </p>
      </div>

      {/* Carrossel */}
      <div style={{ overflow: 'hidden' }}>
        <div
          ref={containerRef}
          className="env-scroll pointer-events-none select-none"
          style={{
            display: 'flex',
            alignItems: 'center',
            overflowX: 'scroll',
            gap: `${dims.cardGap}px`,
            paddingLeft: `calc(50vw - ${dims.cardWidth / 2}px)`,
            paddingRight: `calc(50vw - ${dims.cardWidth / 2}px)`,
            height: `${dims.heightMax + 32}px`,
          }}
        >
          {infiniteImages.map((image, index) => (
            <div
              key={index}
              ref={(el) => { cardRefs.current[index] = el; }}
              style={{
                width: `${dims.cardWidth}px`,
                height: `${dims.heightMax}px`,
                flexShrink: 0,
                borderRadius: '18px',
                overflow: 'hidden',
                position: 'relative',
                transition: 'height 0.09s ease-out, opacity 0.09s ease-out',
                willChange: 'height, opacity',
                boxShadow: '0 6px 28px rgba(44, 24, 16, 0.14)',
              }}
            >
              <Image
                src={image.src}
                alt={image.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 155px, 270px"
                priority={index < 9}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(26,15,10,0.70) 0%, rgba(26,15,10,0.10) 45%, transparent 100%)',
                }}
              />
              <p
                className="font-playfair italic"
                style={{
                  position: 'absolute',
                  bottom: '14px',
                  left: 0,
                  right: 0,
                  textAlign: 'center',
                  color: '#F5F1ED',
                  fontSize: dims.cardWidth < 200 ? '0.8rem' : '1.1rem',
                  letterSpacing: '0.03em',
                  margin: 0,
                }}
              >
                {image.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
