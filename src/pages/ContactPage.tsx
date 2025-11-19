import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { Helmet } from "react-helmet";

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact - FraisMaison | Nous Contacter</title>
        <meta 
          name="description" 
          content="Contactez FraisMaison pour toute question sur nos produits frais. Téléphone, email, adresse - nous sommes à votre écoute." 
        />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <main className="pt-20">
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ContactPage;
