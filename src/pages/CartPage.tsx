import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
// Mode statique : plus d'appels API vers la base de données
import { ShoppingCart, Plus, Minus, Trash2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import vegetablesImage from "@/assets/vegetables.jpg";
import fruitsImage from "@/assets/fruits.jpg";

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, clearCart, getTotal } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isValidating, setIsValidating] = useState(false);
  const [isValidated, setIsValidated] = useState(false);

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleValidateCart = async () => {
    if (items.length === 0) {
      toast({
        title: "Panier vide",
        description: "Votre panier est vide.",
        variant: "destructive",
      });
      return;
    }

    setIsValidating(true);

    // Mode statique : simulation de validation sans connexion à la BDD
    try {
      // Simuler un délai de traitement
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Afficher le message de succès (pas de sauvegarde en BDD)
      setIsValidated(true);
      
      // Vider le panier après 2 secondes
      setTimeout(() => {
        clearCart();
        setIsValidated(false);
        navigate("/");
      }, 2000);
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la validation de votre commande.",
        variant: "destructive",
      });
    } finally {
      setIsValidating(false);
    }
  };

  const getImageUrl = (product: { category_id: number; image_url?: string }) => {
    // Utiliser l'image du produit si disponible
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

  if (isValidated) {
    return (
      <>
        <Header />
        <main className="pt-20 min-h-screen flex items-center justify-center py-20 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <Card className="max-w-md mx-auto shadow-soft bg-gradient-card border-border">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Votre achat est validé !</h2>
                <p className="text-muted-foreground mb-4">
                  Merci pour votre commande. Redirection...
                </p>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Panier - FraisMaison | Légumes et Fruits Frais Bio</title>
        <meta 
          name="description" 
          content="Consultez votre panier et validez votre commande." 
        />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <main className="pt-20">
          <section className="py-20 bg-gradient-hero">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Mon Panier
                </h1>
              </div>

              {items.length === 0 ? (
                <Card className="max-w-2xl mx-auto shadow-soft bg-gradient-card border-border">
                  <CardContent className="pt-6 text-center py-20">
                    <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h2 className="text-2xl font-bold mb-2">Votre panier est vide</h2>
                    <p className="text-muted-foreground mb-6">
                      Ajoutez des produits à votre panier pour commencer vos achats.
                    </p>
                    <Button onClick={() => navigate("/produits")}>
                      Voir les produits
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-4">
                    {items.map((item) => (
                      <Card key={item.product.id} className="shadow-soft bg-gradient-card border-border">
                        <CardContent className="p-6">
                          <div className="flex gap-4">
                            <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                              <img
                                src={getImageUrl(item.product)}
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-xl font-bold mb-1">{item.product.name}</h3>
                              <p className="text-muted-foreground text-sm mb-2">
                                {item.product.description}
                              </p>
                              <p className="text-lg font-bold text-primary mb-4">
                                {(item.product.price * item.quantity).toFixed(2)} €
                              </p>
                              <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                  <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                                  >
                                    <Minus className="w-4 h-4" />
                                  </Button>
                                  <Input
                                    type="number"
                                    min="1"
                                    value={item.quantity}
                                    onChange={(e) => handleQuantityChange(item.product.id, parseInt(e.target.value) || 1)}
                                    className="w-16 text-center"
                                  />
                                  <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                                  >
                                    <Plus className="w-4 h-4" />
                                  </Button>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeFromCart(item.product.id)}
                                  className="text-destructive"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="md:col-span-1">
                    <Card className="shadow-soft bg-gradient-card border-border sticky top-24">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total</span>
                          <span className="text-primary">{getTotal().toFixed(2)} €</span>
                        </div>
                        <Button
                          onClick={handleValidateCart}
                          disabled={isValidating || items.length === 0}
                          className="w-full bg-gradient-primary hover:opacity-90"
                        >
                          {isValidating ? "Validation..." : "Valider le panier"}
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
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

export default CartPage;

