import Header from "@/components/Header";
import Footer from "@/components/Footer";
import About from "@/components/About";
import { Helmet } from "react-helmet";

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>Notre Histoire - FraisMaison | Agriculture Locale et Passionnée</title>
        <meta 
          name="description" 
          content="Découvrez l'histoire de FraisMaison, notre ferme familiale et notre engagement pour une agriculture respectueuse de l'environnement depuis plus de 20 ans." 
        />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <main className="pt-20">
          <About />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
