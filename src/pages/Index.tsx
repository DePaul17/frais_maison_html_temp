import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>FraisMaison - Légumes et Fruits Frais 100% Locaux et Bio</title>
        <meta 
          name="description" 
          content="FraisMaison propose des légumes et fruits frais cultivés avec passion. Agriculture locale, produits bio sans pesticides, livrés directement de nos champs." 
        />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <Products />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
