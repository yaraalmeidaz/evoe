# Evoé - Cafeteria Boêmia

Landing Page/Web App moderna para a cafeteria Evoé, localizada em Goiânia-GO.

## 🎨 Características

- **Design Moderno**: Interface limpa com elementos glassmorphism
- **Animações Fluidas**: Experiência dinâmica com Framer Motion
- **Cardápio Interativo**: Sistema completo de categorias e carrinho
- **Reservas Online**: Formulário elegante para reserva de mesas
- **Responsivo**: Adaptado para todos os dispositivos
- **Performance**: Otimizado com Next.js 14 e React 18

## 🚀 Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **Framer Motion** - Animações fluidas
- **Lucide React** - Ícones modernos

## 📦 Instalação

1. Instale as dependências:

```bash
npm install
```

2. Configure as fontes locais:
   - Coloque os arquivos de fonte na pasta `public/fonts/`
   - Estrutura esperada:
     - `public/fonts/Montserrat/Montserrat-Regular.ttf`
     - `public/fonts/Montserrat/Montserrat-Bold.ttf`
     - `public/fonts/Montserrat/Montserrat-SemiBold.ttf`
     - `public/fonts/Playfair_Display/PlayfairDisplay-Italic.ttf`
     - `public/fonts/Playfair_Display/PlayfairDisplay-BoldItalic.ttf`

3. Adicione imagens:
   - Imagens do hero: placeholder pronto para suas fotos
   - Imagens da seção de reservas: fundo configurado para receber suas imagens

## 🏃‍♂️ Executar o Projeto

### Modo Desenvolvimento

```bash
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

### Build de Produção

```bash
npm run build
npm start
```

## 📂 Estrutura do Projeto

```
evoe/
├── app/
│   ├── globals.css       # Estilos globais e fontes
│   ├── layout.tsx        # Layout principal
│   └── page.tsx          # Página inicial
├── components/
│   ├── LoadingScreen.tsx      # Pre-loader animado
│   ├── Navbar.tsx             # Navegação flutuante
│   ├── HeroSection.tsx        # Seção hero
│   ├── MenuSection.tsx        # Cardápio interativo
│   ├── CartModal.tsx          # Modal do carrinho
│   ├── ReservationSection.tsx # Seção de reservas
│   └── Footer.tsx             # Rodapé
├── data/
│   └── MenuData.ts       # Dados do cardápio
└── public/
    └── fonts/            # Fontes locais (você precisa adicionar)
```

## 🎯 Próximos Passos

### Imagens a Adicionar

1. **Hero Section**: 
   - Adicione uma imagem de fundo no componente `HeroSection.tsx`
   - Substitua o `<div>` placeholder por uma tag `<Image>` do Next.js

2. **Reservation Section**:
   - Adicione imagem de fundo imersiva
   - Localização: `ReservationSection.tsx` (div com classe `absolute inset-0`)

### Fontes

Se as fontes ainda não estiverem na pasta `public/fonts/`, você pode:
- Mover as pastas `Montserrat` e `Playfair_Display` para `public/fonts/`
- Ou baixar do Google Fonts e adicionar na estrutura esperada

### Customizações

- **Cores**: Edite `tailwind.config.js` na seção `theme.extend.colors.evoe`
- **Cardápio**: Edite `data/MenuData.ts` para adicionar/remover itens
- **Informações**: Edite `Footer.tsx` para atualizar endereço e horários

## 🎨 Paleta de Cores

- **Primary**: `#2C1810` - Marrom escuro
- **Secondary**: `#8B4513` - Marrom médio
- **Accent**: `#D4A574` - Dourado/Bege
- **Light**: `#F5F1ED` - Bege claro
- **Dark**: `#1A0F0A` - Marrom muito escuro

## 📱 Funcionalidades

### Cardápio
- Filtros por categoria
- Adicionar itens ao carrinho
- Badges para itens veganos/vegetarianos
- Preços formatados em Real (R$)

### Carrinho
- Persistência no localStorage
- Ajustar quantidades
- Remover itens
- Fluxo completo de pedido
- Opção de QR Code (placeholder)

### Reservas
- Formulário com validação
- Efeito glassmorphism
- Confirmação visual animada
- Campos: nome, email, telefone, data, horário, nº de pessoas

## 🌐 Deploy

Recomendado: **Vercel** (otimizado para Next.js)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📄 Licença

Projeto proprietário - Evoé Cafeteria © 2026

## 📞 Contato

- **Endereço**: R. 91, 489 - St. Sul, Goiânia - GO
- **Horário**: Abre às 15:00
- **Instagram**: [@evoecafe](https://instagram.com/evoecafe)

---

Desenvolvido com ❤️ para a comunidade de Goiânia
