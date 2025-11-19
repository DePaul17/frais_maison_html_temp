import { Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Téléphone",
      content: "+33 1 23 45 67 89",
      link: "tel:+33123456789",
    },
    {
      icon: Mail,
      title: "Email",
      content: "contact@fraismaison.fr",
      link: "mailto:contact@fraismaison.fr",
    },
    {
      icon: MapPin,
      title: "Adresse",
      content: "123 Route des Champs, 75000 Paris",
      link: "#",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Contactez-Nous
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une question ? Besoin d'informations ? N'hésitez pas à nous contacter,
            nous serons ravis de vous répondre.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {contactInfo.map((info) => (
            <a
              key={info.title}
              href={info.link}
              className="block transition-transform hover:scale-105"
            >
              <Card className="h-full shadow-soft hover:shadow-medium transition-shadow bg-gradient-card border-border">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <info.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {info.title}
                  </h3>
                  <p className="text-muted-foreground">{info.content}</p>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
