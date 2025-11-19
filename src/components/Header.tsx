import { Menu, ShoppingBasket, User, LogIn, UserPlus, LogOut, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { Badge } from "@/components/ui/badge";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const { getItemCount } = useCart();
  const navigate = useNavigate();
  const cartItemCount = getItemCount();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-soft">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <ShoppingBasket className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-primary">FraisMaison</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location.pathname === "/" ? "text-primary" : ""
              }`}
            >
              Accueil
            </Link>
            <Link
              to="/produits"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location.pathname === "/produits" ? "text-primary" : ""
              }`}
            >
              Produits
            </Link>
            <Link
              to="/notre-histoire"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location.pathname === "/notre-histoire" ? "text-primary" : ""
              }`}
            >
              Notre Histoire
            </Link>
            <Link
              to="/contact"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location.pathname === "/contact" ? "text-primary" : ""
              }`}
            >
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/panier" className="relative">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-primary text-primary-foreground text-xs">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="bg-gradient-primary hover:opacity-90 transition-opacity gap-2">
                    <User className="w-4 h-4" />
                    Bonjour, {user.firstname} {user.lastname}
                  </Button>
                </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-1.5">
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            ) : (
              <Link to="/connexion">
                <Button className="bg-gradient-primary hover:opacity-90 transition-opacity gap-2">
                  <LogIn className="w-4 h-4" />
                  Connexion
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 flex flex-col gap-3 border-t border-border mt-4">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={`text-foreground hover:text-primary transition-colors font-medium text-left py-2 ${
                location.pathname === "/" ? "text-primary" : ""
              }`}
            >
              Accueil
            </Link>
            <Link
              to="/produits"
              onClick={() => setIsMenuOpen(false)}
              className={`text-foreground hover:text-primary transition-colors font-medium text-left py-2 ${
                location.pathname === "/produits" ? "text-primary" : ""
              }`}
            >
              Produits
            </Link>
            <Link
              to="/notre-histoire"
              onClick={() => setIsMenuOpen(false)}
              className={`text-foreground hover:text-primary transition-colors font-medium text-left py-2 ${
                location.pathname === "/notre-histoire" ? "text-primary" : ""
              }`}
            >
              Notre Histoire
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className={`text-foreground hover:text-primary transition-colors font-medium text-left py-2 ${
                location.pathname === "/contact" ? "text-primary" : ""
              }`}
            >
              Contact
            </Link>
            <Link
              to="/panier"
              onClick={() => setIsMenuOpen(false)}
              className={`text-foreground hover:text-primary transition-colors font-medium text-left py-2 flex items-center gap-2 ${
                location.pathname === "/panier" ? "text-primary" : ""
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              Panier {cartItemCount > 0 && `(${cartItemCount})`}
            </Link>
            <div className="border-t border-border pt-3 mt-2">
              {isAuthenticated && user ? (
                <>
                  <div className="px-2 py-2 mb-2">
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="text-destructive hover:text-destructive/80 transition-colors font-medium text-left py-2 flex items-center gap-2 w-full"
                  >
                    <LogOut className="w-4 h-4" />
                    Se déconnecter
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/connexion"
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-foreground hover:text-primary transition-colors font-medium text-left py-2 flex items-center gap-2 ${
                      location.pathname === "/connexion" ? "text-primary" : ""
                    }`}
                  >
                    <LogIn className="w-4 h-4" />
                    Se connecter
                  </Link>
                  <Link
                    to="/inscription"
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-foreground hover:text-primary transition-colors font-medium text-left py-2 flex items-center gap-2 ${
                      location.pathname === "/inscription" ? "text-primary" : ""
                    }`}
                  >
                    <UserPlus className="w-4 h-4" />
                    S'inscrire
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
