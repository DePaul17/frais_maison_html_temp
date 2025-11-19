// Service API pour récupérer les produits depuis la base de données
// Pour l'instant, on utilise des données mock basées sur la structure de la BDD
// Plus tard, vous pourrez remplacer ces fonctions par de vraies requêtes API

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: number;
  image_url: string;
  created_at?: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
}

// Données mock basées sur la base de données BDD.sql
const mockProducts: Product[] = [
  // Fruits (category_id: 1)
  { id: 1, name: "Pomme Gala", description: "Pomme sucrée et croquante", price: 2.50, stock: 100, category_id: 1, image_url: "images/pomme_gala.jpg" },
  { id: 2, name: "Banane", description: "Banane jaune mûre et douce", price: 1.80, stock: 150, category_id: 1, image_url: "images/banane.jpg" },
  { id: 3, name: "Orange", description: "Orange juteuse riche en vitamine C", price: 2.20, stock: 120, category_id: 1, image_url: "images/orange.jpg" },
  { id: 4, name: "Fraise", description: "Fraises fraîches du jour", price: 4.90, stock: 80, category_id: 1, image_url: "images/fraise.jpg" },
  { id: 5, name: "Mangue", description: "Mangue bien mûre et parfumée", price: 3.50, stock: 60, category_id: 1, image_url: "images/mangue.jpg" },
  { id: 6, name: "Ananas", description: "Ananas entier frais et sucré", price: 3.90, stock: 40, category_id: 1, image_url: "images/ananas.jpg" },
  { id: 7, name: "Pastèque", description: "Pastèque fraîche 3kg", price: 5.50, stock: 30, category_id: 1, image_url: "images/pasteque.jpg" },
  { id: 8, name: "Pêche", description: "Pêche jaune juteuse", price: 3.10, stock: 70, category_id: 1, image_url: "images/peche.jpg" },
  // Légumes (category_id: 2)
  { id: 9, name: "Carotte", description: "Carottes croquantes et fraîches", price: 1.20, stock: 200, category_id: 2, image_url: "images/carotte.jpg" },
  { id: 10, name: "Tomate", description: "Tomates rouges bien mûres", price: 2.40, stock: 180, category_id: 2, image_url: "images/tomate.jpg" },
  { id: 11, name: "Concombre", description: "Concombre frais de serre", price: 1.80, stock: 100, category_id: 2, image_url: "images/concombre.jpg" },
  { id: 12, name: "Courgette", description: "Courgettes vertes fraîches", price: 2.10, stock: 110, category_id: 2, image_url: "images/courgette.jpg" },
  { id: 13, name: "Poivron Rouge", description: "Poivrons rouges croquants", price: 2.90, stock: 90, category_id: 2, image_url: "images/poivron_rouge.jpg" },
  { id: 14, name: "Pommes de terre", description: "Pommes de terre variété Agata", price: 1.50, stock: 300, category_id: 2, image_url: "images/pomme_terre.jpg" },
  { id: 15, name: "Brocoli", description: "Brocoli vert de saison", price: 2.60, stock: 70, category_id: 2, image_url: "images/brocoli.jpg" },
  { id: 16, name: "Oignon Jaune", description: "Oignons jaunes secs", price: 1.10, stock: 250, category_id: 2, image_url: "images/oignon_jaune.jpg" },
];

const mockCategories: Category[] = [
  { id: 1, name: "Fruits", description: "Tous les fruits frais" },
  { id: 2, name: "Légumes", description: "Tous les légumes frais" },
];

// Simule un délai réseau
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Récupère tous les produits
export const getProducts = async (): Promise<Product[]> => {
  await delay(300);
  return [...mockProducts];
};

// Récupère les produits par catégorie
export const getProductsByCategory = async (categoryId: number): Promise<Product[]> => {
  await delay(300);
  return mockProducts.filter(product => product.category_id === categoryId);
};

// Récupère un produit par ID
export const getProductById = async (id: number): Promise<Product | null> => {
  await delay(200);
  return mockProducts.find(product => product.id === id) || null;
};

// Récupère toutes les catégories
export const getCategories = async (): Promise<Category[]> => {
  await delay(200);
  return [...mockCategories];
};

// Récupère une catégorie par ID
export const getCategoryById = async (id: number): Promise<Category | null> => {
  await delay(200);
  return mockCategories.find(category => category.id === id) || null;
};

// Récupère une catégorie par nom
export const getCategoryByName = async (name: string): Promise<Category | null> => {
  await delay(200);
  return mockCategories.find(category => category.name.toLowerCase() === name.toLowerCase()) || null;
};

// Interface pour une commande
export interface Commande {
  id: number;
  user_id: number;
  cart_id: number;
  total: number;
  status: string;
  created_at: string;
}

// Créer une commande (en production, appeler l'API backend)
export const createCommande = async (userId: number, cartId: number, total: number, items: Array<{product_id: number, quantity: number, price: number, product_name: string}>): Promise<Commande> => {
  await delay(500);
  
  // TODO: Remplacer par un vrai appel API
  // const response = await fetch('/api/commandes', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ user_id: userId, cart_id: cartId, total, items })
  // });
  // return await response.json();
  
  // Pour la démo, retourner une commande mock
  return {
    id: Date.now(),
    user_id: userId,
    cart_id: cartId,
    total: total,
    status: 'confirmed',
    created_at: new Date().toISOString(),
  };
};

