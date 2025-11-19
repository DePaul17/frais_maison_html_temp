import { Heart, Leaf, Users } from "lucide-react";
import farmImage from "@/assets/farm-field.jpg";

const About = () => {
  const values = [
    {
      icon: Leaf,
      title: "100% Naturel",
      description: "Culture respectueuse de l'environnement sans pesticides ni produits chimiques.",
    },
    {
      icon: Heart,
      title: "Cultivé avec Passion",
      description: "Chaque produit est cultivé avec amour et dévouement par notre équipe.",
    },
    {
      icon: Users,
      title: "Producteur Local",
      description: "Nous soutenons l'agriculture locale et les circuits courts.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Notre Histoire
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Depuis plus de 20 ans, nous cultivons nos terres avec passion et respect de
              la nature. Notre ferme familiale s'étend sur plusieurs hectares où poussent
              légumes et fruits de saison dans le plus pur respect de l'environnement.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nous croyons fermement que les meilleurs produits viennent d'une agriculture
              raisonnée et locale. C'est pourquoi nous nous engageons chaque jour à vous
              offrir le meilleur de nos récoltes.
            </p>

            <div className="space-y-6">
              {values.map((value) => (
                <div key={value.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src={farmImage}
              alt="Nos champs"
              className="rounded-xl shadow-medium w-full h-auto"
            />
            <div className="absolute -bottom-6 -right-6 bg-gradient-primary text-primary-foreground p-8 rounded-xl shadow-medium hidden md:block">
              <div className="text-center">
                <div className="text-4xl font-bold mb-1">20+</div>
                <div className="text-sm">Années d'expérience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
