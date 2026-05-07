export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  category: string;
  subcategory?: string;
  isVegan?: boolean;
  isVegetarian?: boolean;
}

export const menuData: MenuItem[] = [
  // FRAPÊS
  { id: 'frape-1', name: 'Frapê Tradicional', price: 19.50, category: 'Frapês' },
  { id: 'frape-2', name: 'Frapê de Paçoca', price: 23.50, category: 'Frapês' },
  { id: 'frape-3', name: 'Frapê de Chocolate', price: 23.50, category: 'Frapês' },
  { id: 'frape-4', name: 'Frapê de Doce de Leite', price: 23.50, category: 'Frapês' },
  { id: 'frape-5', name: 'Frapê de Nutella', price: 25.50, category: 'Frapês' },
  { id: 'frape-6', name: 'Frapê de Ovomaltine', price: 25.50, category: 'Frapês' },
  { id: 'frape-7', name: 'Frapê de Chocolate Branco', price: 25.50, category: 'Frapês' },
  { id: 'frape-8', name: 'Frapê de Morango', price: 23.50, category: 'Frapês' },

  // CAFÉS
  { id: 'cafe-1', name: 'Cafezão', price: 7.90, category: 'Cafés', description: 'Café tradicional coado' },
  { id: 'cafe-2', name: 'Espresso 35ml', price: 8.90, category: 'Cafés' },
  { id: 'cafe-3', name: 'Cappuccino Tradicional', price: 15.90, category: 'Cafés' },
  { id: 'cafe-4', name: 'Cappuccino com Leite de Coco', price: 17.90, category: 'Cafés' },
  { id: 'cafe-5', name: 'Cappuccino com Chocolate', price: 17.90, category: 'Cafés' },
  { id: 'cafe-6', name: 'Cappuccino Especial', price: 18.50, category: 'Cafés' },
  { id: 'cafe-7', name: 'Espresso Tônica Tradicional', price: 17.90, category: 'Cafés' },
  { id: 'cafe-8', name: 'Espresso Tônica com Limão', price: 18.90, category: 'Cafés' },
  { id: 'cafe-9', name: 'Espresso Tônica com Laranja', price: 18.90, category: 'Cafés' },
  { id: 'cafe-10', name: 'Affogato', price: 18.90, category: 'Cafés', description: 'Sorvete com espresso' },
  { id: 'cafe-11', name: 'Chocolate Quente', price: 18.90, category: 'Cafés' },

  // SANDUÍCHES
  { id: 'sand-1', name: 'Sanduíche de Frango Empanado', price: 32.90, category: 'Sanduíches' },
  { id: 'sand-2', name: 'Sanduíche de Costela', price: 34.90, category: 'Sanduíches' },
  { id: 'sand-3', name: 'Sanduíche Pork', price: 34.90, category: 'Sanduíches' },
  { id: 'sand-4', name: 'Sanduíche Vegano de Grão de Bico', price: 27.90, category: 'Sanduíches', isVegan: true },
  { id: 'sand-5', name: 'Sanduíche Vegetariano de Queijo', price: 29.90, category: 'Sanduíches', isVegetarian: true },
  { id: 'sand-6', name: 'Sanduíche Vegano Premium', price: 32.90, category: 'Sanduíches', isVegan: true },
  { id: 'sand-7', name: 'Pão com Manteiga', price: 10.90, category: 'Sanduíches', isVegetarian: true },
  { id: 'sand-8', name: 'Misto Quente', price: 18.90, category: 'Sanduíches' },

  // TAPIOCAS
  { id: 'tap-1', name: 'Beijú', price: 15.90, category: 'Tapiocas', description: 'Tapioca simples' },
  { id: 'tap-2', name: 'Tapioca de Pesto', price: 22.90, category: 'Tapiocas', isVegetarian: true },
  { id: 'tap-3', name: 'Tapioca Marguerita', price: 24.90, category: 'Tapiocas', isVegetarian: true },
  { id: 'tap-4', name: 'Tapioca de Shimeji com Queijo', price: 32.90, category: 'Tapiocas', isVegetarian: true },
  { id: 'tap-5', name: 'Tapioca de Frango Italiano', price: 29.90, category: 'Tapiocas' },
  { id: 'tap-6', name: 'Tapioca de Cogumelo Vegana', price: 30.90, category: 'Tapiocas', isVegan: true },
  { id: 'tap-7', name: 'Tapioca de Carne Sereada com Banana', price: 30.90, category: 'Tapiocas' },

  // APERITIVOS
  { id: 'aper-1', name: 'Arancini Vegetariano', price: 42.90, category: 'Aperitivos', description: 'Bolinho de arroz recheado', isVegetarian: true },
  { id: 'aper-2', name: 'Dadinho de Tapioca', price: 42.90, category: 'Aperitivos', description: 'Com melado de cana' },
  { id: 'aper-3', name: 'Falafel com Hommus', price: 43.50, category: 'Aperitivos', isVegan: true },
  { id: 'aper-4', name: 'Croqueta de Carne de Panela', price: 47.90, category: 'Aperitivos' },
  { id: 'aper-5', name: 'Bruschetta', price: 41.90, category: 'Aperitivos', description: 'Pão italiano com tomate', isVegetarian: true },

  // MILKSHAKES
  { id: 'milk-1', name: 'Milkshake de Chocolate', price: 21.50, category: 'Milkshakes' },
  { id: 'milk-2', name: 'Milkshake de Morango', price: 21.50, category: 'Milkshakes' },
  { id: 'milk-3', name: 'Milkshake de Baunilha', price: 21.50, category: 'Milkshakes' },
  { id: 'milk-4', name: 'Milkshake de Ovomaltine', price: 24.90, category: 'Milkshakes' },
  { id: 'milk-5', name: 'Milkshake de Nutella', price: 26.90, category: 'Milkshakes' },
  { id: 'milk-6', name: 'Milkshake de Cookies', price: 24.90, category: 'Milkshakes' },

  // DOCES
  { id: 'doce-1', name: 'Bolo de Chocolate', price: 18.90, category: 'Doces' },
  { id: 'doce-2', name: 'Bolo de Cenoura', price: 18.90, category: 'Doces' },
  { id: 'doce-3', name: 'Bolo Red Velvet', price: 24.90, category: 'Doces' },
  { id: 'doce-4', name: 'Bolo de Limão', price: 21.90, category: 'Doces' },
  { id: 'doce-5', name: 'Brownie', price: 19.90, category: 'Doces' },
  { id: 'doce-6', name: 'Cheesecake', price: 27.90, category: 'Doces' },
  { id: 'doce-7', name: 'Torta de Maçã', price: 22.90, category: 'Doces' },

  // BEBIDAS NÃO ALCOÓLICAS
  { id: 'beb-1', name: 'Suco Natural de Laranja', price: 12.90, category: 'Bebidas', subcategory: 'Sucos' },
  { id: 'beb-2', name: 'Suco Natural de Limão', price: 12.90, category: 'Bebidas', subcategory: 'Sucos' },
  { id: 'beb-3', name: 'Suco Natural de Morango', price: 14.90, category: 'Bebidas', subcategory: 'Sucos' },
  { id: 'beb-4', name: 'Suchá de Limão', price: 13.90, category: 'Bebidas', subcategory: 'Suchás' },
  { id: 'beb-5', name: 'Suchá de Pêssego', price: 13.90, category: 'Bebidas', subcategory: 'Suchás' },
  { id: 'beb-6', name: 'Chá Gelado de Hibisco', price: 11.90, category: 'Bebidas', subcategory: 'Chás Gelados' },
  { id: 'beb-7', name: 'Chá Gelado de Frutas Vermelhas', price: 11.90, category: 'Bebidas', subcategory: 'Chás Gelados' },
  { id: 'beb-8', name: 'Água Mineral', price: 5.00, category: 'Bebidas', subcategory: 'Não Alcoólicos' },
  { id: 'beb-9', name: 'Refrigerante Lata', price: 7.00, category: 'Bebidas', subcategory: 'Não Alcoólicos' },
  { id: 'beb-10', name: 'Água com Gás', price: 6.50, category: 'Bebidas', subcategory: 'Não Alcoólicos' },

  // DRINKS ALCOÓLICOS
  { id: 'drink-1', name: 'Caipirinha de Limão', price: 18.90, category: 'Drinks', subcategory: 'Caipirinhas' },
  { id: 'drink-2', name: 'Caipirinha de Morango', price: 21.90, category: 'Drinks', subcategory: 'Caipirinhas' },
  { id: 'drink-3', name: 'Caipirinha de Maracujá', price: 21.90, category: 'Drinks', subcategory: 'Caipirinhas' },
  { id: 'drink-4', name: 'Mojito Clássico', price: 24.90, category: 'Drinks', subcategory: 'Coquetéis' },
  { id: 'drink-5', name: 'Mojito de Frutas Vermelhas', price: 26.90, category: 'Drinks', subcategory: 'Coquetéis' },
  { id: 'drink-6', name: 'Gin Tônica', price: 28.90, category: 'Drinks', subcategory: 'Gin' },
  { id: 'drink-7', name: 'Gin Tônica Premium', price: 34.90, category: 'Drinks', subcategory: 'Gin' },
  { id: 'drink-8', name: 'Negroni', price: 29.90, category: 'Drinks', subcategory: 'Coquetéis' },

  // CERVEJAS
  { id: 'cerv-1', name: 'Cerveja Artesanal IPA', price: 18.90, category: 'Cervejas' },
  { id: 'cerv-2', name: 'Cerveja Artesanal Pilsen', price: 16.90, category: 'Cervejas' },
  { id: 'cerv-3', name: 'Cerveja Long Neck', price: 9.90, category: 'Cervejas' },
  { id: 'cerv-4', name: 'Cerveja Lata', price: 7.90, category: 'Cervejas' },

  // VINHOS
  { id: 'vinho-1', name: 'Vinho Tinto Taça', price: 22.90, category: 'Vinhos' },
  { id: 'vinho-2', name: 'Vinho Branco Taça', price: 22.90, category: 'Vinhos' },
  { id: 'vinho-3', name: 'Vinho Rosé Taça', price: 24.90, category: 'Vinhos' },
  { id: 'vinho-4', name: 'Vinho Tinto Garrafa', price: 89.90, category: 'Vinhos' },
  { id: 'vinho-5', name: 'Vinho Branco Garrafa', price: 89.90, category: 'Vinhos' },
];

export const categories = [
  'Cafés',
  'Frapês',
  'Milkshakes',
  'Sanduíches',
  'Tapiocas',
  'Aperitivos',
  'Doces',
  'Bebidas',
  'Drinks',
  'Cervejas',
  'Vinhos',
];

export const getItemsByCategory = (category: string): MenuItem[] => {
  return menuData.filter((item) => item.category === category);
};

export const getAllCategories = (): string[] => {
  return categories;
};
