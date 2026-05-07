# 🧩 Guia de Componentes - Evoé

## 📐 Estrutura Visual da Página

```
┌─────────────────────────────────────────────────┐
│                                                 │
│              🔄 LoadingScreen                   │
│         (Pre-loader com animação)               │
│                                                 │
└─────────────────────────────────────────────────┘
                       ↓
                  (transição)
                       ↓
┌─────────────────────────────────────────────────┐
│  🧭 Navbar (Fixo no topo)                       │
│  Logo | Início | Cardápio | Reservas | 🛒 (3)  │
└─────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────┐
│                                                 │
│            🏠 HeroSection                       │
│                                                 │
│              Evoé                               │
│         Cafeteria Boêmia                        │
│                                                 │
│    [Ver Cardápio]  [Reservar Mesa]              │
│                                                 │
└─────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────┐
│                                                 │
│           📋 MenuSection                        │
│                                                 │
│  [Cafés] [Frapês] [Sanduíches] [...] (filtros)  │
│                                                 │
│  ┌────────┐  ┌────────┐  ┌────────┐            │
│  │ Café 1 │  │ Café 2 │  │ Café 3 │            │
│  │ R$15,90│  │ R$17,90│  │ R$8,90 │            │
│  │   [+]  │  │   [+]  │  │   [+]  │            │
│  └────────┘  └────────┘  └────────┘            │
│                                                 │
└─────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────┐
│                                                 │
│        📅 ReservationSection                    │
│      (Background imersivo + glassmorphism)      │
│                                                 │
│  ╔═════════════════════════════════════╗        │
│  ║   [Nome] [Email] [Telefone]        ║        │
│  ║   [Data] [Hora] [Pessoas]          ║        │
│  ║   [Confirmar Reserva]              ║        │
│  ╚═════════════════════════════════════╝        │
│                                                 │
└─────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────┐
│                                                 │
│              📞 Footer                          │
│                                                 │
│  Logo | Endereço | Horário | Instagram         │
│                                                 │
└─────────────────────────────────────────────────┘

                  MODAL LATERAL
              ┌──────────────────┐
              │  🛒 CartModal    │
              │                  │
              │  Seu Pedido      │
              │  ────────────    │
              │  2x Café         │
              │  1x Frapê        │
              │  ────────────    │
              │  Total: R$45,80  │
              │                  │
              │  [Finalizar]     │
              └──────────────────┘
```

---

## 🔄 LoadingScreen

**Arquivo**: `components/LoadingScreen.tsx`  
**Props**: `onLoadingComplete: () => void`

### O que faz:
- Exibe pre-loader animado
- SVG de brownie/cookie girando
- Barra de progresso
- Transição suave após 100%
- Chama callback ao finalizar

### Customização:
```tsx
// Mudar duração do loading (linha 13)
const interval = setInterval(() => {
  // ...
}, 30); // ← Menor = mais rápido

// Mudar cores do SVG (linhas 40-60)
<circle fill="#8B4513" /> // ← Brownie
<circle fill="#3E2723" /> // ← Chips de chocolate
```

---

## 🧭 Navbar

**Arquivo**: `components/Navbar.tsx`  
**Props**: 
- `cartItemsCount: number` - Quantidade de itens no carrinho
- `onCartClick: () => void` - Callback ao clicar no carrinho

### O que faz:
- Navegação fixa no topo
- Glassmorphism quando scrolled
- Menu mobile responsivo
- Badge de quantidade no carrinho
- Scroll suave para seções

### Estados:
- `isScrolled` - Muda visual ao rolar
- `isMobileMenuOpen` - Controla menu mobile

### Customização:
```tsx
// Adicionar novo item no menu (linha 23)
const navItems = [
  { label: 'Início', href: '#' },
  { label: 'Cardápio', href: '#menu' },
  { label: 'Sobre', href: '#about' }, // ← Novo item
  { label: 'Reservas', href: '#reservation' },
];

// Mudar altura de detecção do scroll (linha 15)
setIsScrolled(window.scrollY > 50); // ← Pixels
```

---

## 🏠 HeroSection

**Arquivo**: `components/HeroSection.tsx`  
**Props**: Nenhuma

### O que faz:
- Hero principal com título grande
- Animações de entrada sequenciais
- 2 CTAs (Ver Cardápio / Reservar Mesa)
- Scroll indicator animado
- Background gradiente + placeholder para imagem

### Elementos animados:
1. Logo/Nome (delay 0.2s)
2. Descrição (delay 0.5s)
3. Features (delay 0.7s)
4. Botões (delay 0.9s)
5. Scroll indicator (delay 1.5s)

### Customização:
```tsx
// Mudar textos (linhas 40-70)
<h1>Seu Nome</h1>
<p>Sua descrição...</p>

// Adicionar imagem de fundo (linha 28)
<Image 
  src="/images/hero-bg.jpg" 
  alt="Cafeteria" 
  fill 
  className="object-cover"
  priority
/>

// Mudar features (linhas 74-84)
<Coffee className="w-6 h-6" />
<span>Sua Feature</span>
```

---

## 📋 MenuSection

**Arquivo**: `components/MenuSection.tsx`  
**Props**: `onAddToCart: (item: MenuItem) => void`

### O que faz:
- Exibe cardápio com filtros
- Cards animados por categoria
- Hover effects
- Badges vegano/vegetariano
- Botão adicionar ao carrinho

### Estados:
- `selectedCategory` - Categoria ativa
- `hoveredItem` - Item com mouse em cima

### Fluxo:
1. Usuário clica em categoria
2. `selectedCategory` atualiza
3. `currentItems` filtra dados
4. Grid re-renderiza com animação
5. Usuário clica em [+]
6. Chama `onAddToCart(item)`

### Customização:
```tsx
// Mudar layout do grid (linha 78)
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
//                                        ↑ Colunas no desktop

// Personalizar card (linhas 82-142)
// Adicionar imagem do produto
<div className="w-full h-48 bg-gray-200 rounded-t-2xl">
  <Image src={item.image} alt={item.name} fill />
</div>
```

---

## 🛒 CartModal

**Arquivo**: `components/CartModal.tsx`  
**Props**:
- `isOpen: boolean`
- `onClose: () => void`
- `items: CartItem[]`
- `onUpdateQuantity: (id, qty) => void`
- `onRemoveItem: (id) => void`

### O que faz:
- Modal lateral (slide from right)
- 3 steps: cart → table → success
- Ajustar quantidades
- Remover itens
- Calcular total
- Fluxo de checkout completo

### Estados:
- `step` - 'cart' | 'table' | 'success'
- `tableNumber` - Número da mesa
- `orderMethod` - 'table' | 'qr'

### Fluxo de Checkout:
```
STEP 1: cart
  ↓ [Continuar]
STEP 2: table
  ↓ Usuário informa mesa ou QR
  ↓ [Confirmar Pedido]
STEP 3: success
  ↓ Animação ✓
  ↓ Auto-fecha (3s)
```

### Customização:
```tsx
// Mudar tempo de auto-close (linha 56)
setTimeout(() => {
  // ...
}, 3000); // ← Milissegundos

// Integrar com backend (linha 44)
const handleConfirmOrder = async () => {
  // Enviar pedido para API
  const response = await fetch('/api/orders', {
    method: 'POST',
    body: JSON.stringify({
      items: items,
      tableNumber: tableNumber
    })
  });
  // ...
};
```

---

## 📅 ReservationSection

**Arquivo**: `components/ReservationSection.tsx`  
**Props**: Nenhuma

### O que faz:
- Formulário de reservas
- Glassmorphism card
- Background imersivo (placeholder)
- Validação de campos
- Animação de sucesso

### Estados:
- `formData` - Dados do formulário
- `isSubmitted` - Controla tela de sucesso

### Campos:
- Nome (required)
- Email (required)
- Telefone (required)
- Data (required)
- Hora (required)
- Pessoas (select 1-8)

### Customização:
```tsx
// Adicionar imagem de fundo (linha 36)
<div className="absolute inset-0">
  <Image 
    src="/images/reservation-bg.jpg" 
    alt="Ambiente" 
    fill 
    className="object-cover"
  />
  <div className="absolute inset-0 bg-black/40" />
</div>

// Integrar com backend (linha 28)
const handleSubmit = async (e) => {
  e.preventDefault();
  
  // Enviar para API
  const response = await fetch('/api/reservations', {
    method: 'POST',
    body: JSON.stringify(formData)
  });
  
  if (response.ok) {
    setIsSubmitted(true);
  }
};

// Adicionar mais campos
<input
  type="text"
  name="observations"
  placeholder="Observações"
  // ...
/>
```

---

## 📞 Footer

**Arquivo**: `components/Footer.tsx`  
**Props**: Nenhuma

### O que faz:
- Exibe informações da cafeteria
- Links para redes sociais
- Design em 3 colunas (responsivo)
- Animações ao aparecer

### Seções:
1. **Logo + Descrição** (col 1)
2. **Endereço + Horário** (col 2)
3. **Instagram + CTA** (col 3)

### Customização:
```tsx
// Adicionar WhatsApp (linha 40)
<a
  href="https://wa.me/5562999999999"
  className="flex items-center gap-3"
>
  <Phone className="w-5 h-5" />
  <span>(62) 9 9999-9999</span>
</a>

// Adicionar mais redes sociais (linha 75)
<a href="https://facebook.com/evoecafe">
  <Facebook className="w-5 h-5" />
  <span>Facebook</span>
</a>

// Mudar informações (linhas 35-55)
<p>Seu endereço aqui</p>
<p>Seu horário aqui</p>
```

---

## 🔗 Comunicação entre Componentes

### Estado Global (em `app/page.tsx`)

```tsx
// Estado do carrinho
const [cartItems, setCartItems] = useState<CartItem[]>([]);

// Estado do modal
const [isCartOpen, setIsCartOpen] = useState(false);

// Função para adicionar ao carrinho
const handleAddToCart = (item: MenuItem) => {
  setCartItems(prev => {
    // Lógica de adicionar/atualizar
  });
};
```

### Fluxo de Dados:

```
MenuSection
    ↓ onAddToCart(item)
app/page.tsx
    ↓ handleAddToCart(item)
    ↓ setCartItems([...])
    ↓ localStorage.setItem()
Navbar
    ↓ cartItemsCount={getTotalItemsCount()}
    ↓ Badge atualiza
```

---

## 🎨 Animações Padrão

### Fade In + Y
```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
```

### Scale
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
```

### Slide In (Modal)
```tsx
<motion.div
  initial={{ x: '100%' }}
  animate={{ x: 0 }}
  exit={{ x: '100%' }}
  transition={{ type: 'spring', damping: 30 }}
>
```

---

## 🎯 Props TypeScript

### MenuItem
```typescript
interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  category: string;
  subcategory?: string;
  isVegan?: boolean;
  isVegetarian?: boolean;
}
```

### CartItem
```typescript
interface CartItem extends MenuItem {
  quantity: number;
}
```

---

## 📦 Dependências dos Componentes

### Todos usam:
- `framer-motion` - Animações
- `react` - Base

### Por componente:
- **MenuSection**: `data/MenuData`, `lucide-react` (Leaf, Plus)
- **CartModal**: `data/MenuData`, `lucide-react` (X, Minus, Plus, ShoppingBag, QrCode, Check)
- **Navbar**: `lucide-react` (ShoppingBag, Menu, X)
- **HeroSection**: `lucide-react` (Coffee, BookOpen, Sparkles)
- **ReservationSection**: `lucide-react` (Calendar, Clock, Users, Mail, Phone, User, Check)
- **Footer**: `lucide-react` (MapPin, Clock, Instagram, Heart)

---

## 🔧 Como Adicionar Novo Componente

1. **Criar arquivo**:
```bash
touch components/NovoComponente.tsx
```

2. **Template básico**:
```tsx
'use client';

import { motion } from 'framer-motion';

export default function NovoComponente() {
  return (
    <section className="py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>Título</h2>
      </motion.div>
    </section>
  );
}
```

3. **Importar em `app/page.tsx`**:
```tsx
import NovoComponente from '@/components/NovoComponente';

// No JSX:
<NovoComponente />
```

---

**Dica**: Todos os componentes seguem o mesmo padrão de animação e estrutura. Use-os como referência!
