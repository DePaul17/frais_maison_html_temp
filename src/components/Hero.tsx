import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-vegetables.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background/95" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8 py-20">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
            Des Légumes et Fruits
            <span className="block text-primary mt-2">100% Frais</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Cultivés avec passion dans nos champs, livrés directement à votre table.
            Découvrez la fraîcheur authentique de produits locaux.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              onClick={() => scrollToSection("products")}
              className="bg-gradient-primary hover:opacity-90 transition-opacity text-lg px-8 py-6 shadow-medium"
            >
              Découvrir nos Produits
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("about")}
              className="text-lg px-8 py-6 border-2 border-primary hover:bg-primary hover:text-primary-foreground"
            >
              Notre Histoire
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
