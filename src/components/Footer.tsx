import { ShoppingBasket } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12 border-t border-primary-light">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShoppingBasket className="w-6 h-6" />
              <span className="text-xl font-bold">FraisMaison</span>
            </div>
            <p className="text-primary-foreground/80">
              Des légumes et fruits frais, cultivés avec passion depuis plus de 20 ans.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  to="/produits"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Produits
                </Link>
              </li>
              <li>
                <Link
                  to="/notre-histoire"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Notre Histoire
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Horaires</h3>
            <div className="space-y-2 text-primary-foreground/80">
              <p>Lundi - Vendredi: 8h - 19h</p>
              <p>Samedi: 8h - 18h</p>
              <p>Dimanche: 9h - 13h</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-light pt-8 text-center text-primary-foreground/80">
          <p>&copy; {currentYear} FraisMaison. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
