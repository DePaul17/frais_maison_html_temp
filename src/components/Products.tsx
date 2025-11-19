import ProductCard from "./ProductCard";
import vegetablesImage from "@/assets/vegetables.jpg";
import fruitsImage from "@/assets/fruits.jpg";

const Products = () => {
  const products = [
    {
      title: "Légumes Frais",
      image: vegetablesImage,
      description:
        "Une large sélection de légumes de saison : tomates juteuses, salades croquantes, carottes sucrées, poivrons colorés et bien plus encore. Tous cultivés sans pesticides.",
      badge: "Bio",
    },
    {
      title: "Fruits de Saison",
      image: fruitsImage,
      description:
        "Des fruits gorgés de saveur : pommes croquantes, oranges juteuses, fraises parfumées, raisins sucrés. Cueillis à maturité pour une fraîcheur optimale.",
      badge: "Local",
    },
  ];

  return (
    <section id="products" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nos Produits
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez notre sélection de produits frais, cultivés avec soin et récoltés
            au meilleur moment pour garantir qualité et saveur.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {products.map((product) => (
            <ProductCard 
              key={product.title} 
              {...product} 
              linkTo={product.title === "Légumes Frais" ? "/produits/legumes" : "/produits/fruits"}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
