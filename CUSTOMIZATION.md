# Guia de Customização - Evoé

## 🎨 Personalizando o Visual

### Cores do Tema

Edite `tailwind.config.js`:

```javascript
evoe: {
  primary: '#2C1810',    // Cor de texto principal e fundos escuros
  secondary: '#8B4513',  // Cor de texto secundário
  accent: '#D4A574',     // Botões, destaques, links
  light: '#F5F1ED',      // Fundos claros
  dark: '#1A0F0A',       // Fundos muito escuros
}
```

### Fontes

**Trocar Montserrat por outra fonte:**

1. Adicione a nova fonte em `public/fonts/`
2. Atualize `app/globals.css`:

```css
@font-face {
  font-family: 'SuaFonte';
  src: url('/fonts/SuaFonte/SuaFonte-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
}
```

3. Atualize `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['var(--font-sua-fonte)', 'system-ui', 'sans-serif'],
}
```

### Animações

**Ajustar velocidade das animações:**

Em qualquer componente, procure por `duration`:

```tsx
// Rápido (0.3s)
<motion.div transition={{ duration: 0.3 }}>

// Normal (0.6s)
<motion.div transition={{ duration: 0.6 }}>

// Lento (1.2s)
<motion.div transition={{ duration: 1.2 }}>
```

## 📝 Editando Conteúdo

### Textos do Hero

Arquivo: `components/HeroSection.tsx`

```tsx
<h1>Evoé</h1>  {/* Nome da cafeteria */}
<p>Cafeteria Boêmia</p>  {/* Subtítulo */}
<p>Um refúgio no coração de Goiânia...</p>  {/* Descrição */}
```

### Informações do Footer

Arquivo: `components/Footer.tsx`

```tsx
// Endereço
<p>R. 91, 489 - St. Sul</p>
<p>Goiânia - GO</p>

// Horário
<p>Abrimos às 15:00</p>

// Instagram
<a href="https://instagram.com/evoecafe">@evoecafe</a>
```

## 🍽️ Gerenciando o Cardápio

### Adicionar Nova Categoria

1. Edite `data/MenuData.ts`
2. Adicione na array `categories`:

```typescript
export const categories = [
  'Cafés',
  'Frapês',
  'SuaNovaCategoria',  // Adicione aqui
  // ...
];
```

3. Adicione itens com essa categoria:

```typescript
{ 
  id: 'item-1', 
  name: 'Nome do Item', 
  price: 29.90, 
  category: 'SuaNovaCategoria',
  description: 'Descrição opcional'
}
```

### Marcar Item como Vegano/Vegetariano

```typescript
{ 
  id: 'item-1', 
  name: 'Salada Bowl', 
  price: 32.90, 
  category: 'Saladas',
  isVegan: true,        // Badge verde escuro
  isVegetarian: false   // Não use ambos ao mesmo tempo
}
```

### Remover Itens

Simplesmente delete o objeto do array em `data/MenuData.ts`.

### Alterar Preços

```typescript
{ 
  id: 'cafe-1', 
  name: 'Cafezão', 
  price: 9.90,  // Altere o valor aqui
  category: 'Cafés'
}
```

## 🖼️ Adicionando Imagens

### Logo/Favicon

1. Adicione `favicon.ico` em `public/`
2. Adicione `logo.png` em `public/images/`
3. Use no componente:

```tsx
import Image from 'next/image';

<Image 
  src="/images/logo.png" 
  alt="Evoé Logo" 
  width={200} 
  height={100}
/>
```

### Imagem de Fundo do Hero

Edite `components/HeroSection.tsx`:

```tsx
// Remova o comentário e adicione:
<div className="absolute inset-0">
  <Image 
    src="/images/hero-background.jpg" 
    alt="Cafeteria" 
    fill
    className="object-cover"
    priority
  />
</div>
```

### Imagens de Fundo nas Reservas

Edite `components/ReservationSection.tsx`:

```tsx
<div className="absolute inset-0">
  <Image 
    src="/images/reservation-bg.jpg" 
    alt="Ambiente" 
    fill
    className="object-cover"
  />
  <div className="absolute inset-0 bg-black/40" />
</div>
```

## 🎯 Funcionalidades Extras

### Adicionar WhatsApp no Footer

Edite `components/Footer.tsx`:

```tsx
import { Phone } from 'lucide-react';

// No JSX:
<a
  href="https://wa.me/5562999999999"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-3"
>
  <Phone className="w-5 h-5" />
  <span>(62) 9 9999-9999</span>
</a>
```

### Adicionar Seção "Sobre Nós"

Crie `components/AboutSection.tsx`:

```tsx
'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="py-24 bg-evoe-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="font-playfair text-6xl text-evoe-primary italic mb-6">
            Nossa História
          </h2>
          <p className="text-evoe-secondary text-lg leading-relaxed">
            Sua história aqui...
          </p>
        </motion.div>
      </div>
    </section>
  );
}
```

Adicione em `app/page.tsx`:

```tsx
import AboutSection from '@/components/AboutSection';

// No JSX:
<HeroSection />
<AboutSection />  {/* Adicione aqui */}
<MenuSection />
```

### Integrar com Sistema de Pagamento

Para adicionar pagamento real, você precisará:

1. Escolher um gateway (Mercado Pago, Stripe, PagSeguro)
2. Criar rotas API em `app/api/`
3. Modificar `CartModal.tsx` para enviar pedidos

**Exemplo básico (Mercado Pago):**

```bash
npm install mercadopago
```

Crie `app/api/create-payment/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import mercadopago from 'mercadopago';

export async function POST(request: Request) {
  const { items, tableNumber } = await request.json();
  
  // Configure Mercado Pago
  mercadopago.configure({
    access_token: process.env.MERCADOPAGO_ACCESS_TOKEN!
  });
  
  // Criar preferência de pagamento
  const preference = {
    items: items.map((item: any) => ({
      title: item.name,
      unit_price: item.price,
      quantity: item.quantity,
    })),
    metadata: {
      table_number: tableNumber
    }
  };
  
  const response = await mercadopago.preferences.create(preference);
  
  return NextResponse.json({ 
    preferenceId: response.body.id 
  });
}
```

### Analytics (Google Analytics)

1. Instale:

```bash
npm install @next/third-parties
```

2. Adicione em `app/layout.tsx`:

```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
      <GoogleAnalytics gaId="G-XXXXXXXXXX" />
    </html>
  )
}
```

## 🔧 Otimizações

### Melhorar Performance

1. **Lazy Loading de Imagens:**

```tsx
<Image 
  src="/image.jpg" 
  alt="Descrição"
  loading="lazy"  // Carrega apenas quando visível
/>
```

2. **Reduzir tamanho do bundle:**

```bash
npm run build
npm run analyze  # Se tiver o plugin configurado
```

3. **Comprimir imagens:**
   - Use WebP ao invés de JPG/PNG
   - Ferramentas: TinyPNG, Squoosh, ImageOptim

### SEO

Edite `app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: 'Evoé - Melhor Cafeteria de Goiânia',
  description: 'Café especial, comida artesanal...',
  keywords: ['cafeteria goiânia', 'café especial', ...],
  openGraph: {
    images: ['/images/og-image.jpg'],
  }
};
```

## 📱 PWA (Progressive Web App)

Para tornar o site instalável:

1. Instale:

```bash
npm install next-pwa
```

2. Configure `next.config.js`:

```javascript
const withPWA = require('next-pwa')({
  dest: 'public'
})

module.exports = withPWA({
  // configuração existente
})
```

3. Crie `public/manifest.json`:

```json
{
  "name": "Evoé Cafeteria",
  "short_name": "Evoé",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ],
  "theme_color": "#2C1810",
  "background_color": "#F5F1ED",
  "display": "standalone"
}
```

---

**Dúvidas?** Consulte a documentação do Next.js: https://nextjs.org/docs
