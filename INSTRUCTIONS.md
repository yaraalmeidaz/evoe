# Instruções de Configuração - Evoé

## 🎯 Próximos Passos Obrigatórios

### 1. Instalar Dependências

```bash
cd /home/yarasilva/Documentos/evoe
npm install
```

### 2. Configurar Fontes

As fontes já estão na raiz do projeto nas pastas `Montserrat` e `Playfair_Display`.

**Você precisa mover os arquivos de fonte para a estrutura correta:**

```bash
# Criar estrutura de pastas
mkdir -p public/fonts/Montserrat
mkdir -p public/fonts/Playfair_Display

# Copiar arquivos de fonte
# (Você precisará identificar quais arquivos .ttf existem nas pastas)
cp Montserrat/*.ttf public/fonts/Montserrat/
cp Playfair_Display/*.ttf public/fonts/Playfair_Display/
```

**Arquivos de fonte necessários:**
- `public/fonts/Montserrat/Montserrat-Regular.ttf`
- `public/fonts/Montserrat/Montserrat-Bold.ttf`
- `public/fonts/Montserrat/Montserrat-SemiBold.ttf`
- `public/fonts/Playfair_Display/PlayfairDisplay-Italic.ttf`
- `public/fonts/Playfair_Display/PlayfairDisplay-BoldItalic.ttf`

### 3. Adicionar Imagens

#### Hero Section
No arquivo `components/HeroSection.tsx`, localize a linha:
```tsx
<div className="absolute inset-0 bg-black/20" />
```

Adicione sua imagem de fundo acima desta linha ou substitua por:
```tsx
<Image 
  src="/images/hero-bg.jpg" 
  alt="Evoé Cafeteria" 
  fill 
  className="object-cover"
/>
```

#### Reservation Section
No arquivo `components/ReservationSection.tsx`, localize:
```tsx
<div className="absolute inset-0 bg-gradient-to-br from-evoe-primary via-evoe-secondary to-evoe-dark">
  {/* Aqui o usuário pode adicionar uma imagem de fundo */}
  <div className="absolute inset-0 bg-black/40" />
</div>
```

Adicione sua imagem:
```tsx
<div className="absolute inset-0">
  <Image 
    src="/images/reservation-bg.jpg" 
    alt="Ambiente Evoé" 
    fill 
    className="object-cover"
  />
  <div className="absolute inset-0 bg-black/40" />
</div>
```

### 4. Executar o Projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

## 📝 Customizações Comuns

### Adicionar/Remover Itens do Cardápio

Edite: `data/MenuData.ts`

```typescript
{ 
  id: 'novo-item', 
  name: 'Nome do Item', 
  price: 25.90, 
  category: 'Categoria',
  description: 'Descrição opcional',
  isVegan: false, // opcional
  isVegetarian: false // opcional
}
```

### Mudar Cores

Edite: `tailwind.config.js` na seção `theme.extend.colors.evoe`

```javascript
evoe: {
  primary: '#2C1810',    // Cor principal
  secondary: '#8B4513',  // Cor secundária
  accent: '#D4A574',     // Cor de destaque
  light: '#F5F1ED',      // Cor clara
  dark: '#1A0F0A',       // Cor escura
}
```

### Atualizar Informações

Edite: `components/Footer.tsx`

```tsx
<p className="text-evoe-light/90 text-sm">
  R. 91, 489 - St. Sul
</p>
<p className="text-evoe-light/90 text-sm">Goiânia - GO</p>
```

## 🔧 Resolução de Problemas

### Fontes não aparecem

1. Verifique se os arquivos estão em `public/fonts/`
2. Verifique os nomes dos arquivos em `app/globals.css`
3. Limpe o cache: `rm -rf .next && npm run dev`

### Animações lentas

1. Verifique a performance do navegador
2. Reduza o número de elementos animados
3. Ajuste `duration` nas animações do Framer Motion

### Erros de TypeScript

```bash
npm run build
```

Corrija os erros apontados antes de fazer deploy.

## 🚀 Deploy para Produção

### Vercel (Recomendado)

```bash
# Instalar CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel
```

### Netlify

1. Conecte seu repositório Git
2. Configure:
   - Build command: `npm run build`
   - Publish directory: `.next`

### Outras Plataformas

Build local:
```bash
npm run build
npm start
```

## 📱 Checklist Final

- [ ] Fontes configuradas em `public/fonts/`
- [ ] Imagens adicionadas (hero e reservas)
- [ ] Cardápio revisado e atualizado
- [ ] Informações de contato corretas
- [ ] Instagram linkado corretamente
- [ ] Testado em mobile e desktop
- [ ] Build de produção funcionando (`npm run build`)
- [ ] Performance verificada (Lighthouse)

## 🆘 Suporte

Se precisar de ajuda:
1. Verifique o `README.md`
2. Verifique os comentários nos componentes
3. Consulte a documentação do Next.js: https://nextjs.org/docs

---

**Boa sorte com o lançamento da Evoé! ☕✨**
