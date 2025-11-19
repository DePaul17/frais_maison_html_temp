import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Products from "@/components/Products";
import { Helmet } from "react-helmet";

const ProductsPage = () => {
  return (
    <>
      <Helmet>
        <title>Nos Produits - FraisMaison | Légumes et Fruits Frais Bio</title>
        <meta 
          name="description" 
          content="Découvrez notre sélection de légumes et fruits frais, cultivés sans pesticides. Produits bio et locaux, récoltés à maturité pour une fraîcheur optimale." 
        />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <main className="pt-20">
          <Products />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ProductsPage;
