import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation basique
    if (!email || !password) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    // Mode statique : connexion temporaire sans sauvegarde en base de données
    try {
      // Simuler un délai de traitement
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Créer un utilisateur temporaire pour la session uniquement (pas de sauvegarde en BDD)
      const mockUser = {
        id: Date.now(), // ID temporaire
        firstname: "Utilisateur", 
        lastname: "Démo",
        email: email,
        role: "client",
      };
      
      // Connexion temporaire pour la session (pas de localStorage, pas de BDD)
      login(mockUser);
      
      // Rediriger vers la page d'accueil après connexion réussie
      navigate("/");
    } catch (err) {
      setError("Une erreur est survenue lors de la connexion");
    }
  };

  return (
    <>
      <Helmet>
        <title>Connexion - FraisMaison | Légumes et Fruits Frais Bio</title>
        <meta 
          name="description" 
          content="Connectez-vous à votre compte FraisMaison pour accéder à vos commandes et préférences." 
        />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="pt-20 flex-1 flex items-center justify-center py-20 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <Card className="max-w-md mx-auto shadow-soft bg-gradient-card border-border">
              <CardHeader className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <LogIn className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-3xl font-bold">Connexion</CardTitle>
                <CardDescription>
                  Connectez-vous à votre compte pour continuer
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm border border-destructive/20">
                      {error}
                    </div>
                  )}
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="votre@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Mot de passe</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  <div className="flex justify-end text-sm">
                    <Link to="/mot-de-passe-oublie" className="text-primary hover:underline">
                      Mot de passe oublié ?
                    </Link>
                  </div>

                  <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90">
                    Se connecter
                  </Button>

                  <div className="text-center text-sm text-muted-foreground">
                    Pas encore de compte ?{" "}
                    <Link to="/inscription" className="text-primary hover:underline font-medium">
                      S'inscrire
                    </Link>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default LoginPage;

