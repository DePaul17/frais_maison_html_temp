import { useParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import vegetablesImage from "@/assets/vegetables.jpg";
import fruitsImage from "@/assets/fruits.jpg";

// Interface pour les produits (mode statique)
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: number;
  image_url: string;
}

// Données statiques des fruits et légumes (plus de connexion à la BDD)
const staticFruits: Product[] = [
  { id: 1, name: "Pomme Gala", description: "Pomme sucrée et croquante", price: 2.50, stock: 100, category_id: 1, image_url: "images/pomme_gala.jpg" },
  { id: 2, name: "Banane", description: "Banane jaune mûre et douce", price: 1.80, stock: 150, category_id: 1, image_url: "images/banane.jpg" },
  { id: 3, name: "Orange", description: "Orange juteuse riche en vitamine C", price: 2.20, stock: 120, category_id: 1, image_url: "images/orange.jpg" },
  { id: 4, name: "Fraise", description: "Fraises fraîches du jour", price: 4.90, stock: 80, category_id: 1, image_url: "images/fraise.jpg" },
  { id: 5, name: "Mangue", description: "Mangue bien mûre et parfumée", price: 3.50, stock: 60, category_id: 1, image_url: "images/mangue.jpg" },
  { id: 6, name: "Ananas", description: "Ananas entier frais et sucré", price: 3.90, stock: 40, category_id: 1, image_url: "images/ananas.jpg" },
  { id: 7, name: "Pastèque", description: "Pastèque fraîche 3kg", price: 5.50, stock: 30, category_id: 1, image_url: "images/pasteque.jpg" },
  { id: 8, name: "Pêche", description: "Pêche jaune juteuse", price: 3.10, stock: 70, category_id: 1, image_url: "images/peche.jpg" },
];

const staticLegumes: Product[] = [
  { id: 9, name: "Carotte", description: "Carottes croquantes et fraîches", price: 1.20, stock: 200, category_id: 2, image_url: "images/carotte.jpg" },
  { id: 10, name: "Tomate", description: "Tomates rouges bien mûres", price: 2.40, stock: 180, category_id: 2, image_url: "images/tomate.jpg" },
  { id: 11, name: "Concombre", description: "Concombre frais de serre", price: 1.80, stock: 100, category_id: 2, image_url: "images/concombre.jpg" },
  { id: 12, name: "Courgette", description: "Courgettes vertes fraîches", price: 2.10, stock: 110, category_id: 2, image_url: "images/courgette.jpg" },
  { id: 13, name: "Poivron Rouge", description: "Poivrons rouges croquants", price: 2.90, stock: 90, category_id: 2, image_url: "images/poivron_rouge.jpg" },
  { id: 14, name: "Pommes de terre", description: "Pommes de terre variété Agata", price: 1.50, stock: 300, category_id: 2, image_url: "images/pomme_terre.jpg" },
  { id: 15, name: "Brocoli", description: "Brocoli vert de saison", price: 2.60, stock: 70, category_id: 2, image_url: "images/brocoli.jpg" },
  { id: 16, name: "Oignon Jaune", description: "Oignons jaunes secs", price: 1.10, stock: 250, category_id: 2, image_url: "images/oignon_jaune.jpg" },
];

const ProductItemCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  // Utiliser l'image du produit si disponible, sinon placeholder
  const getImageUrl = () => {
    if (product.image_url && product.image_url.startsWith("images/")) {
      // Les images dans public/ sont accessibles directement avec un "/" au début
      return `/${product.image_url}`;
    }
    // Si l'image_url est une URL complète, l'utiliser directement
    if (product.image_url && (product.image_url.startsWith("http://") || product.image_url.startsWith("https://"))) {
      return product.image_url;
    }
    // Sinon, utiliser les images locales comme placeholder
    return product.category_id === 2 ? vegetablesImage : fruitsImage;
  };

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast({
        title: "Produit indisponible",
        description: "Ce produit n'est plus en stock.",
        variant: "destructive",
      });
      return;
    }
    
    addToCart(product, 1);
    toast({
      title: "Produit ajouté",
      description: `${product.name} a été ajouté au panier.`,
    });
  };

  return (
    <Card className="overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 hover:scale-105 bg-gradient-card border-border">
      <div className="relative h-48 overflow-hidden">
        <img
          src={getImageUrl()}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        {product.stock > 0 && (
          <Badge className="absolute top-4 right-4 bg-green-500 text-white shadow-md">
            En stock
          </Badge>
        )}
        {product.stock === 0 && (
          <Badge className="absolute top-4 right-4 bg-red-500 text-white shadow-md">
            Rupture
          </Badge>
        )}
      </div>
      <CardContent className="p-6">
        <h3 className="text-2xl font-bold text-foreground mb-2">{product.name}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-primary">{product.price.toFixed(2)} €</p>
            <p className="text-sm text-muted-foreground">Stock: {product.stock}</p>
          </div>
          <Button 
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Ajouter
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const ProductListPage = () => {
  const { category } = useParams<{ category: string }>();
  
  // Mode statique : déterminer les produits directement depuis les données statiques
  const categoryName = category === "legumes" ? "Légumes" : category === "fruits" ? "Fruits" : "";
  const products = category === "legumes" ? staticLegumes : category === "fruits" ? staticFruits : [];
  
  // Données statiques des catégories
  const categoryData = category === "legumes" 
    ? { id: 2, name: "Légumes", description: "Tous les légumes frais" }
    : category === "fruits"
    ? { id: 1, name: "Fruits", description: "Tous les fruits frais" }
    : null;

  return (
    <>
      <Helmet>
        <title>
          {categoryData?.name || categoryName} - FraisMaison | Légumes et Fruits Frais Bio
        </title>
        <meta 
          name="description" 
          content={categoryData?.description || `Découvrez notre sélection de ${categoryName.toLowerCase()} frais.`} 
        />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <main className="pt-20">
          <section className="py-20 bg-gradient-hero">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  {categoryData?.name || categoryName} Frais
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  {categoryData?.description || `Découvrez notre sélection de ${categoryName.toLowerCase()} frais, cultivés avec soin et récoltés au meilleur moment.`}
                </p>
              </div>

              {products.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-xl text-muted-foreground">
                    Aucun produit disponible dans cette catégorie.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.map((product) => (
                    <ProductItemCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ProductListPage;

